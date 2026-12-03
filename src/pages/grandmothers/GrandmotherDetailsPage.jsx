import { Link, useNavigate, useParams } from 'react-router-dom'
import useGrandmotherDetails from '../../hooks/useGrandmotherDetails'
import { isGrandmotherApiReady } from '../../services/grandmothersService'
import GrandmotherProfile from './components/GrandmotherProfile/GrandmotherProfile'

import GrandmotherItemsSection from './components/GrandmotherItemsSection/GrandmotherItemsSection'
import GrandmotherReviews from './components/GrandmotherReviews/GrandmotherReviews'
import GrandmotherCta from './components/GrandmotherCta/GrandmotherCta'

// TODO (أنت): الصور اختيارية (بدونها يظهر مربع بيج). لإضافتها، استورد الصورة هنا
// وضع المتغير بحقل image في البيانات تحت، مثال:
// import profileImage from '../../assets/اسم-الصورة.png'

// TODO (API): بيانات مؤقتة من التصميم (النصوص من لقطة صغيرة فراجعها).
// هذا هو الشكل الذي تتوقعه الصفحة، وعند ربط الـ API حوّل الرد إليه داخل grandmothersService.js
const MOCK_GRANDMOTHER = {
  id: 'umm-al-abd',
  name: 'مطبخ أم العبد',
  origin: 'من جداتنا المميزات',
  bio: 'سنين من الحب والخبرة، ووصفات توارثتها الأجيال، تُبقي طعمة البيت حاضرة بكل سفرة.',
  image: null,
  rating: 4.9,
  reviewsCount: 128,
  story: {
    text: 'بدأت  أم العبد رحلتها مع المونة أولاً لأقاربها في بيت العائلة الشامي، حيث كانت تراقب والدتها وجدتها  تحضّرن مونة المواسم بعناية وصبر. كبرت الحكاية وصارت سفرة الجيران تتحدث عن أسرار كبس المكدوس وتزويد الملح في المخللات، وتأصّل الطبخ البيتي الذي يجمع كل أفراد العائلة حول وصفة واحدة.',
    audioSrc: '', // TODO (API): رابط الصوت
    audioTitle: 'اسمعوا حكايتها بصوتها',
  },
  boxes: [
    { id: 'box-1', name: 'صندوق ضيافة ستّي', price: 42, image: null, description: 'تشكيلة ضيافة بيتية فيها مربّى ومخللات وزيتون ومكدوس.' },
    { id: 'box-2', name: 'صندوق سفرة البيت', price: 46, image: null, description: 'تشكيلة أكلات بيتية محضّرة بعناية مع وصفات العائلة.' },
    { id: 'box-3', name: 'صندوق المونة البلدية', price: 39, image: null, description: 'مجموعة مونة بلدية من خيار ومكدوس وزيتون وربّ البندورة.' },
  ],
  dishes: [
    { id: 'dish-1', name: 'ورق عنب', price: 22, image: null, description: 'ورق عنب محشي بالأرز واللحم أو بالزيت، يلفّ بيد خبيرة.' },
    { id: 'dish-2', name: 'مخلل مشكل', price: 12, image: null, description: 'مخلل مشكل بنكهة بيتية مقرمشة محضّر على الأصول.' },
    { id: 'dish-3', name: 'مكدوس بلدي', price: 18, image: null, description: 'مكدوس باذنجان بالجوز والفلفل الأحمر بزيت الزيتون.' },
  ],
  reviews: [
    { id: 'r1', rating: 5, text: 'البوكس وصل مرتب وطعمو متل أكل الجدّة بالضبط، رجّعتني لأيام الطفولة.', author: 'أبو طارق', city: 'دمشق' },
    { id: 'r2', rating: 5, text: 'المخلل مقرمش وطازة، والتغليف أنيق وكتير بيجنن كهدية.', author: 'ريما الحمصي', city: 'عمّان' },
    { id: 'r3', rating: 5, text: 'اشتريت المكدوس لأهلي برا البلد، وانبسطوا كتير بالنكهة الأصلية.', author: 'ليبا العلي', city: 'دبي' },
  ],
}

export default function GrandmotherDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data, isLoading, isError } = useGrandmotherDetails(id)

  // TODO: لا توجد صفحة تفاصيل منتج مربوطة بعد (/products/:id)، فالزر يذهب إليها مؤقتاً
  const handleItemAction = (item) => navigate(`/products/${item.id}`)

  if (isGrandmotherApiReady && isLoading) {
    return (
      <p role="status" className="container section text-center text-[length:var(--font-label-2)]">
        جارٍ التحميل...
      </p>
    )
  }

  if (isGrandmotherApiReady && (isError || !data)) {
    return (
      <div className="container section text-center">
        <p role="alert" className="text-[length:var(--font-label-2)]">
          تعذّر تحميل بيانات الجدة.
        </p>
        <Link to="/grandmothers" className="mt-(--space-3) inline-block text-(--color-accent) hover:underline">
          العودة إلى صفحة الجدات
        </Link>
      </div>
    )
  }

  const grandmother = isGrandmotherApiReady ? data : MOCK_GRANDMOTHER

  return (
    <>
      <GrandmotherProfile grandmother={grandmother} />
     

      <GrandmotherItemsSection
        id="boxes-title"
        title={`صناديق ${grandmother.name}`}
        subtitle="تشكيلات بيتية صنعتها بمحبة، لتوصلكم أطيب نكهات البيت."
        linkLabel="تصفّح جميع الصناديق"
        linkTo="/products"
        items={grandmother.boxes}
        actionLabel="اطلب الصندوق"
        onAction={handleItemAction}
      />

      <GrandmotherItemsSection
        id="dishes-title"
        title={`من ${grandmother.name}`}
        subtitle="وصفاتها الطيبة بالحنين والألفة بأول لقمة."
        linkLabel="تصفّح جميع الطبخات"
        linkTo="/products"
        items={grandmother.dishes}
        actionLabel="عرض التفاصيل"
        onAction={handleItemAction}
      />

      <GrandmotherReviews reviews={grandmother.reviews} />

      <GrandmotherCta
        title="خلّوا طعمة البيت توصل لعندكم"
        label="تصفّح صناديق مطبخية"
        to="/products"
      />
    </>
  )
}