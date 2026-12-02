import { Link } from 'react-router-dom'
import AuthLayout from './AuthLayout'
import RegisterForm from './components/RegisterForm/RegisterForm'

// TODO (أنت): نفس سطر الـ import الموجود بـ LoginPage.jsx (نفس صورة الجرار)
import loginImage from '../../assets/Container (1).png'

export default function RegisterPage() {
  // TODO (API لاحقاً): أضف handleRegister ومرّره كـ onSubmit مع loading وserverError
  return (
    <AuthLayout
      image={loginImage}
      imageAlt="صندوق خشبي فيه مرطبانات مونة بيتية"
      title="خلّينا نكون جزء من حكايتك!"
      subtitle="أنشئ حسابك واكتشف وصفاتنا ونكهاتنا الأصيلة."
      footer={
        <>
          لديك حساب بالفعل؟{' '}
          <Link to="/login" className="text-(--color-accent) hover:underline">
            تسجيل الدخول
          </Link>
        </>
      }
    >
      <RegisterForm />
    </AuthLayout>
  )
}