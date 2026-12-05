import { useQuery } from '@tanstack/react-query'
import { getProductDetails, isProductDetailsApiReady } from '../api/productsApi'

export default function useProductDetails(id) {
  return useQuery({
    queryKey: ['box', id],
    queryFn: ({ signal }) => getProductDetails(id, { signal }),
    enabled: isProductDetailsApiReady && Boolean(id),
  })
}