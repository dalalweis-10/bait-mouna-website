import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import Button from '../../../components/common/Button'
import { getWalletTransactions } from '../../../api/walletApi'

const labels = new Map([
  ['DEPOSIT', 'شحن المحفظة'],
  ['WITHDRAWAL', 'سحب'],
  ['HOLD', 'حجز مبلغ'],
  ['RELEASE', 'فكّ الحجز'],
  ['PAYMENT', 'دفع'],
  ['REFUND', 'استرداد'],
])

export default function WalletTransactions({ userId, cardClass, formatAmount }) {
  const [page, setPage] = useState(1)
  const { data, isPending, isError, isFetching, refetch } = useQuery({
    queryKey: ['wallet-transactions', userId, page],
    queryFn: ({ signal }) => getWalletTransactions(page, signal),
    gcTime: 0,
    retry: false,
  })

  return (
    <section aria-labelledby="wallet-transactions" className={cardClass}>
      <h2 id="wallet-transactions" className="font-heading text-2xl">سجلّ حركات المحفظة</h2>
      {isPending && <p role="status" className="mt-3">جارٍ تحميل الحركات…</p>}
      {isError && (
        <div className="mt-3 grid justify-items-start gap-2">
          <p role="alert">تعذّر تحميل سجلّ الحركات.</p>
          <Button variant="outline" disabled={isFetching} onClick={() => refetch()}>إعادة المحاولة</Button>
        </div>
      )}
      {!isError && data?.entries.length === 0 && <p className="mt-3">ما في حركات بهالصفحة.</p>}
      {!isError && data?.entries.length > 0 && (
        <ul className="mt-3 divide-y divide-(--color-border)">
          {data.entries.map(({ id, type, amount, createdAt }) => {
            const date = createdAt ? new Date(createdAt) : null
            const hasAmount = (typeof amount === 'number' || (typeof amount === 'string' && amount.trim()))
              && Number.isFinite(Number(amount))
            return (
              <li key={id} className="flex flex-wrap justify-between gap-2 py-3">
                <div>
                  <p>{labels.get(type) ?? 'حركة محفظة'}</p>
                  {date && Number.isFinite(date.getTime()) && (
                    <time dateTime={createdAt} className="text-sm text-(--color-text-secondary)">
                      {date.toLocaleDateString('ar-SY')}
                    </time>
                  )}
                </div>
                {hasAmount && <bdi dir="ltr" className="font-bold">{formatAmount(amount)}</bdi>}
              </li>
            )
          })}
        </ul>
      )}
      {(page > 1 || data?.hasNext) && (
        <nav aria-label="صفحات سجلّ المحفظة" className="mt-4 flex flex-wrap items-center gap-3">
          <Button variant="outline" disabled={page === 1} onClick={() => setPage(page - 1)}>السابق</Button>
          <span>صفحة {page}</span>
          <Button variant="outline" disabled={isError || !data?.hasNext} onClick={() => setPage(page + 1)}>التالي</Button>
        </nav>
      )}
    </section>
  )
}
