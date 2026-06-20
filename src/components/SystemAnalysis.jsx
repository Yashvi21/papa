import { motion } from 'framer-motion'

const stats = [
  { label: 'Strength', value: 100, display: '100%' },
  { label: 'Patience', value: 100, display: '100%' },
  { label: 'Sacrifice', value: 100, display: '∞', infinite: true },
  { label: 'Support', value: 100, display: 'Unlimited', infinite: true },
  { label: 'Dad Jokes', value: 100, display: 'Legendary', infinite: true },
  { label: 'Love', value: 100, display: 'Endless', infinite: true },
]

function StatBar({ stat, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="group glass glass-hover rounded-2xl p-4 sm:p-5 transition-all duration-300 cursor-default"
    >
      <div className="flex justify-between items-center mb-3">
        <span className="font-mono text-sm sm:text-base text-ink/75 group-hover:text-gold transition-colors">
          {stat.label}
        </span>
        <motion.span
          className="font-mono text-sm text-gold font-medium"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 + 0.5 }}
        >
          {stat.display}
        </motion.span>
      </div>
      <div className="h-1.5 bg-ink/8 rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${
            stat.infinite
              ? 'bg-gradient-to-r from-champagne via-lavender/60 to-champagne'
              : 'bg-champagne'
          }`}
          initial={{ width: 0 }}
          whileInView={{ width: stat.infinite ? '100%' : `${stat.value}%` }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 + 0.3, duration: 1.2, ease: 'easeOut' }}
        />
      </div>
      <div className="mt-2 font-mono text-xs text-ink/25 hidden sm:block">
        {stat.label.padEnd(20, '.')}{' '}
        <span className="text-gold/60">{stat.display}</span>
      </div>
    </motion.div>
  )
}

export default function SystemAnalysis() {
  return (
    <section id="system-analysis" className="relative py-24 sm:py-32 px-6">
      <div className="max-w-3xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="section-eyebrow">// diagnostics</p>
          <h2 className="section-title">System Analysis</h2>
          <div className="section-divider" />
        </motion.div>

        <div className="space-y-4">
          {stats.map((stat, i) => (
            <StatBar key={stat.label} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
