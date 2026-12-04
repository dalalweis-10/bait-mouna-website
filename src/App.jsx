import ProfilePage from './pages/profile/ProfilePage'
import { Route, Routes } from 'react-router-dom'
import MainLayout from './components/MainLayout'
import HomePage from './pages/home/HomePage'
import GrandmothersPages from './pages/grandmothers/GrandmothersPages'
import LoginPage from './pages/auth/LoginPage'
import RegisterPage from './pages/auth/RegisterPage'
import GrandmotherDetailsPage from './pages/grandmothers/GrandmotherDetailsPage'
import ProductsPage from './pages/products/ProductsPage'
import ProductDetailsPage from './pages/products/ProductDetailsPage'
import CustomBoxPage from './pages/boxes/CustomBoxPage'
import SubscriptionRoutes from './pages/subscriptions/SubscriptionRoutes'

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="profile" element={<ProfilePage />} />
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
         <Route path="subscriptions/*" element={<SubscriptionRoutes />} />
      </Route>
    </Routes>
  )
}

export default App