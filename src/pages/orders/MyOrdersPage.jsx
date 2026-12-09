import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useRef, useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import Button from '../../components/common/Button'
import { cancelOrder, getMyOrders, getOrderDetails } from '../../api/ordersApi'
import { useSession } from '../../hooks/useAuth'
import { giftPackaging } from '../occasions-gifts/components/GiftFields/gift-packaging'

const statuses = new Map([
  ['PENDING', 'قيد الانتظار'],
  ['PAID', 'مدفوع'],
  ['PREPARING', 'قيد التحضير'],
  ['SHIPPED', 'تم الشحن'],
  ['DELIVERED', 'تم التسليم'],
  ['CANCELLED', 'ملغى'],
])

export default function MyOrdersPage() {
  const session = useSession()
  if (!session) return <Navigate to="/login" replace />
  return <OrdersList key={session.user.id} userId={session.user.id} />
}

function OrdersList({ userId }) {
  const { state } = useLocation()
  const [page, setPage] = useState(1)
  const [openId, setOpenId] = useState(null)
  const { data, isPending, isError, refetch } = useQuery({
    queryKey: ['my-orders', userId, page],
    queryFn: ({ signal }) => getMyOrders(page, signal),
    gcTime: 0,
    retry: false,
  })

  return (
    <main dir="rtl" className="container grid max-w-4xl gap-5 py-8 sm:py-12">
      <Link to="/profile" className="inline-flex min-h-11 items-center gap-2 justify-self-start rounded-full border border-(--color-primary) px-4 font-semibold text-(--color-primary-dark) hover:bg-(--color-surface-warm-2)"><span aria-hidden="true">→</span> العودة إلى حسابي</Link>
      <h1 className="font-heading text-3xl sm:text-4xl">طلباتي</h1>
      {state?.orderCreated && <p role="status" className="text-(--color-primary-dark)">تم استلام طلبك.</p>}
      {isPending && <p role="status">جارٍ تحميل الطلبات…</p>}
      {isError && (
        <div className="grid justify-items-start gap-2">
          <p role="alert">تعذّر تحميل الطلبات.</p>
          <Button variant="outline" onClick={() => refetch()}>إعادة المحاولة</Button>
        </div>
      )}
      {data?.orders.length === 0 && <p>ما في طلبات بهالصفحة.</p>}
      {!!data?.orders.length && (
        <ul className="grid gap-3">
          {data.orders.map(order => (
            <li key={order.id} className="rounded-(--radius-lg) border border-(--color-border-soft) bg-(--color-surface) p-5 shadow-(--shadow-card)">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-heading text-xl">طلب رقم {order.id}</h2>
                  <p className="mt-1 text-sm text-(--color-text-secondary)">{statuses.get(order.status) ?? order.status}</p>
                </div>
                <button type="button" aria-expanded={openId === order.id}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-(--color-primary) px-4 font-semibold text-(--color-on-primary) transition-colors hover:bg-(--color-primary-dark)"
                  onClick={() => setOpenId(openId === order.id ? null : order.id)}>
                  {openId === order.id ? 'إخفاء التفاصيل' : 'تفاصيل الطلب'}
                  <span aria-hidden="true">{openId === order.id ? '−' : '+'}</span>
                </button>
              </div>
              {openId === order.id && (
                <div className="mt-4 border-t border-(--color-border-soft) pt-4">
                  <OrderDetails orderId={order.id} userId={userId} />
                  {order.status === 'PENDING' && <CancelOrder key={order.id} orderId={order.id} userId={userId} />}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
      {(page > 1 || data?.hasNext) && (
        <nav aria-label="صفحات الطلبات" className="flex flex-wrap items-center gap-3">
          <Button variant="outline" disabled={page === 1} onClick={() => setPage(page - 1)}>السابق</Button>
          <span>صفحة {page}</span>
          <Button variant="outline" disabled={!data?.hasNext} onClick={() => setPage(page + 1)}>التالي</Button>
        </nav>
      )}
    </main>
  )
}

function OrderDetails({ orderId, userId }) {
  const { data: order, isPending, isError, refetch } = useQuery({
    queryKey: ['order-details', userId, orderId],
    queryFn: ({ signal }) => getOrderDetails(orderId, signal),
    gcTime: 0,
    retry: false,
  })

  if (isPending) return <p role="status">جارٍ تحميل التفاصيل…</p>
  if (isError || !order) return (
    <div className="grid justify-items-start gap-2">
      <p role="alert">تعذّر تحميل تفاصيل الطلب.</p>
      <Button variant="outline" onClick={() => refetch()}>إعادة المحاولة</Button>
    </div>
  )

  const payment = { CASH_ON_DELIVERY: 'الدفع عند الاستلام', WALLET: 'المحفظة', CARD: 'البطاقة' }
  const lines = order.orderItems ?? order.items
  const delivery = order.delivery ?? order
  const total = order.totalAmount ?? order.totalPrice
  const packagingType = order.giftOption?.packagingType ?? order.packagingType
  const packagingLabel = giftPackaging.find(option => option.value === packagingType)?.label ?? packagingType
  const fields = [
    ['نوع التغليف', packagingLabel],
    ['تاريخ الطلب', order.createdAt ? new Date(order.createdAt).toLocaleDateString('ar-SY') : null],
    ['طريقة الدفع', payment[order.paymentMethod] ?? order.paymentMethod],
    ['الإجمالي', total != null ? [total, order.currency].filter(Boolean).join(' ') : null],
    ['المستلم', delivery.shipToName],
    ['عنوان التوصيل', [delivery.shipToCity, delivery.shipToAddress].filter(Boolean).join('، ')],
  ].filter(([, value]) => value != null && value !== '')

  return (
    <div className="grid gap-4">
      {fields.length > 0 && (
        <dl className="grid gap-3 sm:grid-cols-2">
          {fields.map(([label, value]) => (
            <div key={label}>
              <dt className="text-sm text-(--color-text-secondary)">{label}</dt>
              <dd className="font-semibold"><bdi>{value}</bdi></dd>
            </div>
          ))}
        </dl>
      )}
      {Array.isArray(lines) && lines.length > 0 && (
        <div>
          <h3 className="mb-2 font-semibold">الأصناف</h3>
          <ul className="divide-y divide-(--color-border-soft)">
            {lines.map((line, index) => (
              <li key={line.id ?? index} className="flex flex-wrap justify-between gap-2 py-2">
                <span>{line.box?.name ?? line.item?.name ?? line.name ?? (line.boxId != null ? 'صندوق رقم ' + line.boxId : line.itemId != null ? 'صنف رقم ' + line.itemId : 'صنف')}</span>
                {line.quantity != null && <span>الكمية {line.quantity}</span>}
              </li>
            ))}
          </ul>
        </div>
      )}
      {!fields.length && !(Array.isArray(lines) && lines.length) && <p>ما في تفاصيل إضافية لهالطلب.</p>}
    </div>
  )
}

function CancelOrder({ orderId, userId }) {
  const dialog = useRef(null)
  const client = useQueryClient()
  const cancel = useMutation({
    mutationFn: () => cancelOrder(orderId),
    onSuccess: () => {
      dialog.current?.close()
      return Promise.all([
        client.invalidateQueries({ queryKey: ['my-orders', userId] }),
        client.invalidateQueries({ queryKey: ['order-details', userId, orderId] }),
      ])
    },
  })

  return (
    <div className="mt-4">
      <Button variant="outline" disabled={cancel.isPending || cancel.isSuccess} onClick={() => {
        cancel.reset()
        dialog.current.showModal()
      }}>إلغاء الطلب</Button>

      <dialog ref={dialog} aria-labelledby="cancel-order-title" aria-describedby="cancel-order-description"
        onCancel={event => { if (cancel.isPending) event.preventDefault() }}
        className="fixed inset-0 m-auto max-h-[85dvh] w-[calc(100%_-_2rem)] max-w-md overflow-y-auto rounded-(--radius-xl) border border-(--color-border-soft) bg-(--color-surface) p-5 text-start text-(--color-text-primary) shadow-(--shadow-card) backdrop:bg-(--color-text-primary)/50 sm:p-7">
        <h2 id="cancel-order-title" className="font-heading text-2xl">إلغاء الطلب رقم {orderId}؟</h2>
        <p id="cancel-order-description" className="mt-2 text-(--color-text-secondary)">
          إذا أكّدتوا الإلغاء، رح يتلغى الطلب وما رح يوصلكن.
        </p>

        <div className="mt-6 grid gap-2 sm:grid-cols-2">
          <button type="button" disabled={cancel.isPending} onClick={() => dialog.current.close()}
            className="min-h-11 rounded-full border border-(--color-primary) px-4 font-semibold text-(--color-primary-dark) disabled:opacity-50">
            رجوع
          </button>
          <button type="button" disabled={cancel.isPending} onClick={() => cancel.mutate()}
            className="min-h-11 rounded-full bg-(--color-primary) px-4 font-semibold text-(--color-on-primary) hover:bg-(--color-primary-dark) disabled:opacity-50">
            {cancel.isPending ? 'جارٍ الإلغاء…' : 'تأكيد الإلغاء'}
          </button>
        </div>

        {cancel.isError && <p role="alert" className="mt-3">تعذّر إلغاء الطلب. راجعوا حالته وحاولوا مرة تانية.</p>}
      </dialog>
    </div>
  )
}
