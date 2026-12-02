import { useQuery } from '@tanstack/react-query'
import { getGrandmotherDetails, isGrandmotherApiReady } from '../services/grandmothersService'

export default function useGrandmotherDetails(id) {
  return useQuery({
    queryKey: ['grandmother', id],
    queryFn: () => getGrandmotherDetails(id),
    enabled: isGrandmotherApiReady && Boolean(id),
  })
}