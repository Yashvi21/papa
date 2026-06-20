import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { site } from '../config/site'

const CONNECT_DELAY = 2400

export default function CallPapa() {
  const [open, setOpen] = useState(false)
  const [phase, setPhase] = useState('idle')
  const [photoLoaded, setPhotoLoaded] = useState(false)
  const [photoError, setPhotoError] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    const img = new Image()
    img.onload = () => setPhotoLoaded(true)
    img.onerror = () => setPhotoError(true)
    img.src = site.photos.profile
  }, [])

  useEffect(() => {
    if (phase !== 'connecting') return

    timerRef.current = setTimeout(() => setPhase('connected'), CONNECT_DELAY)
    return () => clearTimeout(timerRef.current)
  }, [phase])

  const handleCall = () => {
    setOpen(true)
    setPhase('connecting')
  }

  const handleClose = () => {
    clearTimeout(timerRef.current)
    setOpen(false)
    setTimeout(() => setPhase('idle'), 300)
  }

  const showPhoto = photoLoaded && !photoError

  return (
    <section className="relative py-24 sm:py-32 px-6">
      <div className="max-w-2xl mx-auto relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="section-eyebrow">// emergency_contact</p>
          <h2 className="section-title">Need Him?</h2>
          <p className="text-mist text-sm sm:text-base max-w-md mx-auto">
            Some systems never go offline. Try reaching out — he&apos;s always
            just one call away.
          </p>
        </motion.div>

        <motion.button
          onClick={handleCall}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          className="btn-primary glow-gold cursor-pointer"
        >
          <span className="relative z-10 flex items-center gap-2.5">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
              />
            </svg>
            Call Papa.exe
          </span>
        </motion.button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-xl"
            onClick={handleClose}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 30 }}
              transition={{ type: 'spring', damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative glass rounded-3xl p-8 sm:p-12 max-w-sm w-full border border-gold/20 text-center"
            >
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 text-mist hover:text-ink transition-colors cursor-pointer p-1"
                aria-label="End call"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <AnimatePresence mode="wait">
                {phase === 'connecting' && (
                  <motion.div
                    key="connecting"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-4"
                  >
                    <div className="relative w-28 h-28 mx-auto mb-8">
                      {[0, 1, 2].map((i) => (
                        <motion.div
                          key={i}
                          className="absolute inset-0 rounded-full border border-gold/30"
                          animate={{ scale: [1, 1.8], opacity: [0.6, 0] }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: i * 0.6,
                            ease: 'easeOut',
                          }}
                        />
                      ))}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-20 h-20 rounded-full bg-gold/10 flex items-center justify-center">
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
                            className="w-8 h-8 border-2 border-gold/30 border-t-gold rounded-full"
                          />
                        </div>
                      </div>
                    </div>

                    <p className="font-mono text-gold text-sm sm:text-base mb-2">
                      Connecting to {site.papaName}.exe...
                    </p>
                    <div className="flex justify-center gap-1.5">
                      {[0, 1, 2].map((i) => (
                        <motion.span
                          key={i}
                          className="w-1.5 h-1.5 rounded-full bg-gold/60"
                          animate={{ opacity: [0.3, 1, 0.3] }}
                          transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
                        />
                      ))}
                    </div>
                  </motion.div>
                )}

                {phase === 'connected' && (
                  <motion.div
                    key="connected"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className="py-2"
                  >
                    <div className="relative w-32 h-32 mx-auto mb-6">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', damping: 15, delay: 0.1 }}
                        className="absolute inset-0 rounded-full bg-gold/20 blur-xl"
                      />
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', damping: 15, delay: 0.15 }}
                        className="relative w-full h-full rounded-full overflow-hidden border-2 border-gold/50 glow-gold"
                      >
                        {showPhoto ? (
                          <img
                            src={site.photos.profile}
                            alt={site.papaName}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-plum via-lavender/30 to-twilight flex items-center justify-center">
                            <span className="text-5xl">👨</span>
                          </div>
                        )}
                      </motion.div>
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.4, type: 'spring' }}
                        className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-surface"
                      />
                    </div>

                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="font-mono text-emerald-600 text-xs mb-2"
                    >
                      ● Connected — {site.papaName}.exe
                    </motion.p>

                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                      className="font-display text-ink text-lg sm:text-xl font-light leading-relaxed"
                    >
                      Already here.
                      <br />
                      <span className="text-gold">Always was.</span>
                    </motion.p>

                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.8 }}
                      className="font-mono text-mist/60 text-xs mt-6"
                    >
                      uptime: ∞ &nbsp;|&nbsp; latency: 0ms &nbsp;|&nbsp; status: forever
                    </motion.p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
