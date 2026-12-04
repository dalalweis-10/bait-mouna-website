import AuthLayout from './AuthLayout'
import LoginForm from './components/LoginForm'

export default function LoginPage() {
  return (
    <AuthLayout title="تسجيل الدخول" subtitle="سجّل دخولك لتتابع طلباتك واشتراكاتك." footerText="ليس لديك حساب؟" linkTo="/register" linkText="أنشئ حسابًا">
      <LoginForm />
    </AuthLayout>
  )
}
