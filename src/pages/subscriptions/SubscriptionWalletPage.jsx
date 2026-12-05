import { Navigate, useParams } from 'react-router-dom'

export default function SubscriptionWalletPage() {
  const { id } = useParams()
  const target = /^[1-9][0-9]*$/.test(id ?? '') ? '/wallet?subscriptionId=' + id : '/subscriptions/mine'
  return <Navigate to={target} replace />
}
