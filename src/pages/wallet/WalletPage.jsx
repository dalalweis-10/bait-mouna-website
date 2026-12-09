import { useNavigate } from 'react-router-dom'
import WalletTopUp from './components/WalletTopUp'
import { FiCreditCard } from 'react-icons/fi'
import { Link, Navigate, useLocation, useSearchParams } from 'react-router-dom'
import Button from '../../components/common/Button'
import { useSession } from '../../hooks/useAuth'
import { useWallet } from '../../hooks/useWallet'
import OrderSummary from '../checkout/components/OrderSummary/OrderSummary'
import { WalletTransactions, WalletSubscriptionPayment, readAmount, formatAmount } from './WalletPanels'

export default function WalletPage() {
  const session = useSession()
  if (!session) return <Navigate to="/login" replace />
  return <ConnectedWallet key={session.user.id} userId={session.user.id} />
}

function ConnectedWallet({ userId }) {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const { state, pathname } = useLocation()
  const requestedId = params.get('subscriptionId')
  const subscriptionId = /^[1-9][0-9]*$/.test(requestedId ?? '') ? requestedId : null
  const order = pathname === '/checkout/wallet' ? state?.orderDraft : undefined
  const hasOrder = Boolean(order?.items?.length)
  const wallet = useWallet(userId)
  const balance = readAmount(wallet.data?.balance)
  const returnTo = hasOrder ? '/checkout' : subscriptionId ? '/subscriptions/mine/' + subscriptionId : '/profile'

  return (
    <main dir="rtl" className="bg-(--color-background) max-sm:py-4 py-8 text-(--color-text) sm:py-12">
      <div className="container grid max-w-5xl gap-3 sm:gap-5">
        <Link to={returnTo} state={hasOrder ? { orderDraft: order, paymentMethod: 'WALLET', delivery: state?.delivery } : undefined}
          className="justify-self-start text-sm font-semibold text-(--color-primary-dark) hover:underline">
          {hasOrder ? 'العودة لتأكيد الطلب' : subscriptionId ? 'العودة إلى الاشتراك' : 'العودة إلى الملف الشخصي'}
        </Link>
        <h1 className="font-heading text-3xl sm:text-4xl">محفظتي</h1>
        <div className={'grid items-start gap-5 ' + (subscriptionId || hasOrder ? 'lg:grid-cols-[minmax(0,1fr)_minmax(0,23rem)]' : '')}>
          <div className="grid gap-3 sm:gap-5">
            <section aria-labelledby="wallet-balance" className="rounded-2xl bg-(--color-primary-dark) p-5 text-white sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <h2 id="wallet-balance" className="font-heading text-xl">الرصيد الحالي</h2>
                <FiCreditCard size={26} aria-hidden="true" />
              </div>
              {wallet.isPending ? <p className="mt-4" role="status">جارٍ تحميل الرصيد…</p>
                : wallet.isError || balance === null ? (
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <p role="alert">تعذّر قراءة رصيد المحفظة.</p>
                    <Button onClick={() => wallet.refetch()} className="min-h-11 rounded-xl border border-white px-4">أعد المحاولة</Button>
                  </div>
                ) : <p className="mt-4 text-3xl font-bold"><bdi dir="ltr">{formatAmount(balance)}</bdi></p>}
            </section>
            <WalletTopUp
              userId={userId}
              onDepositSuccess={() => {
                if (hasOrder && (state?.resumeOrder || !order?.internationalShipping)) {
                  navigate('/checkout', {
                    replace: true,
                    state: {
                      orderDraft: order,
                      paymentMethod: 'WALLET',
                      delivery: state?.delivery,
                      autoConfirm: Boolean(order?.internationalShipping && state?.resumeOrder),
                      requestInfo: state?.requestInfo,
                    },
                  })
                }
              }}
            />
            <WalletTransactions userId={userId} />
          </div>
          {subscriptionId && <WalletSubscriptionPayment key={subscriptionId} id={subscriptionId} userId={userId} wallet={wallet} balance={balance} />}
          {hasOrder && (
            <aside className="grid gap-4">
              <OrderSummary items={order.items} occasion={order.occasion} gift={order.giftOption} />
              <section className="rounded-2xl border border-(--color-border-soft) bg-(--color-surface) p-5">
                <h2 className="font-heading text-2xl">دفع الطلب بالمحفظة</h2>
                <p className="mt-2">يظهر المبلغ المستحق بعد تسعير الطلب.</p>
              </section>
            </aside>
          )}
        </div>
      </div>
    </main>
  )
}
