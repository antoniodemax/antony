import { motion } from 'framer-motion'
import { Download } from 'lucide-react'
import SectionHeader from '../ui/SectionHeader'
import { rateCard, type Rate } from '../../data/rateCard'

function RateRow({ rate }: { rate: Rate }) {
  return (
    <li className="flex items-center justify-between gap-6 border-b border-white/[0.07] py-5 last:border-b-0">
      <div className="min-w-0">
        <p className="text-base sm:text-lg font-semibold text-white tracking-[-0.02em]">{rate.service}</p>
        <p className="mt-1 text-sm text-muted leading-relaxed">{rate.detail}</p>
      </div>
      <p className="shrink-0 text-right whitespace-nowrap">
        <span className="text-xs uppercase tracking-[0.12em] text-muted/70">{rate.from ? 'from KES' : 'KES'}</span>{' '}
        <span className="text-xl sm:text-2xl font-bold text-white tracking-tight tabular-nums">{rate.kes}</span>
        {rate.per && <span className="text-xs text-muted/70"> / {rate.per}</span>}
      </p>
    </li>
  )
}

export default function RateCard() {
  return (
    <section id="rates" className="py-24 md:py-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <SectionHeader
            label="Rates"
            title="Rate Card"
            description="Starting prices in Kenyan shillings, for individuals and businesses."
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="rounded-[2rem] glass-surface px-6 py-8 sm:px-10 sm:py-10"
        >
          {rateCard.map((group, i) => (
            <div key={group.label} className={i > 0 ? 'mt-8' : undefined}>
              <h3 className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.35em] text-accent">
                {group.label}
                <span className="h-px flex-1 bg-white/[0.07]" />
              </h3>
              <ul>
                {group.rates.map(rate => (
                  <RateRow key={rate.service} rate={rate} />
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        <div className="mt-8 flex flex-col items-center gap-6 text-center">
          <p className="max-w-2xl text-sm text-muted/60 leading-relaxed">
            Prices are starting points. Your final quote depends on the scope of the work.
          </p>
          <a href="/rate-card.png" download="antony-peter-rate-card.png" className="btn btn-secondary btn-sm gap-2">
            <Download size={16} aria-hidden="true" />
            Download rate card
          </a>
        </div>
      </div>
    </section>
  )
}
