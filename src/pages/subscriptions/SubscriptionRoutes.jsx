import { Navigate, Route, Routes, useParams } from 'react-router-dom'
import SubscriptionsPage from './SubscriptionsPage'
import SubscriptionMealsPage from './SubscriptionMealsPage'
import SubscriptionCheckoutPage from './SubscriptionCheckoutPage'
import MySubscriptionsPage from './MySubscriptionsPage'
import AccountSubscriptionPage from './AccountSubscriptionPage'
import SubscriptionDetailsPage from './SubscriptionDetailsPage'
import SubscriptionEditPage from './SubscriptionEditPage'
import useSubscriptionDemo from './useSubscriptionDemo'
import { dateFromToday, makeDays, plans } from './subscriptionData'

function PlanRoute({ demo, step }) {
  const { planId } = useParams()
  if (!Object.hasOwn(plans, planId)) return <Navigate to="/subscriptions" replace />
  const plan = plans[planId]
  const draft = demo.state.drafts[planId]
  const days = draft?.[0]?.date > dateFromToday() ? draft : makeDays(plan.days)
  const base = '/subscriptions/' + planId
  return step === 'meals'
    ? <SubscriptionMealsPage key={planId} base={base} plan={plan} days={days} onSave={(next) => demo.saveDraft(planId, next)} />
    : <SubscriptionCheckoutPage key={planId + step} base={base} planId={planId} days={days} demo={demo} payment={step === 'payment'} />
}

function SavedRoute({ demo, step }) {
  const { id, date } = useParams()
  if (!step && /^[1-9][0-9]*$/.test(id)) return <AccountSubscriptionPage />
  const record = demo.state.records.find((entry) => entry.id === id)
  if (!record) return <Navigate to="/subscriptions/mine" replace />
  if (step === 'edit') {
    const day = record.days.find((entry) => entry.date === date)
    return day
      ? <SubscriptionEditPage key={id + date} record={record} day={day} demo={demo} />
      : <Navigate to={'/subscriptions/mine/' + id} replace />
  }
  return <SubscriptionDetailsPage record={record} confirmation={step === 'confirmation'} />
}

const subscriptionControls = [
  '[&_.site-button]:inline-flex [&_.site-button]:min-h-11 [&_.site-button]:min-w-11 [&_.site-button]:items-center [&_.site-button]:justify-center [&_.site-button]:gap-2 [&_.site-button]:rounded-xl [&_.site-button]:border [&_.site-button]:px-4 [&_.site-button]:py-2 [&_.site-button]:text-base [&_.site-button]:font-semibold [&_.site-button]:transition-colors',
  '[&_.site-button--primary]:border-(--color-primary) [&_.site-button--primary]:bg-(--color-primary) [&_.site-button--primary]:text-white [&_.site-button--primary:hover]:bg-(--color-primary-dark)',
  '[&_.site-button--outline]:border-(--color-primary)/50 [&_.site-button--outline]:bg-(--color-surface-warm-2) [&_.site-button--outline]:text-(--color-primary-dark) [&_.site-button--outline:hover]:bg-(--color-secondary)/45',
  '[&_select]:min-h-11 [&_select]:cursor-pointer [&_select]:rounded-xl [&_select]:border-(--color-primary)/50 [&_select]:bg-(--color-surface-warm-2) [&_select]:px-3 [&_select]:text-base',
  '[&_:is(button,a,select):focus-visible]:outline-2 [&_:is(button,a,select):focus-visible]:outline-offset-2 [&_:is(button,a,select):focus-visible]:outline-(--color-primary)',
  '[&_:is(button:disabled,a[aria-disabled=true])]:cursor-not-allowed [&_:is(button:disabled,a[aria-disabled=true])]:opacity-50',
].join(' ')

export default function SubscriptionRoutes() {
  const demo = useSubscriptionDemo()
  return (
    <div className={subscriptionControls}>
      <Routes>
        <Route index element={<SubscriptionsPage />} />
        <Route path=":planId/meals" element={<PlanRoute demo={demo} step="meals" />} />
        <Route path=":planId/cart" element={<PlanRoute demo={demo} step="cart" />} />
        <Route path=":planId/payment" element={<PlanRoute demo={demo} step="payment" />} />
        <Route path="mine" element={<MySubscriptionsPage />} />
        <Route path="mine/:id" element={<SavedRoute demo={demo} />} />
        <Route path="mine/:id/confirmation" element={<SavedRoute demo={demo} step="confirmation" />} />
        <Route path="mine/:id/edit/:date" element={<SavedRoute demo={demo} step="edit" />} />
        <Route path="*" element={<Navigate to="/subscriptions" replace />} />
      </Routes>
    </div>
  )
}
