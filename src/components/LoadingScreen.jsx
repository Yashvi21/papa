import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { appTitle } from '../config/site'

const bootLines = [
  { label: 'Loading Memories...', progress: 100, delay: 0.6 },
  { label: 'Loading Sacrifices...', progress: 100, delay: 1.2 },
  { label: 'Loading Life Lessons...', progress: 100, delay: 1.8 },
  { label: 'Loading Unconditional Love...', progress: '∞', delay: 2.4 },
]

function ProgressBar({ label, progress, delay, active }) {
  const [filled, setFilled] = useState(false)

  useEffect(() => {
    if (!active) return
    const timer = setTimeout(() => setFilled(true), delay * 1000)
    return () => clearTimeout(timer)
  }, [active, delay])

  const bar =
    progress === '∞'
      ? '∞'
      : filled
        ? '██████████'
        : '░░░░░░░░░░'

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={active ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: delay - 0.3, duration: 0.4 }}
      className="font-mono text-sm sm:text-base text-sage/90"
    >
      <span className="text-ink/50">{label}</span>{' '}
      <span className="text-gold">{bar}</span>{' '}
      {progress !== '∞' && (
        <span className="text-gold">{filled ? `${progress}%` : '0%'}</span>
      )}
    </motion.div>
  )
}

export default function LoadingScreen({ onComplete }) {
  const [phase, setPhase] = useState('init')
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase('loading'), 800),
      setTimeout(() => setPhase('ready'), 3800),
      setTimeout(() => setPhase('welcome'), 4600),
      setTimeout(() => {
        setVisible(false)
        setTimeout(onComplete, 800)
      }, 5800),
    ]
    return () => timers.forEach(clearTimeout)
  }, [onComplete])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 flex items-center justify-center mesh-bg"
        >
          <div className="w-full max-w-lg px-6 sm:px-8">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="section-eyebrow mb-8"
            >
              Initializing {appTitle}...
            </motion.p>

            <div className="space-y-3 mb-8 glass rounded-2xl p-6">
              {bootLines.map((line) => (
                <ProgressBar
                  key={line.label}
                  {...line}
                  active={phase !== 'init'}
                />
              ))}
            </div>

            <AnimatePresence>
              {(phase === 'ready' || phase === 'welcome') && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-mono space-y-2 pl-1"
                >
                  <p className="text-sage text-sm sm:text-base">
                    System Ready.
                  </p>
                  {phase === 'welcome' && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      className="font-display text-ink text-xl sm:text-2xl font-light italic"
                    >
                      Welcome.
                    </motion.p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            <motion.div
              className="mt-8 h-0.5 bg-lilac/80 rounded-full overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-gold via-peach to-periwinkle"
                initial={{ width: '0%' }}
                animate={{ width: phase === 'init' ? '10%' : '100%' }}
                transition={{ duration: 4.5, ease: 'easeInOut' }}
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
