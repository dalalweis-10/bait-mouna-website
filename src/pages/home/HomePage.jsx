import TableBanner from './components/TableBanner/TableBanner'
import HeroSection from './components/HeroSection/HeroSection'
import FeaturedGrandma from './components/FeaturedGrandma/FeaturedGrandma'
import ProductsSection from './components/ProductsSection/ProductsSection'
import HowItWorks from './components/HowItWorks/HowItWorks'
import Button from '../../components/common/Button'
import { useHome } from '../../hooks/useHome'

function HomeStatus({ query, title, empty }) {
  return (
    <section className="container section">
      <h2 className="mb-3 text-2xl">{title}</h2>
      {query.isPending ? (
        <p role="status">جارٍ تحميل البيانات…</p>
      ) : query.isError ? (
        <>
          <p role="alert">تعذّر تحميل البيانات.</p>
          <Button onClick={() => query.refetch()} className="mt-3 rounded-lg bg-(--color-primary) px-4 py-2 text-white">
            أعد المحاولة
          </Button>
        </>
      ) : <p>{empty}</p>}
    </section>
  )
}

export default function HomePage() {
  const { grandmother, boxes } = useHome()

  return (
    <main className="max-sm:[&_.section]:!py-4">
      <HeroSection />
      {grandmother.data ? (
        <FeaturedGrandma grandmother={grandmother.data} />
      ) : (
        <HomeStatus query={grandmother} title="جدة الشهر" empty="لم يُعلن عن جدة هذا الشهر بعد." />
      )}
      {boxes.data?.length ? (
        <ProductsSection products={boxes.data} />
      ) : (
        <HomeStatus query={boxes} title="الصناديق الأكثر طلبًا" empty="لا توجد صناديق لعرضها حاليًا." />
      )}
      <TableBanner />
      <HowItWorks />
    </main>
  )
}
