import GiftBoxPreview from './components/GiftBoxPreview/GiftBoxPreview'
import { Link } from 'react-router-dom'
import readyBoxImage from '../../assets/readyGift.png'
import customBoxImage from '../../assets/customGift.png'
import ServiceCard from './components/ServiceCard/ServiceCard'

export default function GiftsPage() {
  return (
    <main dir="rtl" className="bg-(--color-background) py-8 text-(--color-text) md:py-12">
      <div className="container">
        <Link to="/occasions" className="text-(--color-primary) underline">
          المناسبات والهدايا
        </Link>

        <h1 className="mt-5 font-heading text-3xl md:text-5xl">اختاروا صندوق الهدية</h1>
        <p className="mb-6 mt-3 text-(--color-text-secondary)">
          التغليف وبطاقة الإهداء مشمولين بسعر الصندوق.
        </p>

        <div className="grid gap-5 md:grid-cols-2 md:gap-6">
          <ServiceCard
            title="صندوق هدية جاهز"
            description="اختاروا من الصناديق اللي حضّرتها الجدّات."
            media={<GiftBoxPreview closedImage={readyBoxImage} />}
            actionLabel="شوفوا الصناديق الجاهزة"
            to="/products"
          />

          <ServiceCard
            title="صندوق هدية على ذوقكم"
            description="اختاروا محتويات الصندوق حسب ذوق الشخص اللي رح يستلمه."
            image={customBoxImage}
            actionLabel="خصّصوا صندوق هدية"
            to="/custom-box?gift=1"
          />
        </div>
      </div>
    </main>
  )
}