'use client'

import { motion, useScroll } from 'framer-motion'

export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll()

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 z-[60] origin-left"
      style={{
        scaleX: scrollYProgress,
        background: 'linear-gradient(to right, var(--accent-cyan), var(--accent-coral))'
      }}
    />
  )
}
