import { useState } from 'react'
import SubscriptionWalletPage from './SubscriptionWalletPage'
import { useSubscriptionMeals } from '../../hooks/useSubscriptions'
import Button from '../../components/common/Button'
import SubscriptionFrame from './components/SubscriptionFrame'
import { Navigate, Route, Routes, useParams } from 'react-router-dom'
import SubscriptionsPage from './SubscriptionsPage'
import SubscriptionMealsPage from './SubscriptionMealsPage'
import SubscriptionCheckoutPage from './SubscriptionCheckoutPage'
import MySubscriptionsPage from './MySubscriptionsPage'
import AccountSubscriptionPage from './AccountSubscriptionPage'
import { earliestSubscriptionDate, makeDays, plans } from './subscriptionData'

function PlanRoute({ drafts, saveDraft, step }) {
  const { planId } = useParams()
  if (!Object.hasOwn(plans, planId)) return <Navigate to="/subscriptions" replace />
  return <CatalogPlan key={planId} drafts={drafts} saveDraft={saveDraft} step={step} planId={planId} />
}

function CatalogPlan({ drafts, saveDraft, step, planId }) {
  const query = useSubscriptionMeals()
  const plan = plans[planId]
  const base = '/subscriptions/' + planId

  if (query.isPending || query.isError || !query.data.length) {
    return <SubscriptionFrame title={plan.title}>
      {query.isPending && <p role="status">جارٍ تحميل الطبخات…</p>}
      {query.isError && <>
        <p role="alert">تعذّر تحميل الطبخات.</p>
        <Button onClick={() => query.refetch()}>أعد المحاولة</Button>
      </>}
      {query.isSuccess && <p>لا توجد طبخات متاحة للاشتراك حاليًا.</p>}
    </SubscriptionFrame>
  }

  const catalog = query.data
  const draftKey = 'catalog-' + planId
  const draft = drafts[draftKey]
  const firstDate = earliestSubscriptionDate()
  const datesShifted = Boolean(draft?.length && draft.some(day => day.date < firstDate))
  const saved = datesShifted
    ? makeDays(plan.days, firstDate).map((day, index) => ({ ...day, items: draft[index]?.items ?? {} }))
    : draft?.length ? draft : makeDays(plan.days, firstDate)
  const days = saved.map(day => ({
    ...day,
    items: Object.fromEntries(catalog.filter(meal => day.items[meal.id] > 0)
      .map(meal => [meal.id, Math.min(day.items[meal.id], meal.limit)])),
  }))

  return step === 'meals'
    ? <SubscriptionMealsPage base={base} plan={plan} days={days} catalog={catalog} onSave={next => saveDraft(draftKey, next)} />
    : <SubscriptionCheckoutPage base={base} datesShifted={datesShifted} days={days} catalog={catalog} planId={planId} onSaved={() => saveDraft(draftKey, [])} payment={step === 'payment'} />
}

function SavedRoute() {
  const { id } = useParams()
  return /^[1-9][0-9]*$/.test(id) ? <AccountSubscriptionPage /> : <Navigate to="/subscriptions/mine" replace />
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
  const [drafts, setDrafts] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem('namliya.subscription.drafts') || '{}') || {}
    } catch {
      return {}
    }
  })
  function saveDraft(plan, days) {
    setDrafts(current => {
      const next = { ...current, [plan]: days }
      try {
        sessionStorage.setItem('namliya.subscription.drafts', JSON.stringify(next))
      } catch {
        // Keep the draft in memory if storage is unavailable.
      }
      return next
    })
  }
  return (
    <div className={subscriptionControls}>
      <Routes>
        <Route index element={<SubscriptionsPage />} />
        <Route path=":planId/meals" element={<PlanRoute drafts={drafts} saveDraft={saveDraft} step="meals" />} />
        <Route path=":planId/cart" element={<PlanRoute drafts={drafts} saveDraft={saveDraft} step="cart" />} />
        <Route path=":planId/payment" element={<PlanRoute drafts={drafts} saveDraft={saveDraft} step="payment" />} />
        <Route path="mine" element={<MySubscriptionsPage />} />
        <Route path="mine/:id" element={<SavedRoute />} />
        <Route path="mine/:id/payment" element={<SubscriptionWalletPage />} />
        <Route path="mine/:id/confirmation" element={<SavedRoute />} />
        <Route path="mine/:id/edit/:date" element={<SavedRoute />} />
        <Route path="*" element={<Navigate to="/subscriptions" replace />} />
      </Routes>
    </div>
  )
}
