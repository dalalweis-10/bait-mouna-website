import { useQuery } from '@tanstack/react-query'
import { getGrandmotherDetails, isGrandmotherApiReady } from '../services/grandmothersService'

export default function useGrandmotherDetails(id) {
  return useQuery({
    queryKey: ['grandmother', id],
    queryFn: ({ signal }) => getGrandmotherDetails(id, { signal }),
    enabled: isGrandmotherApiReady && Boolean(id),
  })
}