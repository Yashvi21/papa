import { motion } from 'framer-motion'
import { appTitle, site } from '../config/site'

export default function Footer() {
  return (
    <footer className="relative py-20 px-6">
      <div className="max-w-2xl mx-auto text-center relative z-10">
        <div className="section-divider mb-10" />

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="space-y-2 font-mono text-xs text-mist tracking-wide"
        >
          <p className="text-ink/70 text-sm font-sans font-normal not-italic">
            Created with Love ❤️
          </p>
          <p>{site.footerDedication}</p>
          <div className="pt-5 space-y-1">
            <p className="text-gold font-medium">{appTitle} v1.0</p>
            <p className="opacity-70">Running Since Day One</p>
          </div>
        </motion.div>

        <motion.div
          className="mt-8 flex justify-center"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <svg
            viewBox="0 0 24 24"
            className="w-5 h-5 text-peach heartbeat drop-shadow-[0_0_16px_rgba(232,180,174,0.5)]"
            fill="currentColor"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </motion.div>
      </div>
    </footer>
  )
}
