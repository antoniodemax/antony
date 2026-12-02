import { useState } from 'react'
import { SiGithub, SiGmail } from 'react-icons/si'
import { FaLinkedinIn, FaWhatsapp, FaInstagram } from 'react-icons/fa'
import LegalModal, { type LegalDoc } from '../ui/LegalModal'

// Each link wears its brand's own colours, the way the app icons look.
const socials = [
  { icon: SiGithub,     href: 'https://github.com/antoniodemax',                    label: 'GitHub',    background: '#FFFFFF', color: '#181717' },
  { icon: FaLinkedinIn, href: 'https://www.linkedin.com/in/antony-peter-96318a338', label: 'LinkedIn',  background: '#0A66C2', color: '#FFFFFF' },
  { icon: FaWhatsapp,   href: 'https://wa.me/254741052614',                         label: 'WhatsApp',  background: '#25D366', color: '#FFFFFF' },
  {
    icon: FaInstagram,
    href: 'https://www.instagram.com/antonypeter_ke/',
    label: 'Instagram',
    background: 'radial-gradient(circle at 30% 107%, #FDF497 0%, #FDF497 5%, #FD5949 45%, #D6249F 60%, #285AEB 90%)',
    color: '#FFFFFF',
  },
  { icon: SiGmail,      href: 'mailto:antonypeter.dev@gmail.com',                   label: 'Email',     background: '#FFFFFF', color: '#EA4335' },
]

const legalLinks: { label: string; doc: LegalDoc }[] = [
  { label: 'Privacy Policy', doc: 'privacy' },
  { label: 'Terms of Use', doc: 'terms' },
  { label: 'Project Engagement Terms', doc: 'project-terms' },
]

export default function Footer() {
  const [activeDoc, setActiveDoc] = useState<LegalDoc>(null)

  return (
    <>
      <footer className="theme-ink border-t border-accent/20 bg-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <a
                  href="#home"
                  onClick={e => { e.preventDefault(); document.querySelector('#home')?.scrollIntoView({ behavior: 'smooth' }); }}
                  className="flex-shrink-0"
                  aria-label="Antony Peter — Home"
                >
                  <img
                    src="/logo.webp"
                    width={432}
                    height={288}
                    loading="lazy"
                    decoding="async"
                    alt="Antony Peter"
                    className="h-20 lg:h-24 w-auto object-contain brightness-110 transition-opacity duration-200 hover:opacity-90"
                  />
                </a>
              <div>
                <p className="text-sm font-semibold text-ink">Antony Peter</p>
                <p className="text-xs text-muted">Full-Stack Software Engineer | AI Engineer | Cybersecurity Analyst</p>
              </div>
            </div>

            <p className="text-sm text-muted text-center">
              Building scalable digital products.
            </p>

            <div className="flex flex-wrap items-center gap-3 justify-center">
              {socials.map(({ icon: Icon, href, label, background, color }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  style={{ background, color }}
                  className="flex h-11 w-11 items-center justify-center rounded-full transition-transform duration-200 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg motion-reduce:transform-none"
                >
                  <Icon size={16} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="mt-10 border-t border-accent/20 pt-8 text-sm text-muted/70 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-muted">© 2026 Antony Peter. All rights reserved.</p>

            <div className="flex flex-wrap items-center gap-3 justify-center">
              {legalLinks.map(({ label, doc }) => (
                <button
                  key={doc}
                  onClick={() => setActiveDoc(doc)}
                  className="text-xs text-muted/70 transition-colors duration-200 hover:text-accent"
                >
                  {label}
                </button>
              ))}
            </div>

            <p className="text-xs text-muted/50">Kenya → Global</p>
          </div>
        </div>
      </footer>

      <LegalModal doc={activeDoc} onClose={() => setActiveDoc(null)} />
    </>
  )
}
