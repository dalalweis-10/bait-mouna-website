import { useQuery } from '@tanstack/react-query'
import { getSubscription, getSubscriptions } from '../api/subscriptionsApi'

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
