import AuthLayout from './AuthLayout'
import RegisterForm from './components/RegisterForm/RegisterForm'

export default function RegisterPage() {
  return (
    <AuthLayout title="إنشاء حساب" subtitle="أنشئ حسابك لتطلب من مونة الجدات." footerText="لديك حساب؟" linkTo="/login" linkText="سجّل الدخول">
      <RegisterForm />
    </AuthLayout>
  )
}
