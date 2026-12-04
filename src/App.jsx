import InternationalOrdersPage from './pages/international-orders/InternationalOrdersPage'
import { Route, Routes } from 'react-router-dom'
import MainLayout from './components/MainLayout'
import CheckoutPage from './pages/checkout/CheckoutPage'
import WalletPage from './pages/wallet/WalletPage'
import CartPage from './pages/cart/CartPage'
import HomePage from './pages/home/HomePage'
import GrandmothersPages from './pages/grandmothers/GrandmothersPages'
import LoginPage from './pages/auth/LoginPage'
import RegisterPage from './pages/auth/RegisterPage'
import GrandmotherDetailsPage from './pages/grandmothers/GrandmotherDetailsPage'
import ProductsPage from './pages/products/ProductsPage'
import ProductDetailsPage from './pages/products/ProductDetailsPage'
import CustomBoxPage from './pages/boxes/CustomBoxPage'
import SubscriptionsPage from './pages/subscriptions/SubscriptionsPage'
import OccasionsGiftsPage from './pages/occasions-gifts/OccasionsGiftsPage'
import CateringPage from './pages/occasions-gifts/CateringPage'
import GiftsPage from './pages/occasions-gifts/GiftsPage'

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="checkout" element={<CheckoutPage />} />
        <Route path="international-orders" element={<InternationalOrdersPage />} />
        <Route path="checkout/wallet" element={<WalletPage />} />
        <Route path="wallet" element={<WalletPage />} />
        <Route path="cart" element={<CartPage />} />
        <Route index element={<HomePage />} />
        <Route path="grandmothers" element={<GrandmothersPages />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
        <Route path="grandmothers/:id" element={<GrandmotherDetailsPage />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="products/:id" element={<ProductDetailsPage />} />
        <Route path="products" element={<ProductsPage />} />
         <Route path="products/:id" element={<ProductDetailsPage />} />
         <Route path="custom-box" element={<CustomBoxPage />} />
         <Route path="subscriptions" element={<SubscriptionsPage />} />
         <Route path="occasions" element={<OccasionsGiftsPage />} />
         <Route path="occasions/catering" element={<CateringPage />} />
         <Route path="occasions/gifts" element={<GiftsPage />} />
         
      </Route>
    </Routes>
  )
}

export default App