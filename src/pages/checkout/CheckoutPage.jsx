import { FiLock } from 'react-icons/fi'
import ShippingSuccessModal from '../../components/common/ShippingSuccessModal'
import { getWallet } from '../../api/walletApi'
import { useEffect, useRef, useState } from 'react'
import { createOrder, requestOccasionQuote } from '../../api/ordersApi'
import { useSession } from '../../hooks/useAuth'
import { formatShippingPhone } from '../../api/internationalShippingApi'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import DeliveryFields from './components/DeliveryFields/DeliveryFields'
import OrderSummary from './components/OrderSummary/OrderSummary'
import PaymentMethods from './components/PaymentMethods/PaymentMethods'
import GiftFields from '../occasions-gifts/components/GiftFields/GiftFields'

export default function CheckoutPage() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const draft = state?.orderDraft
  const deliveryForm = useRef(null)
  const emptyWalletDialog = useRef(null)
  const session = useSession()
  const request = useRef(state?.requestInfo ?? null)
  const autoAttempted = useRef(false)
  const sending = useRef(false)
  const [submitted, setSubmitted] = useState(false)
  const [isGift, setIsGift] = useState(Boolean(draft?.giftOption))
  const [gift, setGift] = useState(draft?.giftOption ?? { packagingType: 'GIFT_BOX', cardMessage: '' })
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  const [paymentMethod, setPaymentMethod] = useState(
    state?.paymentMethod ?? 'CASH_ON_DELIVERY',
  )

  const isQuote = Boolean(draft?.occasion)
  const isReadyOrder = !isQuote && !draft?.internationalShipping
    && draft?.items?.every(item => item.type === 'ready-box' && item.boxId != null)
  const international = draft?.internationalShipping
  const isInternationalOrder = !isQuote && /^[A-Z]{2}$/.test(international?.countryCode ?? '')
    && Boolean(international.city?.trim()) && draft?.items?.every(item => item.itemId != null)
  const canConfirmOrder = isReadyOrder || isInternationalOrder || (!isQuote && !international
    && !draft?.giftOption && draft?.items?.every(item =>
      (item.type === 'ready-box' && item.boxId != null) ||
      (item.type === 'custom-box' && Array.isArray(item.customBox?.items) && item.customBox.items.length > 0),
    ))

  async function submit() {
    if (!session || (!isQuote && !canConfirmOrder)) return
    if (!session || sending.current || submitted || (!isQuote && !canConfirmOrder)) return
    setError('')

    const maxQuantity = isQuote ? 100000 : 10000
    const items = draft.items.flatMap(({ type, customBox, itemId, boxId, quantity }) => {
      if (!isQuote && type === 'custom-box') {
        return customBox.items.map(part => ({
          itemId: Number(part.itemId),
          quantity: Number(part.quantity) * Number(quantity),
        }))
      }
      return [{
        ...(itemId != null ? { itemId: Number(itemId) } : { boxId: Number(boxId) }),
        quantity: Number(quantity),
      }]
    })
    if (items.length > 50 || items.some(({ itemId, boxId, quantity }) => {
      const id = itemId ?? boxId
      return !Number.isInteger(id) || id < 1 || id > 2147483647
        || !Number.isInteger(quantity) || quantity < 1 || quantity > maxQuantity
    })) {
      setError('تحقّقوا من الأصناف والكميات المختارة.')
      return
    }

    let payload
    if (isQuote) {
      const eventDate = draft.occasion.date
      if (!/^\d{4}-\d{2}-\d{2}$/.test(eventDate)) {
        setError('حدّدوا تاريخ المناسبة.')
        return
      }
      payload = { items, eventDate }
    } else {
      const fields = new FormData(deliveryForm.current)
      const shipToName = String(fields.get('recipientName') ?? '').trim()
      const rawPhone = String(fields.get('recipientPhone') ?? '').trim()
      const shipToPhone = isInternationalOrder ? formatShippingPhone(rawPhone, international.countryCode) : rawPhone
      if (isInternationalOrder && !shipToPhone) {
        setError('اكتبوا رقم مستلم صالح برمز دولة الوجهة.')
        return
      }
      const shipToAddress = String(fields.get('address') ?? '').trim()
      const shipToCity = String(isInternationalOrder ? international.city : fields.get('city') ?? '').trim()
      const shipToCountry = isInternationalOrder ? international.countryCode : 'SY'

      if (!shipToName || !shipToCity || !shipToAddress || !/^[+0-9][0-9 ()-]{6,23}$/.test(shipToPhone)) {
        setError('اكتبوا الاسم والمدينة والعنوان ورقم هاتف صحيح.')
        return
      }

      payload = {
        orderType: 'NORMAL',
        paymentMethod: isInternationalOrder ? 'WALLET' : paymentMethod,
        items,
        delivery: {
          shipToName, shipToPhone, shipToAddress, shipToCity, shipToCountry,
          ...(isInternationalOrder ? { includesWrittenRecipe: true } : {}),
        },
      }

      if (isGift) {
        const cardMessage = gift.cardMessage.trim()
        if (!cardMessage || cardMessage.length > 600) {
          setError('اكتبوا رسالة بطاقة الإهداء، بحد أقصى ٦٠٠ حرف.')
          return
        }
        const deliverOn = fields.get('deliverOn')
        payload.giftOption = {
          recipientName: String(fields.get('giftRecipientName') ?? '').trim() || shipToName,
          recipientPhone: shipToPhone,
          packagingType: gift.packagingType,
          cardMessage,
          ...(deliverOn ? { deliverOn } : {}),
        }
      }

      const signature = JSON.stringify(payload)
      if (request.current?.signature !== signature) {
        request.current = { signature, key: crypto.randomUUID() }
      }
      payload.idempotencyKey = request.current.key
    }

    sending.current = true
    setPending(true)
    try {
      if (payload.paymentMethod === 'WALLET') {
        const wallet = await getWallet().catch(() => null)
        const value = wallet?.balance
        const balance = typeof value === 'string' && value.trim() ? Number(value) : value

        if (!Number.isFinite(balance)) {
          setError('تعذّر التحقّق من رصيد المحفظة. حاولوا مرة تانية.')
          return
        }

        if (balance <= 0) {
          emptyWalletDialog.current.showModal()
          return
        }
      }
      await (isQuote ? requestOccasionQuote(payload) : createOrder(payload))
      setSubmitted(true)
      if (isQuote) navigate('/occasions/requests', { replace: true, state: { quoteSent: true } })
      else if (!isInternationalOrder) navigate('/orders', { replace: true, state: { orderCreated: true } })
    } catch (apiError) {
      const status = apiError.response?.status
      const message = apiError.response?.data?.message
      const validationMessage = Array.isArray(message)
        ? message.filter(value => typeof value === 'string').join(' ').trim()
        : typeof message === 'string' ? message.trim() : ''
      if (
        payload.paymentMethod === 'WALLET' &&
        status === 409 &&
        /insufficient or unavailable wallet funds/i.test(validationMessage)
      ) {
        setError('رصيد المحفظة غير كافٍ لتغطية الطلب.')
        emptyWalletDialog.current?.showModal()
        return
      }

      setError(status === 400
        ? (validationMessage || 'تحقّقوا من البيانات وتوفّر الأصناف.')
        : isQuote && !status
          ? 'تعذّر تأكيد الاستلام. تحقّقوا من طلباتكم قبل إعادة الإرسال.'
          : 'تعذّر إرسال الطلب. حاولوا مرة تانية.')
    } finally {
      sending.current = false
      setPending(false)
    }
  }

  useEffect(() => {
    if (
      !state?.autoConfirm ||
      !isInternationalOrder ||
      !session ||
      !deliveryForm.current ||
      autoAttempted.current ||
      submitted ||
      pending
    ) return

    autoAttempted.current = true
    void submit()
  }, [state?.autoConfirm, isInternationalOrder, session, submitted, pending])

  function continueToWallet() {
    const delivery = Object.fromEntries(new FormData(deliveryForm.current))

    navigate('/checkout/wallet', {
      state: { orderDraft: isReadyOrder ? { ...draft, giftOption: isGift ? gift : undefined } : draft, delivery, resumeOrder: isInternationalOrder, requestInfo: request.current },
    })
  }

  if (submitted && isInternationalOrder) {
    return (
      <ShippingSuccessModal
        onOrders={() => navigate('/orders', {
          replace: true,
          state: { orderCreated: true },
        })}
        onContinue={() => navigate('/products', {
          replace: true,
        })}
      />
    )
  }

  if (!draft?.items?.length) {
    return (
      <div dir="rtl" className="container py-8 md:py-12">
        <h1 className="font-heading text-3xl md:text-5xl">تأكيد الطلب</h1>
        <p className="my-4 text-(--color-text-secondary)">
          اختاروا أصناف الطلب أولًا حتى تظهر هون للمراجعة.
        </p>
        <Link to="/cart" className="text-(--color-primary) underline">
          الذهاب للسلة
        </Link>
      </div>
    )
  }

  return (
    <div dir="rtl" className="bg-(--color-background) py-8 text-(--color-text) md:py-12">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        {draft.occasion && (
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="text-(--color-primary) underline"
          >
            الرجوع لتعديل طلب المناسبة
          </button>
        )}

        <h1 className="mb-5 mt-3 font-heading text-2xl md:text-4xl">تأكيد الطلب</h1>

        <div className="grid items-start gap-3 sm:gap-5 lg:grid-cols-[minmax(0,1fr)_22rem]">
          <div className="grid gap-3 sm:gap-5">
            {draft.internationalShipping && (
            <section className="rounded-(--radius-lg) border border-(--color-border-soft) bg-(--color-surface) p-5">
              <h2 className="mb-2 font-heading text-2xl">الشحن الدولي</h2>
              <p>{draft.internationalShipping.countryName} · {draft.internationalShipping.city}</p>
              <p>{draft.internationalShipping.shopName}{draft.internationalShipping.weight != null && ` · ${draft.internationalShipping.weight} غ`}</p>
              <p className="mt-2 text-sm text-(--color-text-secondary)">
                تكلفة الشحن غير معروضة في الملخّص.
              </p>
            </section>
          )}
            {!isQuote && (
            <form ref={deliveryForm} onSubmit={event => event.preventDefault()}>
              <DeliveryFields values={state?.delivery} showCity={canConfirmOrder && !international}>
                {isReadyOrder && (
                  <GiftFields embedded enabled={isGift} onToggle={setIsGift} value={gift} onChange={setGift}>
                    <div className="grid min-w-0 gap-4 sm:grid-cols-2">
                      <label className="grid min-w-0 gap-1.5 text-sm">
                        اسم المُهدى إليه
                        <input name="giftRecipientName" defaultValue={state?.delivery?.giftRecipientName ?? gift.recipientName}
                          placeholder="اسم المستلم" autoComplete="section-gift name"
                          className="h-11 w-full min-w-0 rounded-xl border border-(--color-secondary)/55 bg-(--color-surface) px-3 focus:border-(--color-primary) focus:outline-none focus:ring-1 focus:ring-(--color-primary)/30" />
                      </label>
                      <label className="grid min-w-0 gap-1.5 text-sm">
                        تاريخ توصيل الهدية
                        <input type="date" name="deliverOn" defaultValue={state?.delivery?.deliverOn}
                          className="h-11 w-full min-w-0 rounded-xl border border-(--color-secondary)/55 bg-(--color-surface) px-3 focus:border-(--color-primary) focus:outline-none focus:ring-1 focus:ring-(--color-primary)/30" />
                      </label>
                    </div>
                  </GiftFields>
                )}
              </DeliveryFields>
            </form>
            )}
            {!isQuote && !international && !submitted && (
              <PaymentMethods value={paymentMethod} onChange={setPaymentMethod} disabled={pending} />
            )}
            {isInternationalOrder && <p className="font-semibold">طريقة الدفع: المحفظة</p>}
          </div>

          <aside className="grid gap-3 lg:sticky lg:top-24">
            <dialog ref={emptyWalletDialog} aria-labelledby="empty-wallet-title" aria-describedby="empty-wallet-description"
              className="fixed inset-0 m-auto max-h-[85dvh] w-[calc(100%_-_2rem)] max-w-md overflow-y-auto rounded-(--radius-xl) border border-(--color-border-soft) bg-(--color-surface) p-5 text-start text-(--color-text-primary) shadow-(--shadow-card) backdrop:bg-(--color-text-primary)/50 sm:p-7">
              <h2 id="empty-wallet-title" className="font-heading text-2xl">رصيد محفظتك غير كافٍ</h2>
              <p id="empty-wallet-description" className="mt-2 text-(--color-text-secondary)">
                اشحن محفظتك حتى تقدر تكمّل طلبك.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <button type="button" onClick={() => {
                  emptyWalletDialog.current.close()
                  continueToWallet()
                }} className="min-h-11 rounded-full bg-(--color-primary) px-5 font-semibold text-(--color-on-primary) hover:bg-(--color-primary-dark)">
                  شحن المحفظة
                </button>
                <button type="button" onClick={() => emptyWalletDialog.current.close()}
                  className="min-h-11 rounded-full border border-(--color-primary) px-5 font-semibold text-(--color-primary-dark) hover:bg-(--color-surface-warm-2)">
                  رجوع للطلب
                </button>
              </div>
            </dialog>

            <OrderSummary items={draft.items} occasion={draft.occasion} gift={isGift ? gift : undefined} />
            {submitted ? (
              <p role="status" className="font-semibold text-(--color-primary)">
                {isQuote ? 'تم استلام طلب عرض السعر.' : 'تم استلام طلبك.'}
              </p>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => {
                    if (session) {
                      void submit()
                      return
                    }
                    navigate('/login', {
                      state: {
                        returnTo: '/checkout',
                        returnState: {
                          ...state,
                          orderDraft: {
                            ...draft,
                            giftOption: isGift ? gift : undefined,
                          },
                          paymentMethod,
                          delivery: deliveryForm.current
                            ? Object.fromEntries(new FormData(deliveryForm.current))
                            : state?.delivery,
                          autoConfirm: false,
                        },
                      },
                    })
                  }}
                  disabled={pending || (session && !isQuote && !canConfirmOrder)}
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-(--color-primary) px-5 text-(--color-on-primary) disabled:opacity-60"
                >
                  {!isQuote && <FiLock size={16} aria-hidden="true" />}
                  {!session ? 'سجّل الدخول لإكمال الطلب' : pending ? 'جارٍ الإرسال…' : isQuote ? 'إرسال طلب عرض السعر' : 'تأكيد الطلب'}
                </button>
                {!isQuote && <p className="text-center text-xs text-(--color-text-secondary)">دفع آمن</p>}
                {!session && <p>سجّلوا الدخول بحساب الزبون قبل الإرسال.</p>}
                {!isQuote && !canConfirmOrder && <p>تأكيد هالنوع من الطلبات غير متاح حاليًا.</p>}
                {error && <p role="alert">{error}</p>}
              </>
            )}
          </aside>
        </div>
      </div>
    </div>
  )
}
