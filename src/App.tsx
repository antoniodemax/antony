import Navigation from './components/layout/Navigation'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import Projects from './components/sections/Projects'
import Services from './components/sections/Services'
import RateCard from './components/sections/RateCard'
import WhyMe from './components/sections/WhyMe'
import About from './components/sections/About'
import Awards from './components/sections/Awards'
import TechStack from './components/sections/TechStack'
import InsightsList from './components/insights/InsightsList'
import ArticlePage from './components/insights/ArticlePage'
import { useEffect, useRef } from 'react'
import usePath from './hooks/usePath'
import useCanonical from './hooks/useCanonical'
import { AnimatePresence, motion } from 'framer-motion'
import FAQ from './components/sections/FAQ'
import Contact from './components/sections/Contact'
import InstallPrompt from './components/ui/InstallPrompt'

export default function App() {
  const path = usePath()
  const videoRef = useRef<HTMLVideoElement>(null)

  // The ambient video is decoration: show its poster straight away and only
  // start fetching the video once the page itself has finished loading, so it
  // never competes with the content for bandwidth.
  useEffect(() => {
    const start = () => {
      const video = videoRef.current
      if (!video || video.src) return
      video.src = '/coding-720.mp4'
      video.play().catch(() => {})
    }
    if (document.readyState === 'complete') {
      start()
      return
    }
    window.addEventListener('load', start, { once: true })
    return () => window.removeEventListener('load', start)
  }, [])
  useCanonical(path)
  const isInsights = path.startsWith('/insights')
  const parts = path.split('/').filter(Boolean)

  return (
    <div className="bg-transparent text-white min-h-screen font-sans antialiased relative overflow-hidden">
      <div className="fixed inset-0 -z-20 overflow-hidden">
        <video
          className="ambient-video absolute inset-0 h-full w-full object-cover"
          ref={videoRef}
          poster="/coding-poster.webp"
          muted
          loop
          playsInline
          preload="none"
          onEnded={event => event.currentTarget.play()}
          aria-hidden="true"
        />
        <div className="ambient-video-overlay absolute inset-0" />
      </div>
      <Navigation />
      <main className="relative min-h-screen">
        <AnimatePresence mode="wait">
          <motion.div
            key={path}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            {!isInsights ? (
              <>
                <Hero />          {/* Home */}
                <About />         {/* About */}
                <Awards />        {/* hackathon results — under About, not in the nav */}
                <TechStack />     {/* skills — under About */}
                <Services />      {/* Services */}
                <RateCard />      {/* Rates — prices live here, not on the service cards */}
                <WhyMe />         {/* supports Services */}
                <Projects />      {/* Work */}
                <FAQ />           {/* before Contact */}
                <Contact />       {/* Contact */}
              </>
            ) : parts.length === 1 ? (
              <InsightsList />
            ) : (
              <ArticlePage slug={parts[1]} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <InstallPrompt />
    </div>
  )
}
