'use client'

import { Hero } from './components/Hero'
import { PostCard } from './components/PostCard'
import { Ending } from './components/Ending'
import { ScrollProgress } from './components/ScrollProgress'
import { ScreenTimeCounter } from './components/ScreenTimeCounter'
import { EmojiBurst } from './components/EmojiBurst'
import { CustomCursor } from './components/CustomCursor'
import { StockTicker } from './components/StockTicker'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'

const posts = [
  {
    username: '@platos_cave',
    unitTag: 'Metaphysics',
    title: "Plato's Allegory of the Cave",
    explanation: "Regular consumers can be compared to prisoners watching shadows on a cave wall, mistaking those shadows for truth. One could believe they're consuming a healthy, unbiased feed, while actually being trapped in an echo chamber that only reinforces their existing beliefs. The algorithm shows them shadows (curated content) while they assume they're seeing reality (the full picture). Breaking free would require stepping outside the platform entirely, which most users never do.",
    caption: "me explaining to my parents that my screen time is actually philosophical research",
    imagePlaceholder: (
      <Image 
        src="/platoscave.jpg" 
        alt="Plato's Cave"
        width={800}
        height={800}
        className="w-full h-[40rem] object-cover"
      />
    ),
    specialAnimation: 'cave-flicker'
  },
  {
    username: '@epistemology.core',
    unitTag: 'Epistemology',
    title: 'Brain-in-a-Vat',
    explanation: "When someone's entire understanding of current events comes from their algorithmically curated feed, they cannot distinguish between the filtered reality and the actual world. Like the brain-in-a-vat thought experiment, users have no external reference point to verify whether what they're seeing represents reality or a manufactured simulation. If the Instagram feed shows only certain perspectives on a political event, the user has no way of knowing what they're missing. Their entire epistemic foundation becomes the algorithm's output.",
    caption: "pov: you learned about a major world event from a meme account",
    imagePlaceholder: (
      <Image 
        src="/braininavat.jpg" 
        alt="Brain in a Vat"
        width={800}
        height={800}
        className="w-full h-[52rem] object-cover"
      />
    ),
    specialAnimation: 'pulse-brain'
  },
  {
    username: '@jean_paul_sartre',
    unitTag: 'Philosopher',
    title: 'Sartre - Bad Faith',
    explanation: "Sartre describes bad faith as when people deny their own freedom by claiming they have to do something even when they have the autonomy not to. For example, users exhibit bad faith when they say they need to use social media constantly and deny their capacity to choose otherwise. Humans are born without a predetermined purpose and must build their own meaning, but instead, social media algorithms define users' interests, values, and even identities.",
    caption: "sartre would have been insufferable on twitter and we all know it",
    imagePlaceholder: (
      <Image 
        src="/sartre.jpg" 
        alt="Sartre - Bad Faith"
        width={800}
        height={800}
        className="w-full h-[52rem] object-cover"
      />
    ),
    specialAnimation: 'vintage-filter'
  },
  {
    username: '@no_free_will',
    unitTag: 'Metaphysics',
    title: 'Determinism',
    explanation: "Algorithms create a deterministic content environment. Once a user likes a single video about fitness, the next hundred videos are already determined by that action. User behaviour feeds into predictive models that essentially \"know\" what you'll watch next before you do. Free will in content consumption becomes questionable when every scroll is the inevitable result of prior interactions. The user feels like they're choosing, but the sequence was determined the moment they engaged.",
    caption: "free will is just the loading screen between recommended videos",
    imagePlaceholder: (
      <Image 
        src="/determinism.jpg" 
        alt="Determinism"
        width={800}
        height={800}
        className="w-full h-[52rem] object-cover"
      />
    ),
    specialAnimation: ''
  },
  {
    username: '@feels_over_reals',
    unitTag: 'Epistemology',
    title: 'Truthiness',
    explanation: "Social media algorithms prioritize content that feels true over content that is true. Posts that provoke emotional responses spread faster than verified information. This is why influencers can post fake \"get-rich-quick\" methods that feel credible because they align with what users want to believe. The algorithm doesn't distinguish between truth and compelling narrative. Users develop a sense of \"knowing\" something based entirely on how it resonates emotionally, bypassing critical evaluation entirely.",
    caption: "source: it was revealed to me in a dream (and 47 million views)",
    imagePlaceholder: (
      <Image 
        src="/truthiness.jpg" 
        alt="Truthiness"
        width={800}
        height={800}
        className="w-full h-[30rem] object-cover"
      />
    ),
    specialAnimation: 'glitch-check'
  },
  {
    username: '@immanuel_kant',
    unitTag: 'Philosopher',
    title: 'Kant - Categorical Imperative',
    explanation: "Kant's categorical imperative condemns actions that couldn't be universalized or that treat people merely as means. Social media design fails both tests. Algorithms exploit psychological vulnerabilities to maximize engagement and treat users as a way to generate profit. Their fundamental design disrespects human dignity and autonomy, regardless of how much utility is produced.",
    caption: "duty says put down the phone. duty also says finish this feed first.",
    imagePlaceholder: (
      <Image 
        src="/kant1.jpg" 
        alt="Kant - Categorical Imperative"
        width={800}
        height={800}
        className="w-full h-[52rem] object-cover"
      />
    ),
    specialAnimation: ''
  },
  {
    username: '@its_all_fake',
    unitTag: 'Metaphysics',
    title: 'Appearance vs. Reality',
    explanation: "Social media is built on manufactured appearances. Influencers present curated versions of their lives as if they were reality. Photoshop, filters, and the recent massive increase in AI-generated content create distorted images of success, beauty, and happiness that don't correspond to anything real. Users compare their actual lives to these fabricated appearances, mistaking the appearance for the underlying reality. Especially with the amount of AI content now, it's becoming harder than ever to know what's real.",
    caption: "this aesthetic took 4 hours, 3 breakdowns, and 1 existential crisis to achieve",
    imagePlaceholder: (
      <Image 
        src="/appearance.jpg" 
        alt="Appearance vs. Reality"
        width={800}
        height={800}
        className="w-full h-[52rem] object-cover"
      />
    ),
    specialAnimation: 'image-glitch'
  },
  {
    username: '@ethics.discourse',
    unitTag: 'Ethics',
    title: 'Emotivism',
    explanation: "Emotivism holds that moral statements are expressions of emotion, not objective claims. People post moral outrage on the internet not to make rational arguments but to express feelings and influence others' emotions. Oftentimes, viral posts about social issues are simply emotional expressions designed to make the poster appear morally righteous. Emotions are rewarded above logic as long as there's more retention, which will cause more arguments to be based on feelings.",
    caption: "i don't have an argument but i DO have caps lock and strong feelings",
    imagePlaceholder: (
      <Image
        src="/emotivism.webp" 
        alt="Emotivism"
        width={800}
        height={800}
        className="w-full h-[30rem] object-cover"
      />
    ),
    specialAnimation: 'emoji-burst'
  },
  {
    username: '@greatest_good',
    unitTag: 'Ethics',
    title: 'Utilitarianism',
    explanation: "Social media companies justify their platforms through utilitarian reasoning, since billions of people are connected, entertainment is maximized, and overall happiness increases. If the pleasure outweighs the harm, the platform is justified. However, this ignores problems like addiction, declining mental health, and the spread of misinformation, which can be destructive to regular consumers.",
    caption: "mark zuckerberg adding 'connected humanity' to his linkedin skills",
    imagePlaceholder: (
      <Image
        src="/utilitarianism.jpg" 
        alt="Utilitarianism"
        width={800}
        height={800}
        className="w-full h-[30rem]"
      />
    ),
    specialAnimation: 'stock-ticker'
  },
  {
    username: '@plato.official',
    unitTag: 'Philosopher',
    title: 'Plato - World of Forms',
    explanation: "In Plato's theory of forms, there are perfect, unchanging forms, and their imperfect copies in the physical world. Influencers on Instagram often showcase their \"perfect life\", which is actually heavily modified to appeal to the audience. Users chase an ideal (perfect body, perfect relationship, perfect career) that is by definition unattainable because it was never real to begin with. Just like his allegory of the cave, users are prisoners watching shadows (content) projected by others (creators and algorithms), mistaking these representations for reality itself.",
    caption: "plato invented fomo 2400 years before instagram",
    imagePlaceholder: (
      <Image
        src="/platosshadows.webp" 
        alt="Plato - World of Forms"
        width={800}
        height={800}
        className="w-full h-[30rem] object-cover"
      />
    ),
    specialAnimation: 'golden-glow'
  },
  {
    username: '@pure_practical_reason',
    unitTag: 'Ethics',
    title: 'Kantian Ethics (Means vs. Ends)',
    explanation: "Kant's categorical imperative states that we should never treat people merely as means to an end. Social media platforms don't follow this because algorithms are designed to engage users for as long as possible to maximize engagement. Users are not treated as humans with their own purposes but solely as a means for attention. The algorithms are all carefully designed as a means to profit rather than respecting users as ends in themselves.",
    caption: "your screen time report is someone's quarterly bonus",
    imagePlaceholder: (
      <Image
        src="/greed.png" 
        alt="Kantian Ethics (Means vs. Ends)"
        width={800}
        height={800}
        className="w-full h-[30rem] object-cover"
      />
    ),
    specialAnimation: 'extraction'
  },
  {
    username: '@berkeley.was.right',
    unitTag: 'Epistemology',
    title: 'Empirical Idealism',
    explanation: "Berkeley argued that we only know the world through our perceptions, not the things themselves. Social media brings this to another level, because people aren't experiencing events directly but only through representations on screens. A user's knowledge of a protest, a war, or a celebrity scandal is entirely mediated by videos, images, and captions chosen by algorithms. The sensory experience of scrolling becomes the primary way we \"know\" the world, making the screen our main epistemological interface with reality.",
    caption: "pics or it didn't happen (berkeley, probably)",
    imagePlaceholder: (
     <Image
        src="/empiricalidealism.webp" 
        alt="Empirical Idealism"
        width={800}
        height={800}
        className="w-full h-[30rem] object-cover"
      />
    ),
    specialAnimation: 'blur-edges'
  }
]

