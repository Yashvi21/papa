import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { site } from '../config/site'

function AnimatedCounter({ target, suffix = '' }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isInView) return

    const duration = 2000
    const start = performance.now()

    const animate = (now) => {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * target))

      if (progress < 1) requestAnimationFrame(animate)
    }

    requestAnimationFrame(animate)
  }, [isInView, target])

  return (
    <span ref={ref} className="text-gold font-mono text-2xl sm:text-3xl font-bold">
      {count}{suffix}
    </span>
  )
}

const counters = [
  { label: 'Years of Love', type: 'counter', value: site.yearsOfLove, suffix: '+' },
  { label: 'Dreams Supported', type: 'text', value: 'Infinite' },
  { label: 'Problems Solved', type: 'text', value: 'Countless' },
  { label: 'Life Lessons Given', type: 'text', value: 'Unlimited' },
]

export default function LegacyCounter() {
  return (
    <section className="relative py-24 sm:py-32 px-6">
      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="section-eyebrow">// legacy_stats</p>
          <h2 className="section-title">Legacy Counter</h2>
          <div className="section-divider" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {counters.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="glass glass-hover rounded-2xl p-6 sm:p-8 transition-all duration-300"
            >
              <p className="font-mono text-sm text-mist mb-3">
                {item.label}
                <span className="hidden sm:inline">
                  {'.'.repeat(Math.max(0, 20 - item.label.length))}
                </span>
              </p>
              {item.type === 'counter' ? (
                <AnimatedCounter target={item.value} suffix={item.suffix} />
              ) : (
                <motion.p
                  className="text-gold font-mono text-2xl sm:text-3xl font-bold"
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 + 0.3, type: 'spring' }}
                >
                  {item.value}
                </motion.p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
