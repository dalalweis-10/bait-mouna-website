import { useSyncExternalStore } from 'react'
import { useMutation } from '@tanstack/react-query'
import { registerUser } from '../api/authApi'
import { getSession, loginCustomer, logoutCustomer, subscribeSession } from '../api/authSession'

export function useSession() {
  return useSyncExternalStore(subscribeSession, getSession)
}

export function useLogin() {
  return useMutation({ mutationFn: loginCustomer, gcTime: 0 })
}

export function useRegister() {
  return useMutation({ mutationFn: registerUser, gcTime: 0 })
}

export function useLogout() {
  return useMutation({ mutationFn: logoutCustomer })
}

export function authErrorMessage(error, action) {
  if (!error) return ''
  const status = error.response?.status
  if (status === 401 && action === 'login') return 'البريد الإلكتروني أو كلمة المرور غير صحيحة.'
  if (status === 409 && action === 'register') return 'البريد الإلكتروني مسجّل مسبقًا.'
  if (status === 400) return 'تحقّق من البيانات المدخلة وحاول مرة ثانية.'
  if (status === 429) return 'انتظر قليلًا قبل إعادة المحاولة.'
  if (error.isAxiosError && !error.response) return 'تعذّر الاتصال بالخادم. جرّب مرة ثانية.'
  if (!error.isAxiosError) return error.message
  return 'تعذّر إكمال العملية. جرّب مرة ثانية.'
}
