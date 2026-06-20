import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { getAdjacentRoutes } from '../routes'

export default function PageNav() {
  const { pathname } = useLocation()
  const { prev, next } = getAdjacentRoutes(pathname)

  if (!prev && !next) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="max-w-4xl mx-auto px-6 py-12 flex items-center justify-between gap-4"
    >
      {prev ? (
        <Link
          to={prev.path}
          className="group flex items-center gap-2 font-mono text-xs sm:text-sm text-mist hover:text-gold transition-colors"
        >
          <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          {prev.label}
        </Link>
      ) : (
        <div />
      )}

      {next ? (
        <Link
          to={next.path}
          className="group flex items-center gap-2 font-mono text-xs sm:text-sm text-mist hover:text-gold transition-colors ml-auto"
        >
          {next.label}
          <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      ) : (
        <div />
      )}
    </motion.div>
  )
}
