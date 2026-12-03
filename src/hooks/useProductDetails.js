import { useQuery } from '@tanstack/react-query'
import { getProductDetails, isProductDetailsApiReady } from '../services/productsService'

export default function useProductDetails(id) {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => getProductDetails(id),
    enabled: isProductDetailsApiReady && Boolean(id),
  })
}