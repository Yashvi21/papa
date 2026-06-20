import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { appTitle } from '../config/site'

const memories = ['👶', '🎒', '🚲', '🎓', '🚀', '❤️']

function DigitalHeart() {
  return (
    <div className="relative w-48 h-48 sm:w-56 sm:h-56 mx-auto">
      {memories.map((emoji, i) => {
        const angle = (i / memories.length) * 360 - 90
        const rad = (angle * Math.PI) / 180
        const radius = 110
        const x = Math.cos(rad) * radius
        const y = Math.sin(rad) * radius

        return (
          <motion.div
            key={i}
            className="absolute left-1/2 top-1/2"
            style={{ x: x - 16, y: y - 16 }}
            animate={{ y: [y - 16, y - 22, y - 16] }}
            transition={{
              duration: 3.5 + i * 0.4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <svg
              className="absolute"
              style={{
                left: '50%',
                top: '50%',
                width: Math.abs(x) + 20,
                height: Math.abs(y) + 20,
                transform: `translate(${x > 0 ? -Math.abs(x) : 0}px, ${y > 0 ? -Math.abs(y) : 0}px)`,
                overflow: 'visible',
              }}
            >
              <line
                x1={x > 0 ? Math.abs(x) : 0}
                y1={y > 0 ? Math.abs(y) : 0}
                x2={x > 0 ? 0 : Math.abs(x)}
                y2={y > 0 ? 0 : Math.abs(y)}
                stroke="rgba(201,168,130,0.22)"
                strokeWidth="1"
                strokeDasharray="3 5"
              />
            </svg>
            <div className="relative z-10 w-9 h-9 flex items-center justify-center text-base glass rounded-full shadow-sm">
              {emoji}
            </div>
          </motion.div>
        )
      })}

      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        animate={{ scale: [1, 1.04, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="absolute w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-peach/20 blur-3xl pulse-glow" />
        <svg
          viewBox="0 0 100 100"
          className="w-24 h-24 sm:w-28 sm:h-28 relative z-10 drop-shadow-[0_8px_32px_rgba(232,180,174,0.4)]"
        >
          <defs>
            <linearGradient id="heartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#e2c9a8" />
              <stop offset="45%" stopColor="#e8b4ae" />
              <stop offset="100%" stopColor="#a89fd4" />
            </linearGradient>
          </defs>
          <path
            d="M50 85 C20 60 5 45 5 28 C5 15 15 5 28 5 C38 5 46 12 50 20 C54 12 62 5 72 5 C85 5 95 15 95 28 C95 45 80 60 50 85Z"
            fill="url(#heartGrad)"
            opacity="0.92"
          />
        </svg>
      </motion.div>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="relative z-10 max-w-3xl mx-auto"
      >
        <motion.p
          className="section-eyebrow mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          // system online
        </motion.p>

        <motion.h1
          className="text-5xl sm:text-7xl md:text-[5.5rem] font-display font-medium tracking-tight gradient-text text-glow mb-5 leading-none"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.4 }}
        >
          {appTitle}
        </motion.h1>

        <motion.p
          className="text-lg sm:text-xl text-mist font-light mb-12 italic font-display"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          The strongest system I&apos;ve ever known.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="mb-12"
        >
          <DigitalHeart />
        </motion.div>

        <motion.blockquote
          className="text-mist text-sm sm:text-base leading-relaxed max-w-lg mx-auto mb-12 space-y-2 font-light"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
        >
          <p>They say superheroes wear capes.</p>
          <p>
            Mine carried responsibilities, protected dreams, solved problems,
            and never asked for recognition.
          </p>
        </motion.blockquote>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3 }}
        >
          <Link to="/system" className="btn-primary glow-gold">
            Access Legacy
          </Link>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-40"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="w-5 h-8 rounded-full border border-ink/10 flex items-start justify-center p-1.5">
          <div className="w-0.5 h-1.5 bg-gold/60 rounded-full" />
        </div>
      </motion.div>
    </section>
  )
}
