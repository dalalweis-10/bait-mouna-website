import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import useProductDetails from '../../hooks/useProductDetails'
import { isProductDetailsApiReady } from '../../services/productsService'
import ProductOverview from './components/ProductOverview/ProductOverview'
import ProductContents from './components/ProductContents/ProductContents'
import ProductStory from './components/ProductStory/ProductStory'
import ProductReviews from './components/ProductReviews/ProductReviews'
import RelatedProducts from './components/RelatedProducts/RelatedProducts'

// TODO (أنت، اختياري): الصور اختيارية، image: null يعرض مربع بيج. لإضافة صورة استوردها هنا:
// import mainImage from '../../assets/اسم-الصورة.png'

// TODO (API): بيانات مؤقتة من التصميم (النصوص من لقطة صغيرة فراجعها).
// هذا هو الشكل الذي تتوقعه الصفحة، وعند ربط الـ API حوّل الرد إليه داخل productsService.js
const MOCK_PRODUCT = {
  id: 'baladiya',
  name: 'صندوق المونة البلدية',
  description:
    'من خيرات البيت البلدي، جمعتكم أم العبد تشكيلة من أطيب أصناف المونة المحضّرة على أصولها وبوصفاتها الأصيلة.',
  price: 58,
  currency: '$',
  image: null,
  available: true,
  rating: 4.9,
  reviewsCount: 42,
  grandmotherName: 'أم العبد',
  shippingNote: 'منتج قابل للشحن الدولي',
  contents: [
    {
      id: 'c1',
      name: 'المكدوس البلدي',
      image: null,
      quantityLabel: 'مرطبان 750 غ',
      description: 'باذنجان بلدي صغير محشي بالجوز والفليحة المجففة، مكبوس بزيت الزيتون.',
    },
    {
      id: 'c2',
      name: 'الزيتون المكبوس',
      image: null,
      quantityLabel: 'مرطبان 650 غ',
      description: 'زيتون أخضر بلدي مكبوس بشرائح الليمون والفلفلة على الطريقة البيتية.',
    },
    {
      id: 'c3',
      name: 'الزعتر البلدي',
      image: null,
      quantityLabel: 'عبوة 400 غ',
      description: 'زعتر بري مطحون مع السمسم المحمص والسماق البلدي.',
    },
    {
      id: 'c4',
      name: 'دبس الفليحة',
      image: null,
      quantityLabel: 'مرطبان 500 غ',
      description: 'فليحة حمراء مغلية بالسكر ومطحونة بنكهة بيتية أصيلة.',
    },
    {
      id: 'c5',
      name: 'المخللات المشكلة',
      image: null,
      quantityLabel: 'مرطبان 650 غ',
      description: 'تشكيلة مقرمشة من الخيار والجزر والقرنبيط والفلفل الحار.',
    },
  ],
  story: {
    text: 'في بيت أم العبد، تبدأ حكاية المونة مع شمس الصيف وأوائل الخريف: تختار حبات الباذنجان والزيتون والفليحة بنفسها، وتحضّرها على مهل كما تعلّمت من أمها وجدتها. كل مرطبان يُكبس بزيت الزيتون الصافي والملح الصخري دون أي إضافات، ليحفظ طعم الضيعة ودفء مائدة العائلة أينما كنتم.',
  },
  reviews: [
    {
      id: 'r1',
      rating: 5,
      author: 'سمر الخوجي',
      text: 'المكدوس ودبس الفليحة طعمهم مثل شغل البيت تماماً، والتغليف وصل بحالة ممتازة.',
    },
    {
      id: 'r2',
      rating: 5,
      author: 'طارق الدباغ',
      text: 'الزيتون المكبوس والمخللات مقرمشة وطازجة، والزعتر البلدي ريحته بتعبّي المطبخ، تسلم إيديها.',
    },
    {
      id: 'r3',
      rating: 5,
      author: 'ريم الشعيبي',
      text: 'كل صنف أطيب من التاني، والبوكس رجّعني لأيام الفطور الشامي مع العيلة.',
    },
  ],
  related: [
    {
      id: 'sobah-al-daya',
      name: 'صندوق صباح الضيعة',
      price: 42,
      currency: '$',
      image: null,
      itemsCount: 4,
      grandmotherName: 'أم العبد',
      description: 'فطور شامي بلدي من الزعتر والزيتون والقلية البيتية.',
    },
    {
      id: 'sufrat-umm-al-abd',
      name: 'صندوق سفرة أم العبد',
      price: 54,
      currency: '$',
      image: null,
      itemsCount: 5,
      grandmotherName: 'أم العبد',
      description: 'أكلات بيتية رائعة من ورق العنب والكبة وسمك دبس الرمان الأصلي.',
    },
    {
      id: 'mouneh-al-shita',
      name: 'صندوق مونة الشتاء',
      price: 50,
      currency: '$',
      image: null,
      itemsCount: 6,
      grandmotherName: 'أم العبد',
      description: 'مربيات موسمية ودبس وتين مجفف وجوز بلدي لأمسيات الشتاء الدافئة.',
    },
  ],
}

export default function ProductDetailsPage() {
  const { id } = useParams()
  const { data, isLoading, isError, refetch } = useProductDetails(id)

  // الإشعار مربوط بـ id البوكس، فيختفي لحاله عند الانتقال لبوكس ثاني (بدون setState داخل effect)
  const [notice, setNotice] = useState({ id: null, text: '' })

  // عند الانتقال من بوكس لآخر (من "اكتشفوا كمان") نرجع لأعلى الصفحة
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [id])

  // TODO (API/السلة): اربطها بمنطق السلة عند توفره. لا نعرض رسالة نجاح وهمية.
  const handleAddToCart = (product, quantity) => {
    setNotice({
      id,
      text: `السلة غير مفعّلة بعد (بانتظار الربط): ${product.name} × ${quantity}`,
    })
  }

  if (isProductDetailsApiReady && isLoading) {
    return (
      <p role="status" className="container section text-center text-[length:var(--font-label-2)]">
        جارٍ التحميل...
      </p>
    )
  }

  if (isProductDetailsApiReady && (isError || !data)) {
    return (
      <div className="container section text-center">
        <p role="alert" className="text-[length:var(--font-label-2)]">
          تعذّر تحميل بيانات البوكس.
        </p>
        <div className="mt-(--space-4) flex justify-center gap-(--space-4)">
          <button type="button" onClick={() => refetch()} className="text-(--color-accent) hover:underline">
            إعادة المحاولة
          </button>
          <Link to="/products" className="text-(--color-accent) hover:underline">
           العودة إلى البوكسات
          </Link>
        </div>
      </div>
    )
  }

  const product = isProductDetailsApiReady ? data : MOCK_PRODUCT

  return (
    <>
      {/* key: يعيد ضبط عدّاد الكمية عند تغيّر البوكس */}
      <ProductOverview key={product.id} product={product} onAddToCart={handleAddToCart} />

      {notice.id === id && notice.text && (
        <p
          role="status"
          className="container mt-(--space-4) text-center text-[length:var(--font-caption)] text-(--color-accent)"
        >
          {notice.text}
        </p>
      )}

      <ProductContents items={product.contents} />ٍ
      <ProductStory story={product.story} />
      <ProductReviews
        rating={product.rating}
        reviewsCount={product.reviewsCount}
        reviews={product.reviews}
      />
      <RelatedProducts
        title={
          product.grandmotherName
            ? `اكتشفوا كمان من صناديق ${product.grandmotherName}`
            : 'اكتشفوا كمان من صناديقنا'
        }
        products={product.related}
      />
    </>
  )
}