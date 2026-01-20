'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

const messages = [
  { time: 120, text: "Socrates died for this" },
  { time: 300, text: "You could have read 10 pages of actual philosophy" },
]

export const ScreenTimeCounter = () => {
  const [seconds, setSeconds] = useState(0)
  const [currentMessage, setCurrentMessage] = useState<string>('')

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(prev => prev + 1)
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const message = messages.find(m => seconds >= m.time)
    if (message) setCurrentMessage(message.text)
  }, [seconds])

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60)
    const remainingSecs = secs % 60
    return `${mins}:${remainingSecs.toString().padStart(2, '0')}`
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 0.7, y: 0 }}
      transition={{ delay: 1 }}
      className="fixed bottom-6 right-6 bg-black/80 backdrop-blur-sm border border-gray-800 rounded-lg z-40"
      style={{ padding: '1rem 1.5rem' }}
    >
      <div className="text-xs text-[var(--text-secondary)]" style={{ marginBottom: '0.5rem' }}>Screen Time</div>
      <div className="text-2xl font-bold font-mono">{formatTime(seconds)}</div>
      {currentMessage && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="text-xs text-[var(--accent-coral)] italic"
          style={{ marginTop: '0.75rem' }}
        >
          {currentMessage}
        </motion.div>
      )}
    </motion.div>
  )
}
