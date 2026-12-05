import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import Button from '../../components/common/Button'
import { getOccasionRequests, replyToOccasionRequest } from '../../api/occasionsGiftsApi'
import { useSession } from '../../hooks/useAuth'

const statuses = new Map([
  ['REQUESTED', 'قيد المراجعة'],
  ['PENDING', 'بانتظار موافقة الإدارة'],
  ['QUOTED', 'تمت الموافقة وعرض السعر جاهز'],
  ['ACCEPTED', 'تم قبول العرض'],
  ['REJECTED', 'الطلب مرفوض'],
  ['CANCELLED', 'الطلب ملغى'],
])

export default function OccasionRequestsPage() {
  const session = useSession()
  if (!session) return <Navigate to="/login" replace />
  return <OccasionRequests key={session.user.id} userId={session.user.id} />
}

function OccasionRequests({ userId }) {
  const { state } = useLocation()
  const [page, setPage] = useState(1)
  const { data, isPending, isError, isFetching, refetch } = useQuery({
    queryKey: ['occasion-requests', userId, page],
    queryFn: ({ signal }) => getOccasionRequests(page, signal),
    gcTime: 0,
    retry: false,
  })

  return (
    <main dir="rtl" className="container grid max-w-4xl gap-5 py-8 sm:py-12">
      <Link to="/occasions/catering" className="inline-flex min-h-11 items-center gap-2 justify-self-start rounded-full border border-(--color-primary) px-4 font-semibold text-(--color-primary-dark) hover:bg-(--color-surface-warm-2)"><span aria-hidden="true">→</span> العودة لطلبات المناسبات</Link>
      <h1 className="font-heading text-3xl sm:text-4xl">متابعة طلبات المناسبات</h1>
      {state?.quoteSent && <p role="status" className="text-(--color-primary-dark)">تم إرسال طلبك للمراجعة.</p>}
      <Button variant="outline" className="justify-self-start" disabled={isFetching} onClick={() => refetch()}>
        {isError ? 'إعادة المحاولة' : 'تحديث الحالة'}
      </Button>
      {isPending && <p role="status">جارٍ تحميل الطلبات…</p>}
      {isError && <p role="alert">تعذّر تحميل طلبات المناسبات.</p>}
      {data?.requests.length === 0 && <p>ما في طلبات مناسبات بهالصفحة.</p>}
      {!!data?.requests.length && (
        <ul className="grid gap-3">
          {data.requests.map(request => {
            const lines = request.lines ?? request.items
            const showPrice = ['QUOTED', 'ACCEPTED'].includes(request.status)
            return (
              <li key={request.id} className="rounded-(--radius-lg) border border-(--color-border-soft) bg-(--color-surface) shadow-(--shadow-card)">
                <details className="group">
                  <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-3 rounded-(--radius-lg) p-5 hover:bg-(--color-surface-warm-2) focus-visible:outline-2 focus-visible:outline-(--color-primary) [&::-webkit-details-marker]:hidden">
                    <div>
                      <h2 className="font-heading text-xl">طلب مناسبة رقم {request.id}</h2>
                      {request.eventDate && <p className="mt-1 text-sm text-(--color-text-secondary)">تاريخ المناسبة <bdi>{String(request.eventDate).slice(0, 10)}</bdi></p>}
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-sm font-semibold text-(--color-primary-dark)">{statuses.get(request.status) ?? request.status ?? 'الحالة غير متاحة'}</span>
                      <span className="rounded-full bg-(--color-primary) px-4 py-2 text-sm text-(--color-on-primary)">
                        <span className="group-open:hidden">تفاصيل الطلب</span>
                        <span className="hidden group-open:inline">إخفاء التفاصيل</span>
                      </span>
                    </div>
                  </summary>
                  <div className="border-t border-(--color-border-soft) p-5">
                    <h3 className="mb-2 font-semibold">الأصناف المطلوبة</h3>
                    {Array.isArray(lines) && lines.length > 0 ? (
                      <ul className="divide-y divide-(--color-border-soft)">
                        {lines.map((line, index) => (
                          <li key={line.id ?? index} className="flex flex-wrap justify-between gap-2 py-2">
                            <span>{line.item?.name ?? line.box?.name ?? line.name ?? (line.boxId != null ? 'صندوق رقم ' + line.boxId : line.itemId != null ? 'صنف رقم ' + line.itemId : 'صنف')}</span>
                            {line.quantity != null && <span>الكمية <bdi>{line.quantity}</bdi></span>}
                            {showPrice && line.unitPrice != null && <span>سعر الوحدة <bdi>{line.unitPrice}</bdi></span>}
                          </li>
                        ))}
                      </ul>
                    ) : <p className="text-sm text-(--color-text-secondary)">تفاصيل الأصناف غير متاحة لهالطلب.</p>}
                    {request.status === 'QUOTED' && <QuoteReply requestId={request.id} userId={userId} />}
                  </div>
                </details>
              </li>
            )
          })}
        </ul>
      )}
      {(page > 1 || data?.hasNext) && (
        <nav aria-label="صفحات طلبات المناسبات" className="flex flex-wrap items-center gap-3">
          <Button variant="outline" disabled={page === 1} onClick={() => setPage(page - 1)}>السابق</Button>
          <span>صفحة {page}</span>
          <Button variant="outline" disabled={!data?.hasNext} onClick={() => setPage(page + 1)}>التالي</Button>
        </nav>
      )}
    </main>
  )
}

function QuoteReply({ requestId, userId }) {
  const client = useQueryClient()
  const reply = useMutation({
    mutationFn: status => replyToOccasionRequest(requestId, status),
    retry: false,
    onSuccess: () => client.invalidateQueries({ queryKey: ['occasion-requests', userId] }),
  })
  const disabled = reply.isPending || reply.isSuccess

  return (
    <div className="mt-4 grid gap-2 border-t border-(--color-border-soft) pt-4">
      <div className="flex flex-wrap gap-2">
        <button type="button" disabled={disabled} onClick={() => reply.mutate('ACCEPTED')}
          className="min-h-11 rounded-full bg-(--color-primary) px-4 font-semibold text-(--color-on-primary) hover:bg-(--color-primary-dark) disabled:opacity-50">
          تأكيد الطلب
        </button>
        <button type="button" disabled={disabled} onClick={() => reply.mutate('CANCELLED')}
          className="min-h-11 rounded-full border border-(--color-primary) px-4 text-(--color-primary-dark) hover:bg-(--color-surface-warm-2) disabled:opacity-50">
          رفض العرض
        </button>
      </div>
      {reply.isPending && <p role="status">جارٍ إرسال ردّك…</p>}
      {reply.isSuccess && <p role="status">تم إرسال ردّك.</p>}
      {reply.isError && <p role="alert">تعذّر تأكيد الاستلام. حدّثوا الحالة قبل إعادة المحاولة.</p>}
    </div>
  )
}
