import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import Button from '../ui/Button'
import BookingModal from '../ui/BookingModal'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#work' },
  { label: 'Contact', href: '#contact' },
]

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [compact, setCompact] = useState(false)
  const [bookingOpen, setBookingOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('#home')

  const containerRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLAnchorElement>(null)
  const measureRef = useRef<HTMLDivElement>(null) // hidden, always in DOM

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const checkFit = () => {
      if (!containerRef.current) return
      const available = containerRef.current.offsetWidth
      const logoW = logoRef.current?.offsetWidth ?? 180
      const linksW = measureRef.current?.scrollWidth ?? 520
      const ctaW = 200 // "Book a Consultation" button is ~200px
      const padding = 96  // breathing room between sections
      setCompact(logoW + linksW + ctaW + padding > available)
    }

    const ro = new ResizeObserver(checkFit)
    if (containerRef.current) ro.observe(containerRef.current)
    checkFit()
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const sections = navLinks
      .map(link => document.querySelector(link.href))
      .filter((section): section is Element => section !== null)

    const observer = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) => (b.intersectionRatio || 0) - (a.intersectionRatio || 0))[0]
        if (visible?.target instanceof HTMLElement) {
          setActiveSection(`#${visible.target.id}`)
        }
      },
      { threshold: [0.25, 0.5, 0.75] }
    )
    sections.forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const handleNavClick = (href: string) => {
    setMobileOpen(false)
    setTimeout(() => {
      const el = document.querySelector(href)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }, 250)
  }

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-300 ${
          scrolled ? 'border-ink/10 bg-bg/85 backdrop-blur-xl' : 'border-transparent bg-transparent'
        }`}
      >
        <div ref={containerRef} className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-20">

            {/* Logo — always hard left */}
            <a
              ref={logoRef}
              href="#home"
              onClick={e => { e.preventDefault(); handleNavClick('#home') }}
              className="flex-shrink-0"
              aria-label="Antony Peter — Home"
            >
              <img
                src="/logo-light.webp"
                width={389}
                height={69}
                decoding="async"
                alt="Antony Peter"
                className="h-8 sm:h-9 w-auto object-contain transition-opacity duration-200 hover:opacity-80"
              />
            </a>

            {/* Hidden measurement clone — always in DOM so ResizeObserver can read real link widths */}
            <div
              ref={measureRef}
              aria-hidden="true"
              className="absolute invisible pointer-events-none flex items-center gap-9 text-[15px] font-medium"
            >
              {navLinks.map(link => (
                <span key={link.href} className="whitespace-nowrap">
                  {link.label}
                </span>
              ))}
            </div>

            {/* Desktop nav links — absolutely centered, hidden when compact */}
            {!compact && (
              <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-9">
                {navLinks.map(link => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={e => { e.preventDefault(); handleNavClick(link.href) }}
                    className={`relative py-2 text-[15px] font-medium transition-colors duration-200 whitespace-nowrap ${
                      activeSection === link.href ? 'text-accent' : 'text-ink/80 hover:text-ink'
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute left-1/2 top-full h-[2px] w-5 -translate-x-1/2 rounded-full transition-all duration-300 ${
                        activeSection === link.href ? 'bg-accent opacity-100' : 'bg-transparent opacity-0'
                      }`}
                    />
                  </a>
                ))}
              </div>
            )}

            {/* Right side — CTA or hamburger */}
            <div className="ml-auto flex items-center">
              {!compact ? (
                <Button size="sm" variant="primary" onClick={() => setBookingOpen(true)}>
                  Book a Consultation
                </Button>
              ) : (
                <button
                  className="p-2 text-ink hover:text-ink/70 transition-colors"
                  onClick={() => setMobileOpen(v => !v)}
                  aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                >
                  {mobileOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
              )}
            </div>

          </div>
        </div>
      </motion.nav>

      {/* Compact / mobile overlay menu */}
      <AnimatePresence>
        {mobileOpen && compact && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-bg/98 backdrop-blur-xl pt-24 px-6 sm:px-8 flex flex-col overflow-y-auto"
          >
            <nav className="flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={e => { e.preventDefault(); handleNavClick(link.href) }}
                  className="py-5 text-lg font-medium text-ink border-b border-ink/5 tracking-wide"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>
            <div className="mt-8">
              <Button
                size="lg"
                variant="primary"
                className="w-full"
                onClick={() => { setMobileOpen(false); setBookingOpen(true) }}
              >
                Book a Consultation
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </>
  )
}
