import IntroSplash from './IntroSplash/IntroSplash'
import { Outlet, useMatch } from 'react-router-dom'
import BackButton from './common/BackButton'
import Footer from './Footer'
import Header from './Header'

function MainLayout() {
  const isLoginPage = useMatch('/login')
  const isRegisterPage = useMatch('/register')

  return (
    <>
      <IntroSplash />
      {!isLoginPage && !isRegisterPage && <Header />}
      {!isLoginPage && !isRegisterPage && <BackButton />}
      <Outlet />
      <Footer />
    </>
  )
}

export default MainLayout