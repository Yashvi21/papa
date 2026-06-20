import { motion } from 'framer-motion'

const badges = [
  { icon: '🏆', title: 'Best Protector', desc: 'Shield activated 24/7' },
  { icon: '🏆', title: 'Best Problem Solver', desc: 'Zero bugs in parenting' },
  { icon: '🏆', title: 'Lifetime Supporter', desc: 'Always in your corner' },
  { icon: '🏆', title: 'Dream Builder', desc: 'Architect of ambitions' },
  { icon: '🏆', title: "World's Best Papa", desc: 'Legendary tier unlocked' },
]

export default function Achievements() {
  return (
    <section className="relative py-24 sm:py-32 px-6">
      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="section-eyebrow">// achievements.log</p>
          <h2 className="section-title">Achievements</h2>
          <div className="section-divider" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {badges.map((badge, i) => (
            <motion.div
              key={badge.title}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{
                scale: 1.05,
                boxShadow: '0 12px 40px rgba(168, 159, 212, 0.18)',
              }}
              className="group glass rounded-2xl p-6 sm:p-8 text-center cursor-default border border-gold/10 hover:border-gold/40 transition-all duration-300"
            >
              <motion.div
                className="text-4xl mb-4 inline-block"
                whileHover={{ rotate: [0, -10, 10, 0], scale: 1.2 }}
                transition={{ duration: 0.4 }}
              >
                {badge.icon}
              </motion.div>
              <h3 className="text-base sm:text-lg font-display font-medium text-ink group-hover:text-gold transition-colors mb-2">
                {badge.title}
              </h3>
              <p className="font-mono text-xs text-mist">{badge.desc}</p>
              <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/10 text-gold text-xs font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
                UNLOCKED
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
