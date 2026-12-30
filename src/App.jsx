import { BrowserRouter, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useLayoutEffect, useEffect } from 'react'

function ScrollToTop() {
  const { pathname } = useLocation()
  useLayoutEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [pathname])
  return null
}

function LegacyWordPressRedirect() {
  const location = useLocation()
  const navigate = useNavigate()
  useEffect(() => {
    const params = new URLSearchParams(location.search)
    if (params.has('page_id') || params.has('product_cat') || params.has('product') || params.has('p')) {
      navigate('/produits', { replace: true })
    }
  }, [location.search])
  return null
}
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import Categories from './components/Categories'
import WhyUs from './components/WhyUs'
import QuoteSection from './components/QuoteSection'
import Footer from './components/Footer'
import CategoryPage from './components/CategoryPage'
import ProductDetail from './components/ProductDetail'
import ProduitsPage from './components/ProduitsPage'
import AProposPage from './components/AProposPage'
import ContactPage from './components/ContactPage'
import DevisPage from './components/DevisPage'
import ConfidentialitePage from './components/ConfidentialitePage'
import NotFoundPage from './components/NotFoundPage'
import WhatsAppButton from './components/WhatsAppButton'
import VideoSection from './components/VideoSection'
import SEO from './components/SEO'
import { MobileSearchStrip } from './components/SearchBar'

function HomePage() {
  return (
    <>
      <SEO
        description="IMMI Négoce, importateur de matériel électrique au Maroc : coffrets ABS, goulottes et plinthes. Vente en gros à Témara, devis gratuit. استيراد وبيع اللوازم الكهربائية بالجملة"
        url="https://immi-negoce.ma"
      />
      <Navbar />
      <Hero />
      <Features />
      <Categories />
      <VideoSection />
      <WhyUs />
      <QuoteSection />
      <Footer />
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <LegacyWordPressRedirect />
      <WhatsAppButton />
      <MobileSearchStrip />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/produits" element={<ProduitsPage />} />
        <Route path="/a-propos" element={<AProposPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/devis" element={<DevisPage />} />
        <Route path="/politique-de-confidentialite" element={<ConfidentialitePage />} />
        <Route path="/produits/plinth" element={<Navigate to="/produits/plinthe" replace />} />
        <Route path="/produits/plinthe/plinthe-au-sol-50x13" element={<Navigate to="/produits/plinthe-au-sol/plinthe-au-sol-50x13" replace />} />
        <Route path="/produits/plinthe/plinthe-au-sol-70x20" element={<Navigate to="/produits/plinthe-au-sol/plinthe-au-sol-70x20" replace />} />
        <Route path="/produits/:category" element={<CategoryPage />} />
        <Route path="/produits/:category/:productId" element={<ProductDetail />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
