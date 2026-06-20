import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { routes } from '../routes'
import { site } from '../config/site'

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-6 py-4">
      <nav className="max-w-6xl mx-auto glass rounded-full px-5 sm:px-6 py-2.5 flex items-center justify-between">
        <Link
          to="/"
          className="font-display text-base sm:text-lg font-medium text-ink hover:text-gold transition-colors tracking-tight"
          onClick={() => setOpen(false)}
        >
          {site.papaName}<span className="text-gold">.</span>exe
        </Link>

        <div className="hidden lg:flex items-center gap-0.5">
          {routes.slice(1).map((route) => (
            <NavLink
              key={route.path}
              to={route.path}
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-full font-mono text-[11px] tracking-wide transition-all duration-300 ${
                  isActive
                    ? 'text-ink bg-blush/80 shadow-sm'
                    : 'text-mist hover:text-ink hover:bg-lilac/50'
                }`
              }
            >
              {route.shortLabel}
            </NavLink>
          ))}
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-mist hover:text-ink p-1.5 rounded-full hover:bg-lilac/40 transition-colors cursor-pointer"
          aria-label="Toggle menu"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden max-w-6xl mx-auto mt-2 glass rounded-3xl p-3"
          >
            <div className="grid grid-cols-2 gap-1.5">
              {routes.map((route) => (
                <NavLink
                  key={route.path}
                  to={route.path}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `px-3 py-2.5 rounded-2xl font-mono text-[11px] text-center transition-all ${
                      isActive
                        ? 'text-ink bg-blush/90 font-medium'
                        : 'text-mist hover:text-ink hover:bg-lilac/40'
                    }`
                  }
                >
                  {route.label}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
