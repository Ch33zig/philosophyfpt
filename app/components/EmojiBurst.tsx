'use client'

import { motion } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'

const emojis = ['😱', '😡', '🔥', '💯', '👀', '😤', '💀', '🤯']

export const EmojiBurst = () => {
  const [bursts, setBursts] = useState<Array<{ id: string; x: number; y: number; emoji: string }>>([])
  const idCounter = useRef(0)

  useEffect(() => {
    const interval = setInterval(() => {
      idCounter.current += 1
      const newBurst = {
        id: `emoji-${Date.now()}-${idCounter.current}`,
        x: Math.random() * 100,
        y: Math.random() * 100,
        emoji: emojis[Math.floor(Math.random() * emojis.length)]
      }
      
      setBursts(prev => [...prev, newBurst])
      
      setTimeout(() => {
        setBursts(prev => prev.filter(b => b.id !== newBurst.id))
      }, 2000)
    }, 800)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {bursts.map(burst => (
        <motion.div
          key={burst.id}
          className="absolute text-2xl"
          style={{ left: `${burst.x}%`, top: `${burst.y}%` }}
          initial={{ opacity: 0, scale: 0, y: 0 }}
          animate={{ opacity: [0, 1, 0], scale: [0, 1.5, 0], y: -50 }}
          transition={{ duration: 2, ease: "easeOut" }}
        >
          {burst.emoji}
        </motion.div>
      ))}
    </div>
  )
}
