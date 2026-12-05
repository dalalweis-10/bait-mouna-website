import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { getProfile, updateProfile, uploadAvatar } from '../api/profileApi'

export function useProfile(userId) {
  const client = useQueryClient()
  const queryKey = ['profile', userId]
  const profile = useQuery({
    queryKey,
    queryFn: ({ signal }) => getProfile(signal),
    gcTime: 0,
    retry: false,
  })

  const reload = () => client.invalidateQueries({ queryKey, exact: true })
  const save = useMutation({ mutationFn: updateProfile, onSuccess: reload })
  const avatar = useMutation({ mutationFn: uploadAvatar, onSuccess: reload })

  return { profile, save, avatar }
}
