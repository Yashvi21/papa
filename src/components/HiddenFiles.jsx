import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Typewriter from './Typewriter'
import { site } from '../config/site'

const secretMessage = `Dear ${site.papaLetterName},

There are many things I don't say often.

Thank you for every sacrifice nobody noticed.

Thank you for every sleepless night.

Thank you for believing in me before anyone else did.

Every achievement of mine carries a piece of your effort.

If I become even half the person you are, I'll consider my life successful.

I love you and I'm grateful for everything you've done for me.

Happy Father's Day ❤️`

export default function HiddenFiles() {
  const [open, setOpen] = useState(false)
  const [typing, setTyping] = useState(false)

  const handleOpen = () => {
    setOpen(true)
    setTyping(true)
  }

  const handleClose = () => {
    setOpen(false)
    setTyping(false)
  }

  return (
    <section className="relative py-24 sm:py-32 px-6">
      <div className="max-w-2xl mx-auto relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="section-eyebrow">// hidden_files</p>
          <h2 className="section-title">Encrypted Data</h2>
          <p className="text-mist text-sm sm:text-base max-w-md mx-auto">
            A classified message has been detected in the system. Decryption
            requires authorization.
          </p>
        </motion.div>

        <motion.button
          onClick={handleOpen}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          className="btn-secondary"
        >
          <span className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            Decrypt Message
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
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="glass rounded-2xl p-6 sm:p-10 max-w-lg w-full max-h-[80vh] overflow-y-auto border border-gold/20 glow-gold"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2 font-mono text-xs text-gold/60">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  secret_message.txt — decrypted
                </div>
                <button
                  onClick={handleClose}
                  className="text-mist hover:text-ink transition-colors cursor-pointer p-1"
                  aria-label="Close"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="text-ink/75 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                {typing ? (
                  <Typewriter text={secretMessage} speed={25} />
                ) : (
                  secretMessage
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
