import { useMemo, useState } from 'react'
import useProducts from '../../hooks/useProducts'
import { isProductsApiReady } from '../../services/productsService'
import ProductsHero from './components/ProductsHero/ProductsHero'
import ProductsToolbar from './components/ProductsToolbar/ProductsToolbar'
import ProductsGrid from './components/ProductsGrid/ProductsGrid'
import CustomBoxBanner from './components/CustomBoxBanner/CustomBoxBanner'


import heroBackground from '../../assets/HeroBox.png'
import bannerBackground from '../../assets/Box.png'

// TODO (API): التصنيفات والبيانات هنا مؤقتة من التصميم (النصوص من لقطة صغيرة فراجعها)
const DEFAULT_CATEGORIES = [
  { id: 'all', label: 'الكل' },
  { id: 'winter', label: 'أكلات الشتاء' },
  { id: 'summer', label: 'أكلات الصيف' },
  { id: 'home', label: 'الأكلات البيتية' },
  { id: 'international', label: 'منتج للشحن الدولي' },
]

// TODO (أنت، اختياري): صور المنتجات. image: null يعرض مربع بيج بدل الصورة.
const MOCK_PRODUCTS = [
  {
    id: 'khairat-al-daya',
    name: 'صندوق خيرات الضيعة',
    price: 42,
    currency: '$',
    image: null,
    available: true,
    itemsCount: 6,
    grandmotherName: 'أم خليل',
    categories: ['home'],
    description: 'تشكيلة متكاملة من المخللات والمربيات والزيتون، محضّرة بنكهة الضيعة.',
  },
  {
    id: 'sufrat-sitti',
    name: 'صندوق سفرة ستي',
    price: 48,
    currency: '$',
    image: null,
    available: true,
    itemsCount: 5,
    grandmotherName: 'أم سليم',
    categories: ['home', 'winter'],
    description: 'تشكيلة من الأكلات البيتية الأصيلة، ورق عنب مطبوخ بالزيت، وفطائر بيتية.',
  },
  {
    id: 'lammet-al-ahbab',
    name: 'صندوق لمّة الأحباب',
    price: 56,
    currency: '$',
    image: null,
    available: true,
    itemsCount: 8,
    grandmotherName: 'أم رضى',
    categories: ['summer', 'international'],
    description: 'تشكيلة ضيافة فاخرة تجمع الحلويات والمكسرات والفواكه المجففة.',
  },
  {
    id: 'mouneh-al-mawsem',
    name: 'صندوق مؤونة الموسم',
    price: 52,
    currency: '$',
    image: null,
    available: true,
    itemsCount: 7,
    grandmotherName: 'أم طارق',
    categories: ['winter', 'international'],
    description: 'أصناف محضّرة بعناية من المونة البلدية المعمّرة للموسم: دبس رمان، زعتر، ومربيات.',
  },
  {
    id: 'al-tabikhat',
    name: 'صندوق الطبيات',
    price: 45,
    currency: '$',
    image: null,
    available: true,
    itemsCount: 6,
    grandmotherName: 'أم علي',
    categories: ['home'],
    description: 'تشكيلة من الأكلات البيتية الجاهزة، محضّرة بحب لتصل طازجة إلى مائدتك.',
  },
  {
    id: 'hadiyya-min-al-bayt',
    name: 'صندوق هدية من البيت',
    price: 60,
    currency: '$',
    image: null,
    available: true,
    itemsCount: 5,
    grandmotherName: 'أم محمد',
    categories: ['summer', 'international'],
    description: 'مجموعة محضّرة بعناية من المربيات والعسل والمعمول، بتغليف أنيق يناسب الإهداء.',
  },
]

export default function ProductsPage() {
  const { data, isLoading, isError, refetch } = useProducts()
  const products = isProductsApiReady ? (data ?? []) : MOCK_PRODUCTS

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [favorites, setFavorites] = useState(() => new Set())
  const [notice, setNotice] = useState('')

  const visibleProducts = useMemo(() => {
    const query = search.trim()
    return products.filter(
      (p) =>
        (!query || p.name.includes(query)) &&
        (category === 'all' || p.categories?.includes(category)),
    )
  }, [products, search, category])

  const handleClearFilters = () => {
    setSearch('')
    setCategory('all')
  }

  // محلي فقط حالياً. TODO (API): أرسل الإضافة/الإزالة للمفضلة للسيرفر
  const handleToggleFavorite = (product) => {
    setFavorites((prev) => {
      const next = new Set(prev)
      if (next.has(product.id)) next.delete(product.id)
      else next.add(product.id)
      return next
    })
  }

  // TODO (API/السلة): اربطها بمنطق السلة عند توفره. لا نعرض رسالة نجاح وهمية.
  const handleAddToCart = (product) => {
    setNotice(`السلة غير مفعّلة بعد (بانتظار الربط): ${product.name}`)
  }

  return (
    <>
      <ProductsHero background={heroBackground} />

      <ProductsToolbar
        search={search}
        onSearchChange={setSearch}
        categories={DEFAULT_CATEGORIES}
        activeCategory={category}
        onCategoryChange={setCategory}
      />

      {notice && (
        <p
          role="status"
          className="container mt-(--space-4) text-center text-[length:var(--font-caption)] text-(--color-accent)"
        >
          {notice}
        </p>
      )}

      <ProductsGrid
        products={visibleProducts}
        favorites={favorites}
        isLoading={isProductsApiReady && isLoading}
        isError={isProductsApiReady && isError}
        onRetry={refetch}
        onClearFilters={handleClearFilters}
        onToggleFavorite={handleToggleFavorite}
        onAddToCart={handleAddToCart}
      />

      <CustomBoxBanner background={bannerBackground} />
    </>
  )
}