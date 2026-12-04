
import { Outlet, useMatch } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

function MainLayout() {
  const isLoginPage = useMatch('/login')
  const isRegisterPage = useMatch('/register')

  return (
    <>
      {!isLoginPage && !isRegisterPage && <Header />}
      <Outlet />
      <Footer />
    </>
  )
}

export default MainLayout
