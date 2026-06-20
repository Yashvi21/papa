import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import ParticleBackground from './ParticleBackground'
import Nav from './Nav'
import Footer from './Footer'

export default function Layout() {
  const [particleDensity, setParticleDensity] = useState(45)
  const location = useLocation()

  useEffect(() => {
    const update = () => setParticleDensity(window.innerWidth < 768 ? 28 : 45)
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <div className="relative min-h-screen mesh-bg">
      <ParticleBackground density={particleDensity} />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(168,159,212,0.08)_0%,transparent_50%)] pointer-events-none" />

      <Nav />

      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="relative z-10"
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>

      <Footer />
    </div>
  )
}
