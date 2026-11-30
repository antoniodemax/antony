export interface Rate {
  service: string
  detail: string
  /** Amount in Kenyan shillings, already formatted. */
  kes: string
  /** True when the amount is a starting price rather than a fixed one. */
  from?: boolean
  /** Billing unit for fixed rates, e.g. "hour". */
  per?: string
}

export interface RateGroup {
  label: string
  rates: Rate[]
}

export const rateCard: RateGroup[] = [
  {
    label: 'Learn',
    rates: [
      { service: '1-on-1 AI & tech training', detail: 'Practical sessions on the tools you need', kes: '2,500', per: 'hour' },
      { service: 'Team AI workshop', detail: 'Half day, up to 10 people', kes: '25,000' },
    ],
  },
  {
    label: 'Build',
    rates: [
      { service: 'Basic website', detail: 'For individuals, startups and small businesses', kes: '30,000', from: true },
      { service: 'AI integration', detail: 'AI features and automation in your workflow', kes: '60,000', from: true },
      { service: 'Backend & APIs', detail: 'Databases, authentication, business logic', kes: '90,000', from: true },
      { service: 'Custom web app', detail: 'Built around how your business works', kes: '150,000', from: true },
    ],
  },
  {
    label: 'Advise & secure',
    rates: [
      { service: 'Tech consulting', detail: 'Architecture, tools and product decisions', kes: '4,000', per: 'hour' },
      { service: 'Security assessment', detail: 'Find and fix the weak points in your system', kes: '50,000', from: true },
    ],
  },
]
