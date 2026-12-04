import { useQuery } from '@tanstack/react-query'
import { getProducts, isProductsApiReady } from '../api/productsApi'

export default function useProducts(params) {
  return useQuery({
    queryKey: ['products', params],
    queryFn: () => getProducts(params),
    enabled: isProductsApiReady,
  })
}