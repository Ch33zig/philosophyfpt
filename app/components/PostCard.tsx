'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

interface PostCardProps {
  username: string
  unitTag: string
  title: string
  explanation: string
  caption: string
  imagePlaceholder?: React.ReactNode
  specialAnimation?: string
  index: number
  onPhilosopherHover?: (philosopher: string | null) => void
}

export const PostCard = ({
  username,
  unitTag,
  title,
  explanation,
  caption,
  imagePlaceholder,
  specialAnimation,
  index,
  onPhilosopherHover
}: PostCardProps) => {
  const initialLikes = Math.floor(Math.random() * 5000 + 1000)
  const initialComments = Math.floor(Math.random() * 1000 + 200)
  const initialShares = Math.floor(Math.random() * 3000 + 500)

  const [likes, setLikes] = useState(initialLikes)
  const [comments, setComments] = useState(initialComments)
  const [shares, setShares] = useState(initialShares)
  const [isLiked, setIsLiked] = useState(false)
  const [showCounts, setShowCounts] = useState(false)
  const [showTooltip, setShowTooltip] = useState(false)
  const [showShareModal, setShowShareModal] = useState(false)

  const timestamps = [
    "3 hours ago (or was it 3 centuries?)",
    "Posted in the eternal now",
    "Time is an illusion, but this was 2 days ago",
    "42 minutes ago (the answer to everything)",
    "Just now (relatively speaking)",
    "Yesterday, today, tomorrow—does it matter?",
    "5h ago in this timeline",
    "Posted when you weren't looking"
  ]

  const timestamp = timestamps[index % timestamps.length]

  useEffect(() => {
    if (showCounts) {
      const interval = setInterval(() => {
        setLikes(prev => prev + 10)
        setComments(prev => prev + 10)
        setShares(prev => prev + 10)
      }, 100)

      return () => clearInterval(interval)
    }
  }, [showCounts])

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 100,
      scale: 0.95
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 15,
        delay: index * 0.1
      }
    }
  }

  const formatNumber = (num: number) => {
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`
    return num.toString()
  }

  const handleLike = () => {
    setIsLiked(!isLiked)
    if (!isLiked) setLikes(prev => prev + 1)
    else setLikes(prev => prev - 1)
  }

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      whileHover={{
        scale: 1.02,
        y: -5,
        transition: { duration: 0.3 }
      }}
      onViewportEnter={() => setShowCounts(true)}
      className={`relative bg-[var(--card-bg)] rounded-2xl overflow-hidden border border-gray-800 ${specialAnimation || ''}`}
      style={{
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
      }}
    >
      <div style={{ padding: '1.5rem' }}>
        <div className="flex items-center gap-3" style={{ marginBottom: '1.5rem' }}>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--accent-cyan)] to-[var(--accent-coral)] flex items-center justify-center text-sm font-bold">
            {username.charAt(1).toUpperCase()}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="font-semibold">{username}</span>
              <span className="text-[var(--text-secondary)] text-sm">·</span>
              <span className="text-xs text-[var(--text-secondary)]">{timestamp}</span>
            </div>
            <span className="text-xs px-2 py-1 rounded-full bg-gray-800 text-[var(--accent-cyan)]">
              {unitTag}
            </span>
          </div>
        </div>

        {imagePlaceholder && (
          <div style={{ marginBottom: '1.5rem', marginLeft: '-1.5rem', marginRight: '-1.5rem' }}>
            {imagePlaceholder}
          </div>
        )}

        <h2 className="text-2xl md:text-3xl font-bold leading-tight group">
          {title}
        </h2>
        
        {(title.toLowerCase().includes('plato') || title.toLowerCase().includes('sartre') || title.toLowerCase().includes('kant')) && (
          <span 
            className="block text-xs text-white cursor-pointer"
            style={{ marginTop: '0.5rem', marginBottom: '1.5rem' }}
            onMouseEnter={() => {
              const titleLower = title.toLowerCase()
              if (titleLower.includes('plato')) onPhilosopherHover?.('plato')
              else if (titleLower.includes('sartre')) onPhilosopherHover?.('sartre')
              else if (titleLower.includes('kant')) onPhilosopherHover?.('kant')
            }}
            onMouseLeave={() => onPhilosopherHover?.(null)}
          >
            (hover me)
          </span>
        )}

        <div style={{ marginBottom: (title.toLowerCase().includes('plato') || title.toLowerCase().includes('sartre') || title.toLowerCase().includes('kant')) ? '0' : '1.5rem' }} />

        <p className="text-[var(--text-secondary)] leading-relaxed" style={{ marginBottom: '1.5rem' }}>
          {explanation}
        </p>

        <p className="text-sm italic text-[var(--accent-coral)]" style={{ fontFamily: 'var(--font-comic)' }}>
          {caption}
        </p>
      </div>

      <div className="border-t border-gray-800 flex items-center gap-6 text-sm relative" style={{ padding: '1rem 1.5rem' }}>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleLike}
          className="flex items-center gap-2 hover:text-[var(--accent-coral)] transition-colors relative"
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
        >
          <motion.span
            animate={isLiked ? {
              scale: [1, 1.3, 1],
              transition: { duration: 0.3 }
            } : {}}
          >
            {isLiked ? '❤️' : '♡'}
          </motion.span>
          <span>{formatNumber(likes)}</span>
        </motion.button>

        <button className="flex items-center gap-2 hover:text-[var(--accent-cyan)] transition-colors">
          <span>💬</span>
          <span>{formatNumber(comments)}</span>
        </button>

        <button 
          className="flex items-center gap-2 hover:text-[var(--accent-green)] transition-colors"
          onClick={() => {
            setShowShareModal(true)
            setTimeout(() => setShowShareModal(false), 3000)
          }}
        >
          <span>↗</span>
          <span>{formatNumber(shares)}</span>
        </button>

        <button className="ml-auto text-[var(--text-secondary)] hover:text-white transition-colors">
          <span>⋯</span>
        </button>

        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute bottom-full left-0 mb-2 bg-black text-[var(--text-secondary)] text-xs px-3 py-2 rounded-lg border border-gray-800"
          >
            These numbers are fake. Just like on real social media.
          </motion.div>
        )}

        {showShareModal && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-black text-[var(--accent-coral)] text-sm px-4 py-3 rounded-lg border border-[var(--accent-coral)] whitespace-nowrap"
          >
            Share what? The existential dread? The algorithm already knows your friends.
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}
