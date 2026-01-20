'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

export const FakeHeader = () => {
  const [showNotif, setShowNotif] = useState(false)

  const triggerNotification = () => {
    setShowNotif(true)
    setTimeout(() => setShowNotif(false), 2000)
  }

  return (
    <motion.div
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 bg-[var(--card-bg)]/95 backdrop-blur-sm border-b border-gray-800 z-50"
    >
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-[var(--accent-cyan)] to-[var(--accent-coral)] rounded-lg flex items-center justify-center">
            <span className="text-sm">🧠</span>
          </div>
          <span className="font-bold text-lg">PhiloScroll</span>
        </div>

        <motion.button
          className="relative w-8 h-8 rounded-full bg-gradient-to-br from-[var(--accent-cyan)] to-[var(--accent-coral)] flex items-center justify-center"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={triggerNotification}
        >
          👤
          {showNotif && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="absolute top-full right-0 mt-2 bg-black border border-gray-800 rounded-lg p-3 text-xs whitespace-nowrap"
            >
              You're not real either 👻
            </motion.div>
          )}
        </motion.button>
      </div>
    </motion.div>
  )
}
