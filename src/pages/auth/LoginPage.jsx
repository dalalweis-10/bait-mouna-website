import { Link } from 'react-router-dom'
import AuthLayout from './AuthLayout'
import LoginForm from './components/LoginForm'

// TODO (أنت): صورة الجرار فقط (بدون البطاقة)، ضع مسارها الصحيح هنا
import loginImage from '../../assets/Container (1).png'

export default function LoginPage() {
  // TODO (API لاحقاً): أضف handleLogin ومرّره كـ onSubmit مع loading وserverError لـ LoginForm
  return (
    <AuthLayout
      image={loginImage}
      imageAlt="صندوق خشبي فيه مرطبانات مونة بيتية"
      title="أهلاً بعودتك!"
      subtitle="سجّل دخولك لتكمل رحلتك مع نكهات البيت الأصيل."
      footer={
        <>
          ليس لديك حساب؟{' '}
          {/* TODO: Route /register غير موجود بعد */}
          <Link to="/register" className="text-(--color-accent) hover:underline">
            إنشاء حساب جديد
          </Link>
        </>
      }
    >
      <LoginForm />
    </AuthLayout>
  )
}