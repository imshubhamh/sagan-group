import { Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import { ScrollToTop, BackToTopButton } from './utils/ScrollToTop'

import HomePage          from './pages/HomePage'
import AboutPage         from './pages/AboutPage'
import BusinessesPage    from './pages/BusinessesPage'
import BusinessDetailPage from './pages/BusinessDetailPage'
import ProductsPage      from './pages/ProductsPage'
import ProductDetailPage from './pages/ProductDetailPage'
import { ContactPage, NotFoundPage } from './pages/OtherPages'

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/"                         element={<HomePage />} />
          <Route path="/about"                    element={<AboutPage />} />
          <Route path="/businesses"               element={<BusinessesPage />} />
          <Route path="/businesses/:id"           element={<BusinessDetailPage />} />
          <Route path="/products"                 element={<ProductsPage />} />
          <Route path="/products/:divisionId"     element={<ProductDetailPage />} />
          <Route path="/contact"                  element={<ContactPage />} />
          <Route path="*"                         element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <BackToTopButton />
    </>
  )
}
