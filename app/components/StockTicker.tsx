'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

export const StockTicker = () => {
  const [engagement, setEngagement] = useState(100)

  useEffect(() => {
    const interval = setInterval(() => {
      setEngagement(prev => prev + Math.floor(Math.random() * 10))
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  return (
    <motion.div
      className="absolute bottom-0 left-0 right-0 bg-[var(--accent-green)]/20 border-t border-[var(--accent-green)] py-1 px-4 text-xs font-mono overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <motion.div
        className="whitespace-nowrap text-[var(--accent-green)]"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        ENGAGEMENT +{engagement}% | USER_RETENTION +23% | AD_REVENUE +$2.4M | MENTAL_HEALTH -47% | ENGAGEMENT +{engagement}% | USER_RETENTION +23% | AD_REVENUE +$2.4M | MENTAL_HEALTH -47% |
      </motion.div>
    </motion.div>
  )
}
