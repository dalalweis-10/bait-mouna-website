import ItemDetailsPage from './pages/products/ItemDetailsPage'
import { Route, Routes } from 'react-router-dom'
import MainLayout from './components/MainLayout'
import LoginPage from './pages/auth/LoginPage'
import RegisterPage from './pages/auth/RegisterPage'
import CustomBoxPage from './pages/boxes/CustomBoxPage'
import CartPage from './pages/cart/CartPage'
import CheckoutPage from './pages/checkout/CheckoutPage'
import GrandmotherDetailsPage from './pages/grandmothers/GrandmotherDetailsPage'
import GrandmothersPages from './pages/grandmothers/GrandmothersPages'
import HomePage from './pages/home/HomePage'
import InternationalOrdersPage from './pages/international-orders/InternationalOrdersPage'
import CateringPage from './pages/occasions-gifts/CateringPage'
import GiftsPage from './pages/occasions-gifts/GiftsPage'
import OccasionsGiftsPage from './pages/occasions-gifts/OccasionsGiftsPage'
import ProductDetailsPage from './pages/products/ProductDetailsPage'
import ProductsPage from './pages/products/ProductsPage'
import ProfilePage from './pages/profile/ProfilePage'
import SubscriptionRoutes from './pages/subscriptions/SubscriptionRoutes'
import WalletPage from './pages/wallet/WalletPage'

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="grandmothers" element={<GrandmothersPages />} />
        <Route path="grandmothers/:id" element={<GrandmotherDetailsPage />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="products/:id" element={<ProductDetailsPage />} />
        <Route path="items/:id" element={<ItemDetailsPage />} />
        <Route path="custom-box" element={<CustomBoxPage />} />
        <Route path="subscriptions/*" element={<SubscriptionRoutes />} />
        <Route path="occasions" element={<OccasionsGiftsPage />} />
        <Route path="occasions/catering" element={<CateringPage />} />
        <Route path="occasions/gifts" element={<GiftsPage />} />
        <Route path="international-orders" element={<InternationalOrdersPage />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="checkout" element={<CheckoutPage />} />
        <Route path="checkout/wallet" element={<WalletPage />} />
        <Route path="wallet" element={<WalletPage />} />
      </Route>
    </Routes>
  )
}

export default App