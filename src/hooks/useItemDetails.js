import { useQuery } from '@tanstack/react-query'
import { getItemDetails } from '../services/productsService'

export default function useItemDetails(id) {
  return useQuery({
    queryKey: ['item', id],
    queryFn: ({ signal }) => getItemDetails(id, { signal }),
    enabled: Boolean(id),
  })
}