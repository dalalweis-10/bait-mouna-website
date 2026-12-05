import { useNavigate, useLocation } from 'react-router-dom'
import AuthLayout from './AuthLayout'
import RegisterForm from './components/RegisterForm/RegisterForm'
import { authErrorMessage, useRegister } from '../../hooks/useAuth'

export default function RegisterPage() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const register = useRegister()

  function submit(values) {
    if (register.isPending) return
    register.mutate(values, {
      onSuccess: () => navigate('/login', { replace: true, state: { ...state, registered: true, email: values.email } }),
    })
  }

  return (
    <AuthLayout title="إنشاء حساب" subtitle="أنشئ حسابك لتطلب من مونة الجدات." footerText="لديك حساب؟" linkTo="/login" linkText="سجّل الدخول">
      <RegisterForm onSubmit={submit} loading={register.isPending} serverError={authErrorMessage(register.error, 'register')} />
    </AuthLayout>
  )
}
