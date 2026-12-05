import occasionsImage from '../../assets/party.png'
import giftsImage from '../../assets//GiftBox.png'
import ServiceCard from './components/ServiceCard/ServiceCard'

export default function OccasionsGiftsPage() {
  return (
    <main dir="rtl" className="bg-(--color-background) py-8 text-(--color-text) md:py-12">
      <div className="container">
        <h1 className="mb-6 font-heading text-3xl md:mb-8 md:text-5xl">المناسبات والهدايا</h1>

        <div className="grid gap-5 md:grid-cols-2 md:gap-6">
          <ServiceCard
            title="طلبات المناسبات"
            description="اختاروا مونة ووجبات وصناديق لضيافة مناسبتكم."
            image={occasionsImage}
            actionLabel="طلبات المناسبات"
            to="/occasions/catering"
          />

          <ServiceCard
            title="أرسل صندوق هدية"
            description="اختاروا صندوق مونة جاهز أو حضّروا صندوق على ذوقكم."
            image={giftsImage}
            actionLabel="اختَر هديتك"
            to="/occasions/gifts"
          />
        </div>
      </div>
    </main>
  )
}