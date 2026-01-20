'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const scrollPhrases = [
  "Keep scrolling...",
  "You know you want to...",
  "Just one more post...",
  "The algorithm demands it..."
]

export const Hero = () => {
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    
    const phraseInterval = setInterval(() => {
      setPhraseIndex(prev => (prev + 1) % scrollPhrases.length)
    }, 3000)

    return () => {
      clearInterval(phraseInterval)
    }
  }, [])

  const titleVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.2
      }
    }
  }

  const letterVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 10
      }
    }
  }

  const title = "THE PHILOSOPHY OF SCROLLING"

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden">
      <div className="matrix-bg absolute inset-0 opacity-10 pointer-events-none">
        {mounted && Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={`matrix-${i}`}
            className="absolute text-[var(--accent-cyan)] text-xs font-mono"
            style={{
              left: `${Math.random() * 100}%`,
              top: -20
            }}
            animate={{
              y: ['0vh', '100vh']
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 5
            }}
          >
            {['TRUTH', 'FORM', 'REALITY', 'ESSENCE', 'BEING', 'KANT', 'PLATO', 'SARTRE'][Math.floor(Math.random() * 8)]}
          </motion.div>
        ))}
      </div>

      <motion.div
        variants={titleVariants}
        initial="hidden"
        animate="visible"
        className="text-center z-10"
      >
        <h1 className="text-4xl md:text-7xl font-bold mb-6 tracking-tight">
          {title.split('').map((char, index) => (
            <motion.span
              key={index}
              variants={letterVariants}
              className="inline-block"
              style={{
                color: char === ' ' ? 'transparent' : 'var(--foreground)'
              }}
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="text-xl md:text-2xl text-[var(--text-secondary)] mb-2"
        >
          A Grade 12 Philosophy FPT
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.8 }}
          className="text-lg text-[var(--accent-cyan)] mb-16"
        >
          by Alex Wu
        </motion.p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-12 flex flex-col items-center gap-4 float"
      >
        <motion.div
          key={phraseIndex}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="text-[var(--text-secondary)] text-sm italic"
        >
          {scrollPhrases[phraseIndex]}
        </motion.div>
        
        <motion.svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--accent-cyan)"
          strokeWidth="2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <path d="M12 5v14M19 12l-7 7-7-7" />
        </motion.svg>
      </motion.div>
    </div>
  )
}