export default function Home() {
  const [konamiProgress, setKonamiProgress] = useState(0)
  const [showKonami, setShowKonami] = useState(false)
  const [showQuote, setShowQuote] = useState<{ philosopher: string; quote: string } | null>(null)
  
  const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']

  const philosopherQuotes: { [key: string]: string } = {
    'plato': 'Reality is merely an illusion, albeit a very persistent one.',
    'sartre': 'Man is condemned to be free; because once thrown into the world, he is responsible for everything he does.',
    'kant': 'Science is organized knowledge. Wisdom is organized life.'
  }

  const handlePhilosopherHover = (philosopher: string | null) => {
    if (philosopher) {
      setShowQuote({ philosopher, quote: philosopherQuotes[philosopher] })
    } else {
      setShowQuote(null)
    }
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === konamiCode[konamiProgress]) {
        const newProgress = konamiProgress + 1
        setKonamiProgress(newProgress)
        
        if (newProgress === konamiCode.length) {
          setShowKonami(true)
          setTimeout(() => setShowKonami(false), 3000)
          setKonamiProgress(0)
        }
      } else {
        setKonamiProgress(0)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [konamiProgress])

  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault()
      e.returnValue = 'The algorithm will miss you'
    }

    window.addEventListener('beforeunload', handleBeforeUnload)
    return () => window.removeEventListener('beforeunload', handleBeforeUnload)
  }, [])

  return (
    <main className="relative min-h-screen">
      <div className="noise" />
      <CustomCursor />
      <ScrollProgress />
      <ScreenTimeCounter />

      {showKonami && (
        <div className="fixed inset-0 flex items-center justify-center z-[100] pointer-events-none">
          <div className="bg-black/90 border-4 border-[var(--accent-cyan)] rounded-2xl px-12 py-8 text-4xl font-bold animate-pulse">
            🎉 You've escaped the cave! 🎉
          </div>
        </div>
      )}

      {showQuote && (
        <div className="fixed inset-0 flex items-center justify-center z-[100] pointer-events-none">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="bg-black/95 border-2 border-[var(--accent-coral)] rounded-2xl max-w-md text-center"
            style={{ padding: '2rem 2.5rem' }}
          >
            <p className="text-sm text-[var(--text-secondary)] uppercase" style={{ marginBottom: '1rem' }}>{showQuote.philosopher}</p>
            <p className="text-lg italic" style={{ fontFamily: 'var(--font-playfair)' }}>{showQuote.quote}</p>
          </motion.div>
        </div>
      )}

      <div className="w-full flex flex-col items-center">
        <Hero />
        
        <div className="w-full max-w-2xl px-4 py-16 flex flex-col gap-16">
          {posts.map((post, index) => (
            <div key={index} className="relative">
              {post.specialAnimation === 'emoji-burst' && <EmojiBurst />}
              <PostCard {...post} index={index} onPhilosopherHover={handlePhilosopherHover} />
              {post.specialAnimation === 'stock-ticker' && <StockTicker />}
            </div>
          ))}
        </div>

        <Ending />
      </div>

      <style jsx>{`
        .cave-flicker {
          animation: flicker 3s ease-in-out infinite;
        }
        
        @keyframes flicker {
          0%, 100% { box-shadow: inset 0 0 20px rgba(255, 140, 0, 0.2); }
          50% { box-shadow: inset 0 0 40px rgba(255, 140, 0, 0.4); }
        }

        .pulse-brain {
          animation: pulse 2s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.01); }
        }

        .vintage-filter {
          filter: sepia(0.3);
        }

        .glitch-check::after {
          content: '✓';
          position: absolute;
          top: 50%;
          right: 20px;
          font-size: 2rem;
          color: var(--accent-green);
          animation: glitch-switch 4s ease-in-out infinite;
        }

        @keyframes glitch-switch {
          0%, 45%, 55%, 100% { content: '✓'; }
          50% { content: '✗'; }
        }

        .image-glitch {
          position: relative;
        }

        .golden-glow {
          box-shadow: 0 0 30px rgba(255, 215, 0, 0.2);
        }

        .blur-edges::after {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(circle, transparent 50%, rgba(10, 10, 10, 0.5) 100%);
          pointer-events: none;
        }

        .emoji-burst {
          position: relative;
        }
      `}</style>
    </main>
  )
}
