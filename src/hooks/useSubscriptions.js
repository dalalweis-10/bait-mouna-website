import { createSubscriptionAddress, getSubscriptionAddresses } from '../api/subscriptionsApi'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { confirmSubscription, getSubscriptionWallet, createSubscription, getSubscription, getSubscriptionMeals, getSubscriptions } from '../api/subscriptionsApi'

export function useSubscriptions(userId, page) {
  return useQuery({
    queryKey: ['subscriptions', userId, 'list', page],
    queryFn: async ({ signal }) => {
      const result = await getSubscriptions(page, signal)
      const rows = Array.isArray(result) ? result : result?.data
      if (!Array.isArray(rows) || rows.some((row) => !/^[1-9][0-9]*$/.test(String(row?.id)))) {
        throw new Error('تعذّرت قراءة قائمة الاشتراكات من الخادم.')
      }
      const meta = result.meta ?? result
      const next = meta.totalPages != null ? page < Number(meta.totalPages)
        : meta.total != null ? page * Number(meta.limit ?? 10) < Number(meta.total)
          : rows.length === 10
      return { rows, next }
    },
    gcTime: 0,
    retry: false,
  })
}

export function useSubscription(userId, id) {
  return useQuery({
    queryKey: ['subscriptions', userId, 'details', id],
    queryFn: async ({ signal }) => {
      const result = await getSubscription(id, signal)
      const record = result?.data ?? result
      if (String(record?.id) !== id) throw new Error('تعذّرت قراءة تفاصيل الاشتراك من الخادم.')
      return record
    },
    gcTime: 0,
    retry: false,
  })
}


export function useSubscriptionMeals() {
  return useQuery({
    queryKey: ['subscriptions', 'meal-catalog'],
    queryFn: ({ signal }) => getSubscriptionMeals(signal),
    retry: false,
  })
}


export function useCreateSubscription(userId) {
  const client = useQueryClient()
  return useMutation({
    mutationFn: createSubscription,
    retry: false,
    onSuccess: () => client.invalidateQueries({ queryKey: ['subscriptions', userId, 'list'] }),
  })
}


export function useSubscriptionWallet(userId) {
  return useQuery({
    queryKey: ['wallet', userId],
    queryFn: ({ signal }) => getSubscriptionWallet(signal),
    retry: false,
    gcTime: 0,
  })
}

export function useConfirmSubscription(userId, id) {
  const client = useQueryClient()
  return useMutation({
    mutationFn: () => confirmSubscription(id),
    retry: false,
    onSuccess: () => {
      client.invalidateQueries({ queryKey: ['subscriptions', userId] })
      client.invalidateQueries({ queryKey: ['wallet', userId] })
    },
  })
}

export function useSubscriptionAddresses(userId) {
  const client = useQueryClient()
  const queryKey = ['subscription-addresses', userId]
  const addresses = useQuery({
    queryKey,
    queryFn: ({ signal }) => getSubscriptionAddresses(signal),
    enabled: Boolean(userId),
    gcTime: 0,
    retry: false,
  })
  const addAddress = useMutation({
    mutationFn: createSubscriptionAddress,
    retry: false,
    onSuccess: () => client.invalidateQueries({ queryKey, exact: true }),
  })
  return { addresses, addAddress }
}
