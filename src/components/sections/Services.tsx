import { motion } from 'framer-motion'
import { Check, Clock, FileText } from 'lucide-react'
import SectionHeader from '../ui/SectionHeader'
import { services } from '../../data/services'

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const hasTimeline = !!service.timeline;
  const hasFeatures = !!service.features && service.features.length > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: 'easeOut' }}
      className="group relative flex h-full flex-col rounded-[2rem] glass-surface overflow-hidden transition-transform duration-500 hover:-translate-y-2 hover:border-accent/30"
    >
      <div className="absolute left-0 top-0 h-16 w-2 rounded-tr-full bg-accent/80" />

      <div className="flex flex-col flex-1 p-8 gap-6 z-10 relative">
        <div className="space-y-3">
          <h3 className="text-2xl font-semibold text-white tracking-[-0.03em] group-hover:text-accent transition-colors duration-300">
            {service.title}
          </h3>
          <p className="text-sm text-muted leading-relaxed min-h-[3.5rem]">{service.description}</p>
        </div>

        {hasTimeline && (
          <div className="inline-flex items-center gap-3 rounded-[1.5rem] border border-accent/15 bg-accent/10 px-4 py-3">
            <Clock size={16} className="text-accent" />
            <div>
              <p className="text-sm font-semibold text-accent">{service.timeline}</p>
              {service.timelineNote ? (
                <p className="text-xs text-muted mt-1 leading-relaxed">{service.timelineNote}</p>
              ) : null}
            </div>
          </div>
        )}

        {hasFeatures && (
          <ul className="space-y-3 flex-1">
            {service.features.map(feature => (
              <li key={feature} className="flex items-start gap-3">
                <div className="mt-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent/10 border border-accent/20">
                  <Check size={10} className="text-accent" />
                </div>
                <span className="text-sm text-muted leading-relaxed">{feature}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.div>
  )
}

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <SectionHeader
            label="Services"
            title="Our Services"
            description="We offer a range of services to help you build modern, secure, and scalable digital products."
          />
        </div>

        <div className="mb-8 rounded-[2rem] glass-surface px-6 py-6 sm:px-8 sm:py-8">
          <div className="max-w-4xl mx-auto">
            <p className="text-xs uppercase tracking-[0.35em] text-accent font-semibold">Our Approach</p>
            <p className="mt-4 text-base sm:text-lg text-white/90 leading-relaxed max-w-3xl">
              We focus on understanding your needs and delivering tailored solutions that meet your goals.
            </p>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4 items-stretch">
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-10 max-w-3xl mx-auto text-center"
        >
          {/* Prices are kept off the page: the rate card opens as a PDF in a new tab. */}
          <a
            href="/rate-card.pdf"
            target="_blank"
            rel="noopener"
            className="btn btn-secondary btn-sm gap-2"
          >
            <FileText size={16} aria-hidden="true" />
            View rate card
          </a>
          <p className="mt-6 text-sm text-muted/60 leading-relaxed">
            Need something beyond these services? Custom software solutions are quoted individually based on your requirements.{' '}
            <a
              href="#contact"
              onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
              className="text-accent font-semibold hover:text-white"
            >
              Book a consultation
            </a>.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
