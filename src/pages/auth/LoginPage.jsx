import { useLocation, useNavigate } from 'react-router-dom'
import AuthLayout from './AuthLayout'
import LoginForm from './components/LoginForm'
import { authErrorMessage, useLogin } from '../../hooks/useAuth'

export default function LoginPage() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const login = useLogin()

  function submit(credentials) {
    if (login.isPending) return
    login.mutate(credentials, { onSuccess: () => {
      const target = state?.returnTo
      const allowed = typeof target === 'string' &&
        /^\/(?:checkout|subscriptions\/(?:week|month)\/cart)$/.test(target)

      navigate(allowed ? target : '/', {
        replace: true,
        state: {
          ...(allowed ? state?.returnState : {}),
          showNamliyaIntro: true,
        },
      })
    } })
  }

  return (
    <AuthLayout title="تسجيل الدخول" subtitle="أهلاً بعودتك" footerText="ليس لديك حساب؟" linkTo="/register" linkText="أنشئ حسابًا">
      {state?.registered && <p role="status" className="mb-4 text-sm text-(--color-primary-dark)">تم إنشاء حسابك. سجّل الدخول للمتابعة.</p>}
      <LoginForm initialEmail={state?.email} onSubmit={submit} loading={login.isPending} serverError={authErrorMessage(login.error, 'login')} />
    </AuthLayout>
  )
}
