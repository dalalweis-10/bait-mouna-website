import { useQuery } from '@tanstack/react-query'
import { getProducts, isProductsApiReady } from '../services/productsService'

export default function useProducts(params) {
  return useQuery({
    queryKey: ['products', params],
    queryFn: () => getProducts(params),
    enabled: isProductsApiReady,
  })
}