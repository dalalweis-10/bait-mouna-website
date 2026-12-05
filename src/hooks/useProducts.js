import { useQuery } from '@tanstack/react-query'
import { getProducts, isProductsApiReady } from '../api/productsApi'

export default function useProducts(params) {
  return useQuery({
    queryKey: ['products', params],
    queryFn: ({ signal }) => getProducts(params, { signal }),
    enabled: isProductsApiReady,
  })
}