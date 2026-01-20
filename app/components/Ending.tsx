'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

export const Ending = () => {
  const [hovering, setHovering] = useState(false)

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 relative">
      <div 
        className="absolute inset-0 opacity-20 bg-cover bg-center"
        style={{
          backgroundImage: 'linear-gradient(to bottom, rgba(10, 10, 10, 0.8), rgba(10, 10, 10, 0.95))',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="text-center z-10 max-w-2xl"
      >
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-4xl font-bold"
          style={{ marginBottom: '2rem' }}
        >
          You've reached the end.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.5, duration: 1 }}
          className="text-2xl text-[var(--text-secondary)]"
          style={{ marginBottom: '3rem' }}
        >
          ...Or have you?
        </motion.p>

        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 2.5, type: "spring" }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="bg-gradient-to-r from-[var(--accent-cyan)] to-[var(--accent-coral)] text-black font-bold rounded-full text-lg pulse-glow"
          style={{ padding: '1.5rem 3rem', marginBottom: '3rem' }}
        >
          ↻ Refresh Feed
        </motion.button>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 3, duration: 1 }}
          className="text-sm text-[var(--text-secondary)] italic"
        >
          The algorithm never truly ends. But maybe you can choose to stop.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 4, duration: 1 }}
          className="text-xs text-[var(--text-secondary)] italic"
          style={{ fontFamily: 'var(--font-playfair)', marginTop: '1rem' }}
        >
          "The unexamined scroll is not worth scrolling." — Socrates (probably)
        </motion.p>
      </motion.div>
    </div>
  )
}
