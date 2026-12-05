import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { depositWallet, getWallet, getWalletTransactions } from '../api/walletApi'

export function useWallet(userId) {
  return useQuery({
    queryKey: ['wallet', userId, 'balance'],
    queryFn: ({ signal }) => getWallet(signal),
    retry: false,
    gcTime: 0,
  })
}

export function useWalletTransactions(userId, page) {
  return useQuery({
    queryKey: ['wallet', userId, 'transactions', page],
    queryFn: ({ signal }) => getWalletTransactions(page, signal),
    retry: false,
    gcTime: 0,
  })
}


export function useWalletDeposit(userId) {
  const client = useQueryClient()

  return useMutation({
    mutationFn: depositWallet,
    retry: false,
    onSuccess: () => client.invalidateQueries({ queryKey: ['wallet', userId] }),
  })
}
