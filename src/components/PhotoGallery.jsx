import { useState } from 'react'
import { motion } from 'framer-motion'
import { site } from '../config/site'

const PLACEHOLDER_GRADIENTS = [
  'from-blush via-lilac/80 to-cream',
  'from-lilac via-peach/40 to-blush',
  'from-cream via-honey/25 to-lilac',
  'from-blush via-periwinkle/30 to-cream',
  'from-lilac via-peach/30 to-blush',
  'from-blush via-honey/20 to-lilac',
]

function PolaroidCard({ photo, index }) {
  const [imgError, setImgError] = useState(false)
  const gradient = PLACEHOLDER_GRADIENTS[index % PLACEHOLDER_GRADIENTS.length]
  const showImage = photo.src && !imgError

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotate: photo.rotate }}
      whileInView={{ opacity: 1, y: 0, rotate: photo.rotate }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
      className="group relative"
    >
      <div className="bg-surface p-2 pb-10 sm:p-3 sm:pb-12 rounded-sm shadow-lg shadow-black/40 ring-1 ring-periwinkle/15 transition-all duration-300 group-hover:shadow-periwinkle/20 group-hover:-translate-y-0.5">
        <div
          className={`relative aspect-[4/5] overflow-hidden bg-gradient-to-br ${
            showImage ? '' : gradient
          }`}
        >
          {showImage ? (
            <img
              src={photo.src}
              alt={photo.caption}
              className="w-full h-full object-cover"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center px-4">
                <div className="text-5xl sm:text-6xl mb-2 opacity-50">📷</div>
                <p className="font-mono text-xs text-ink/30">
                  {photo.src?.split('/').pop() ?? `memory-${String(index + 1).padStart(2, '0')}.jpg`}
                </p>
                <p className="font-mono text-[10px] text-mist mt-2">
                  Add to public/photos/
                </p>
              </div>
            </div>
          )}
          <div className="absolute inset-0 bg-periwinkle/0 group-hover:bg-periwinkle/8 transition-colors duration-300 pointer-events-none" />
        </div>
        <motion.p
          className="absolute bottom-2 sm:bottom-3 left-0 right-0 text-center text-mist text-xs sm:text-sm italic px-2"
          initial={{ opacity: 0.7 }}
          whileHover={{ opacity: 1 }}
        >
          &ldquo;{photo.caption}&rdquo;
        </motion.p>
      </div>
    </motion.div>
  )
}

export default function PhotoGallery() {
  const photos = site.photos.gallery

  return (
    <section className="relative py-24 sm:py-32 px-6">
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="section-eyebrow">// photo_archive</p>
          <h2 className="section-title">Memory Wall</h2>
          <div className="section-divider" />
        </motion.div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 sm:gap-6 space-y-5 sm:space-y-6">
          {photos.map((photo, i) => (
            <div key={`${photo.src}-${i}`} className="break-inside-avoid">
              <PolaroidCard photo={photo} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
