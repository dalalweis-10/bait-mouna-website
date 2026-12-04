import { useMemo, useState } from 'react'
import useProducts from '../../hooks/useProducts'
import { isProductsApiReady } from '../../api/productsApi'
import ProductsHero from './components/ProductsHero/ProductsHero'
import ProductsToolbar from './components/ProductsToolbar/ProductsToolbar'
import ProductsGrid from './components/ProductsGrid/ProductsGrid'
import CustomBoxBanner from './components/CustomBoxBanner/CustomBoxBanner'


import heroBackground from '../../assets/HeroBox.png'
import bannerBackground from '../../assets/Box.png'

const DEFAULT_CATEGORIES = [
  { id: 'all', label: 'الكل' },
  { id: 'winter', label: 'أكلات الشتاء' },
  { id: 'summer', label: 'أكلات الصيف' },
]


const EMPTY_PRODUCTS = []

export default function ProductsPage() {
  const { data, isLoading, isError, refetch } = useProducts()
  const products = data ?? EMPTY_PRODUCTS

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [favorites, setFavorites] = useState(() => new Set())
  const [notice, setNotice] = useState('')

  const visibleProducts = useMemo(() => {
    const query = search.trim()
    return products.filter(
      (p) =>
        (!query || p.name.includes(query) || p.description?.includes(query)) &&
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
        onClearFilters={search.trim() || category !== 'all' ? handleClearFilters : undefined}
        onToggleFavorite={handleToggleFavorite}
        onAddToCart={handleAddToCart}
      />

      <CustomBoxBanner background={bannerBackground} />
    </>
  )
}