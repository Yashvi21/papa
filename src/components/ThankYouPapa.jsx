import { motion } from 'framer-motion'
import { appTitle, site } from '../config/site'

const gratitudes = [
  'For every sacrifice nobody saw.',
  'For every time you put us first.',
  'For believing in me before I believed in myself.',
  'For teaching me strength without saying a word.',
  'For being my safe place in every storm.',
  'For every dream you helped me carry.',
]

const letterLines = [
  `${site.papaLetterName},`,
  '',
  'Words never feel like enough — but I need you to know this.',
  '',
  'Thank you for showing up every single day, even when it was hard.',
  'Thank you for fixing what was broken, protecting what mattered, and loving without conditions.',
  '',
  'Everything good in me has your fingerprints on it.',
  'Every step I take forward carries a piece of your strength behind it.',
  '',
  'If I become even half the person you are, I will consider my life well lived.',
  '',
  'I love you. I am proud to be yours.',
  'Happy Father\'s Day. ❤️',
]

function FloatingHeart({ delay, x, size }) {
  return (
    <motion.span
      className="absolute text-peach/20 pointer-events-none select-none"
      style={{ left: `${x}%`, bottom: '-10%' }}
      initial={{ opacity: 0, y: 0 }}
      animate={{ opacity: [0, 0.6, 0], y: -600 }}
      transition={{
        duration: 8 + delay,
        repeat: Infinity,
        delay,
        ease: 'easeOut',
      }}
    >
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
      </svg>
    </motion.span>
  )
}

export default function ThankYouPapa() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-28 overflow-hidden">
      {[0, 2, 4, 6, 8].map((delay, i) => (
        <FloatingHeart key={i} delay={delay} x={12 + i * 18} size={14 + i * 4} />
      ))}

      <div className="relative z-10 max-w-2xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <p className="section-eyebrow">// final_transmission</p>
          <h1 className="section-title text-4xl sm:text-5xl md:text-6xl mb-4">
            Thank You, {site.papaName}
          </h1>
          <div className="section-divider mb-6" />
          <p className="text-mist font-display italic text-base sm:text-lg font-light">
            Some messages are too important to stay unsent.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="glass rounded-3xl p-7 sm:p-10 mb-10 border border-periwinkle/10"
        >
          <div className="space-y-1 mb-8">
            {letterLines.map((line, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.5 }}
                className={`text-sm sm:text-base leading-relaxed ${
                  line === ''
                    ? 'h-3'
                    : line === `${site.papaLetterName},`
                      ? 'font-display text-xl text-gold mb-2'
                      : line.includes('Happy Father')
                        ? 'text-peach font-display italic text-base sm:text-lg pt-2'
                        : 'text-ink/80 font-light'
                }`}
              >
                {line}
              </motion.p>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
            className="border-t border-ink/8 pt-6 text-right"
          >
            <p className="font-display text-gold text-lg italic">With all my love,</p>
            <p className="font-mono text-mist text-xs mt-1">{site.daughterSignOff} · always</p>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="space-y-3"
        >
          <p className="font-mono text-gold/60 text-xs text-center mb-5 tracking-widest uppercase">
            // gratitude.log
          </p>
          {gratitudes.map((item, i) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-start gap-3 glass rounded-2xl px-5 py-3.5"
            >
              <span className="text-peach text-sm mt-0.5 shrink-0">♥</span>
              <p className="text-ink/75 text-sm sm:text-base font-light">{item}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, type: 'spring' }}
          className="mt-14 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full glass border border-gold/20">
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.8, repeat: Infinity }}
              className="text-peach text-lg"
            >
              ❤️
            </motion.span>
            <span className="font-mono text-xs text-mist">
              {appTitle} · gratitude module · complete
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
