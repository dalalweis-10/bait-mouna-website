import { useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import DeliveryFields from './components/DeliveryFields/DeliveryFields'
import OrderSummary from './components/OrderSummary/OrderSummary'
import PaymentMethods from './components/PaymentMethods/PaymentMethods'

export default function CheckoutPage() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const draft = state?.orderDraft
  const deliveryForm = useRef(null)
  const [paymentMethod, setPaymentMethod] = useState(
    state?.paymentMethod ?? 'CASH_ON_DELIVERY',
  )

  function continueToWallet() {
    const delivery = Object.fromEntries(new FormData(deliveryForm.current))

    navigate('/checkout/wallet', {
      state: { orderDraft: draft, delivery },
    })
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
      <div className="container">
        {draft.occasion && (
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="text-(--color-primary) underline"
          >
            الرجوع لتعديل طلب المناسبة
          </button>
        )}

        <h1 className="mb-6 mt-4 font-heading text-3xl md:text-5xl">تأكيد الطلب</h1>

        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_22rem]">
          <div className="grid gap-5">
            {draft.internationalShipping && (
            <section className="mb-5 rounded-(--radius-lg) border border-(--color-border-soft) bg-(--color-surface) p-5">
              <h2 className="mb-2 font-heading text-2xl">الشحن الدولي</h2>
              <p>{draft.internationalShipping.countryName} · {draft.internationalShipping.city}</p>
              <p>{draft.internationalShipping.shopName}{draft.internationalShipping.weight != null && ` · ${draft.internationalShipping.weight} غ`}</p>
              <p className="mt-2 text-sm text-(--color-text-secondary)">
                طريقة الشحن وتكلفته بانتظار عرض الشحن.
              </p>
            </section>
          )}
            <form ref={deliveryForm}><DeliveryFields values={state?.delivery} />
              {draft.giftOption && (
                <label className="mt-4 grid gap-2 rounded-(--radius-lg) border border-(--color-border) bg-(--color-surface) p-5">
                  تاريخ توصيل الهدية
                  <input
                    type="date"
                    name="deliverOn"
                    defaultValue={state?.delivery?.deliverOn}
                    className="min-h-11 rounded-lg border border-(--color-border) bg-(--color-surface) px-3"
                  />
                </label>
              )}</form>
            <PaymentMethods value={paymentMethod} onChange={setPaymentMethod} />
          </div>

          <aside className="grid gap-3">
            <OrderSummary items={draft.items} occasion={draft.occasion} gift={draft.giftOption} />
            {paymentMethod === 'WALLET' && !draft.internationalShipping ? (
              <button
                type="button"
                onClick={continueToWallet}
                className="min-h-11 w-full rounded-full bg-(--color-primary) px-5 text-(--color-on-primary) hover:bg-(--color-primary-dark)"
              >
                متابعة للدفع بالمحفظة
              </button>
            ) : (
              <>
                <button
                  type="button"
                  disabled
                  aria-describedby="checkout-status"
                  className="min-h-11 w-full rounded-full bg-(--color-primary) px-5 text-(--color-on-primary) opacity-60"
                >
                  تأكيد الطلب
                </button>
                <p id="checkout-status" className="text-sm text-(--color-text-secondary)">
                  تأكيد الطلب رح يتفعّل بعد ربط خدمة الطلبات.
                </p>
              </>
            )}
          </aside>
        </div>
      </div>
    </div>
  )
}
