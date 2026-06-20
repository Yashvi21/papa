import { motion } from 'framer-motion'

const statusItems = [
  'Successful Daughter',
  'Confidence Installed',
  'Values Installed',
  'Dreams Enabled',
]

function Stars() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 50 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-0.5 h-0.5 sm:w-1 sm:h-1 bg-periwinkle/30 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            opacity: [0.15, 0.6, 0.15],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 2 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  )
}

export default function FinalSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-24">
      <Stars />

      <div className="relative z-10 max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="section-eyebrow">// mission_report</p>
          <h2 className="section-title text-glow mb-12">Mission Status</h2>

          <div className="glass rounded-2xl p-6 sm:p-10 mb-12 text-left max-w-md mx-auto">
            {statusItems.map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="flex items-center justify-between py-3 border-b border-ink/8 last:border-0 font-mono text-sm sm:text-base"
              >
                <span className="text-ink/70">{item}</span>
                <span className="text-emerald-600">✅</span>
              </motion.div>
            ))}
          </div>

          <motion.blockquote
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
            className="text-mist text-base sm:text-lg italic leading-relaxed max-w-lg mx-auto font-display font-light"
          >
            Behind every confident daughter is a father who believed in her first.
          </motion.blockquote>
        </motion.div>
      </div>
    </section>
  )
}
