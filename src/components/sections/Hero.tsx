import { useState } from 'react'
import { type Variants, motion } from 'framer-motion'
import { ArrowRight, MessageSquare } from 'lucide-react'
import Button from '../ui/Button'
import BookingModal from '../ui/BookingModal'

const container: Variants = {
  animate: { transition: { staggerChildren: 0.12 } },
}

const item: Variants = {
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
}

export default function Hero() {
  const [bookingOpen, setBookingOpen] = useState(false)

  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-20 sm:pt-24 lg:pt-28">

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] py-20 lg:py-28">
          <motion.div variants={container} initial="initial" animate="animate" className="space-y-10 sm:space-y-12">
            <motion.div variants={item} className="space-y-8 max-w-xl sm:max-w-2xl">
              <h1 className="text-3xl sm:text-4xl lg:text-6xl font-medium tracking-[-0.03em] leading-tight sm:leading-[1.08] text-ink [text-wrap:balance]">
                <span className="text-accent">Secure, intelligent technology</span> for anyone ready to build, grow or learn
              </h1>

              <p className="max-w-xl text-base sm:text-lg leading-relaxed text-muted">
                <span className="block font-medium text-ink">
                  Full-Stack Software Engineer | AI Engineer | Cybersecurity Analyst
                </span>
                <span className="mt-2 block">
                  Building secure products with AI agents | MCP · Agentic Development · AI Training
                </span>
              </p>
            </motion.div>

            <motion.div variants={item} className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-6">
              <Button
                as="a"
                href="#work"
                size="lg"
                className="w-full sm:w-auto"
                onClick={e => {
                  e.preventDefault()
                  document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                View My Work <ArrowRight size={16} />
              </Button>
              <Button
                as="button"
                variant="secondary"
                size="lg"
                className="w-full mt-6 sm:mt-0 sm:w-auto"
                onClick={() => setBookingOpen(true)}
              >
                <MessageSquare size={16} />
                Let's Talk
              </Button>
            </motion.div>
          </motion.div>
          <motion.div variants={item} className="relative mx-auto w-full max-w-[320px] overflow-visible sm:max-w-[360px] md:max-w-[420px]">
            <div className="moss-blob absolute left-1/2 top-[22%] h-[68%] w-[92%] -translate-x-1/2" aria-hidden="true" />
            <img
              src="/portrait.webp"
              width={342}
              height={730}
              alt="Antony Peter — Full-Stack Software Engineer, AI Engineer and Cybersecurity Analyst"
              fetchPriority="high"
              decoding="async"
              className="hero-portrait relative mx-auto h-[320px] w-auto object-top sm:h-[420px] lg:h-[500px]"
            />
          </motion.div>
        </div>
      </div>
      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </section>
  )
}