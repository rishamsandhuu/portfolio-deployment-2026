'use client'

import { motion } from 'framer-motion'

export function PixelCharacter() {
  return (
    <motion.div
      className="relative w-48 h-48 sm:w-64 sm:h-64"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
    >
      <img
        src="/images/pixel-me.png"
        alt="risham"
        className="w-full h-full object-contain"
      />

      {/* Floating elements (optional - keep or remove) */}
      <motion.div
        className="absolute -top-2 -right-2 w-8 h-8 bg-accent/20 rounded-lg flex items-center justify-center text-xs font-mono text-accent"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        {'</>'}
      </motion.div>

      <motion.div
        className="absolute bottom-4 -left-4 w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center text-xs font-mono text-primary"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      >
        {'{ }'}
      </motion.div>
    </motion.div>
  )
}