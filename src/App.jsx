import { useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import FullscreenNav from './components/FullscreenNav'
import Home from './pages/Home'
import Menu from './pages/Menu'
import About from './pages/About'
import Contact from './pages/Contact'
import Portfolio from './pages/Portfolio'
import PortfolioSingle from './pages/PortfolioSingle'
import Blogs from './pages/Blogs'
import BlogSingle from './pages/BlogSingle'
import ComingSoon from './pages/ComingSoon'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function Layout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <>
      <Header onOpenMenu={() => setMenuOpen(true)} />
      <FullscreenNav open={menuOpen} onClose={() => setMenuOpen(false)} />
      <main>{children}</main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route path="/menu" element={<Layout><Menu /></Layout>} />
        <Route path="/about" element={<Layout><About /></Layout>} />
        <Route path="/contact" element={<Layout><Contact /></Layout>} />
        <Route path="/portfolio" element={<Layout><Portfolio /></Layout>} />
        <Route path="/portfolio/cod-fillet" element={<Layout><PortfolioSingle /></Layout>} />
        <Route path="/blogs" element={<Layout><Blogs /></Layout>} />
        <Route path="/blogs/goat-meat" element={<Layout><BlogSingle /></Layout>} />
        <Route path="/coming-soon" element={<ComingSoon />} />
        <Route path="*" element={<Layout><Home /></Layout>} />
      </Routes>
    </>
  )
}
