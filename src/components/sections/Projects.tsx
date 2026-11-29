import { useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, ArrowRight, GitBranch, Award } from 'lucide-react'
import SectionHeader from '../ui/SectionHeader'
import ProjectModal from '../ui/ProjectModal'
import { projects, type Project } from '../../data/projects'
import { awards } from '../../data/awards'

// Projects with a homepage screenshot get a large card; the rest go in a short list underneath.
const shown = projects.filter(p => p.image)
const listed = projects.filter(p => !p.image)

/** "nimmi-nanak.vercel.app" from the live URL, shown in the bar above the screenshot. */
function domainOf(url?: string) {
  if (!url) return null
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return null
  }
}

/** "2nd Overall" for hackathon entries that placed; nothing for the rest. */
function placementOf(id: string) {
  const position = awards.find(a => a.id === id)?.position
  if (!position || position === 'Participant') return null
  return position.split(' · ')[0]
}

const linkClass =
  'inline-flex items-center gap-1.5 rounded-full border border-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors duration-200 hover:border-accent/40 hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/60'

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-shrink-0 flex-wrap items-center gap-2">
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={e => e.stopPropagation()}
          aria-label={`Open ${project.title} live (opens in a new tab)`}
          className={linkClass}
        >
          <ExternalLink size={12} />
          Open site
        </a>
      )}
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={e => e.stopPropagation()}
          aria-label={`View ${project.title} on GitHub (opens in a new tab)`}
          className={linkClass}
        >
          <GitBranch size={12} />
          Code
        </a>
      )}
    </div>
  )
}

interface CardProps {
  project: Project
  // 'lead' is the full-width opener. 'wide' closes the grid when a card would otherwise sit alone on the last row:
  // it takes the full width with the screenshot beside the text.
  size?: 'lead' | 'wide' | 'regular'
  onOpen: (project: Project) => void
}

function ProjectCard({ project, size = 'regular', onOpen }: CardProps) {
  const lead = size === 'lead'
  const wide = size === 'wide'
  const domain = domainOf(project.liveUrl)
  const placement = placementOf(project.id)

  return (
    <article
      onClick={() => onOpen(project)}
      className={`group cursor-pointer ${lead ? 'lg:col-span-2' : ''} ${
        wide ? 'lg:col-span-2 lg:grid lg:grid-cols-[3fr_2fr] lg:items-center lg:gap-12' : ''
      }`}
    >
      {/* The screenshot sits in a plain window frame: address on the left, hackathon result on the right. */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-surface transition-colors duration-300 group-hover:border-accent/40">
        <div className="flex h-10 items-center justify-between gap-4 border-b border-white/[0.07] px-4">
          <span className="flex min-w-0 items-center gap-2 text-xs text-white/50">
            <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" aria-hidden="true" />
            <span className="truncate">{domain ?? project.title}</span>
          </span>
          {placement && (
            <span className="inline-flex flex-shrink-0 items-center gap-1.5 text-xs font-semibold text-accent">
              <Award size={12} aria-hidden="true" />
              {placement}
            </span>
          )}
        </div>
        <div className="aspect-[16/9] overflow-hidden bg-bg">
          <img
            src={project.image}
            alt={`${project.title} homepage`}
            width={1440}
            height={810}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transform-none"
          />
        </div>
      </div>

      <div
        className={`mt-5 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-8 ${
          wide ? 'lg:mt-0 lg:flex-col lg:justify-start lg:gap-5' : ''
        }`}
      >
        <div className="min-w-0">
          <h3
            className={`font-semibold tracking-[-0.02em] text-white ${lead || wide ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'}`}
          >
            <button
              type="button"
              onClick={e => {
                e.stopPropagation()
                onOpen(project)
              }}
              aria-label={`View full details for ${project.title}`}
              className="rounded text-left transition-colors duration-200 group-hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
            >
              {project.title}
            </button>
          </h3>
          <p className={`mt-1.5 max-w-[60ch] leading-relaxed text-muted ${lead || wide ? 'text-base' : 'text-sm'}`}>
            {project.tagline}
          </p>
        </div>
        <ProjectLinks project={project} />
      </div>
    </article>
  )
}

export default function Projects() {
  const [active, setActive] = useState<Project | null>(null)

  return (
    <section id="work" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-16">
          <SectionHeader
            label="Featured Work"
            title="Products built with intention"
            description="Real products built and shipped. Select one to read how it was built."
            align="left"
          />
          <motion.a
            href="#contact"
            onClick={e => {
              e.preventDefault()
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
            }}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="inline-flex items-center gap-2 text-sm font-semibold text-accent uppercase tracking-[0.35em] transition-colors duration-200 hover:text-white"
          >
            Start a project <ArrowRight size={14} />
          </motion.a>
        </div>

        <div className="grid gap-x-8 gap-y-16 lg:grid-cols-2">
          {shown.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              size={i === 0 ? 'lead' : i === shown.length - 1 && shown.length % 2 === 0 ? 'wide' : 'regular'}
              onOpen={setActive}
            />
          ))}
        </div>

        {listed.length > 0 && (
          <div className="mt-20">
            <h3 className="text-sm font-semibold text-white/70">More work, without a public site</h3>
            <ul className="mt-4 divide-y divide-white/[0.07] border-y border-white/[0.07]">
              {listed.map(project => (
                <li
                  key={project.id}
                  className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8"
                >
                  <div className="min-w-0">
                    <button
                      type="button"
                      onClick={() => setActive(project)}
                      aria-label={`View full details for ${project.title}`}
                      className="rounded text-left text-lg font-semibold text-white transition-colors duration-200 hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
                    >
                      {project.title}
                      {placementOf(project.id) && (
                        <span className="ml-3 inline-flex items-center gap-1.5 align-middle text-xs font-semibold text-accent">
                          <Award size={12} aria-hidden="true" />
                          {placementOf(project.id)}
                        </span>
                      )}
                    </button>
                    <p className="mt-1 max-w-[70ch] text-sm leading-relaxed text-muted">{project.tagline}</p>
                  </div>
                  <ProjectLinks project={project} />
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  )
}
