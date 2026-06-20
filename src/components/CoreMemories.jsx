import { motion } from 'framer-motion'

const timeline = [
  {
    icon: '👶',
    title: 'First Steps',
    quote: 'You held my hand before I could walk.',
  },
  {
    icon: '🎒',
    title: 'School Days',
    quote: 'Every morning started because of you.',
  },
  {
    icon: '🚲',
    title: 'Learning Life',
    quote: 'You taught me more than any textbook ever could.',
  },
  {
    icon: '🎓',
    title: 'Growing Up',
    quote: 'Every achievement carried your support behind it.',
  },
  {
    icon: '🚀',
    title: 'Future',
    quote: 'Every dream I chase is powered by the confidence you gave me.',
  },
]

export default function CoreMemories() {
  return (
    <section className="relative py-24 sm:py-32 px-6">
      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="section-eyebrow">// memory_bank</p>
          <h2 className="section-title">Saved Memories</h2>
          <div className="section-divider" />
        </motion.div>

        <div className="relative">
          <div className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold/30 to-transparent sm:-translate-x-px" />

          {timeline.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className={`relative flex items-center mb-12 last:mb-0 ${
                i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'
              }`}
            >
              <div className="hidden sm:block sm:w-1/2" />

              <div className="absolute left-6 sm:left-1/2 w-3 h-3 rounded-full bg-gold glow-gold sm:-translate-x-1.5 z-10" />

              <div
                className={`ml-14 sm:ml-0 sm:w-1/2 ${
                  i % 2 === 0 ? 'sm:pr-12 sm:text-right' : 'sm:pl-12 sm:text-left'
                }`}
              >
                <motion.div
                  whileHover={{ scale: 1.02, y: -4 }}
                  className="glass glass-hover rounded-2xl p-6 sm:p-8 transition-all duration-300"
                >
                  <div
                    className={`flex items-center gap-3 mb-4 ${
                      i % 2 === 0 ? 'sm:justify-end' : 'sm:justify-start'
                    }`}
                  >
                    <span className="text-2xl">{item.icon}</span>
                    <h3 className="text-lg sm:text-xl font-display font-medium text-ink">
                      {item.title}
                    </h3>
                  </div>
                  <blockquote className="text-mist text-sm sm:text-base italic leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                  <p className="font-mono text-xs text-gold/50 mt-4">
                    memory_{String(i + 1).padStart(3, '0')}.dat
                  </p>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
