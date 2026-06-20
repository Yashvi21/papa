import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import LoadingScreen from '../components/LoadingScreen'
import Hero from '../components/Hero'
import PageNav from '../components/PageNav'

const BOOT_KEY = 'papa-boot-complete'

export default function HomePage() {
  const [loaded, setLoaded] = useState(() => sessionStorage.getItem(BOOT_KEY) === 'true')

  const handleLoadComplete = useCallback(() => {
    sessionStorage.setItem(BOOT_KEY, 'true')
    setLoaded(true)
  }, [])

  return (
    <>
      {!loaded && <LoadingScreen onComplete={handleLoadComplete} />}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: loaded ? 1 : 0 }}
        transition={{ duration: 1 }}
      >
        <Hero />
        <PageNav />
      </motion.div>
    </>
  )
}
