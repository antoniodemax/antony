export interface Project {
  id: string
  title: string
  industry: string
  tagline: string
  problem: string
  outcome: string
  stack: string[]
  color: string
  gradient: string
  // Top of the live homepage, 1440 × 810 (16:9). Projects without one go in the short list under the grid.
  image?: string
  liveUrl?: string
  caseStudyUrl?: string
  githubUrl?: string
  eventUrl?: string
  certificateUrl?: string
}

export const projects: Project[] = [
  {
    id: 'nimmi',
    image: '/projects/nimmi.webp',
    title: 'Nimmi',
    industry: 'HealthTech / AI (2nd Overall, "Where\'s my result?" Track — Claude Impact Lab: Health, Nov 2026)',
    tagline: 'Where\'s my result? Every lab test tracked from the doctor\'s order to the patient\'s phone.',
    problem:
      'A hospital front desk hears "Where\'s my result?" all day, but nobody at the desk can see where a lab test actually is, so patients wait, staff phone around, and tests that stall or drop out of the flow go unnoticed.',
    outcome:
      'Placed 2nd overall at the Claude Impact Lab: Health hackathon by Claude Community Kenya. Built with my team for a problem set by Guru Nanak Ramgarhia Sikh Hospital, Nairobi, Nimmi tracks each lab test through seven steps, from ordered and paid to verified and ready for the patient, and flags tests that are past their turnaround time or missing. Reception, nurses, doctors, the lab, accounts, pharmacy and patients each see only what their role needs, every view and refused attempt is written to an append-only access log, and a patient opens a result with a one-time code that is stored hashed and locks after five wrong attempts. It is a proof of concept on made-up patient data, with 220+ automated tests. I created the pitch deck we presented to the judges.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Clerk', 'Prisma', 'Neon Postgres', 'NVIDIA Nemotron', 'Vitest', 'Playwright', 'Vercel'],
    color: '#0EA5A4',
    gradient: 'from-teal-400/30 via-cyan-400/20 to-slate-400/30',
    liveUrl: 'https://nimmi-nanak.vercel.app/',
    githubUrl: 'https://github.com/simpleHacker0893/Nimmi-Front-desk-outreach',
  },
  {
    id: 'naya-health',
    image: '/projects/naya-health.webp',
    title: 'Naya Health',
    industry: 'HealthTech / Hospital Operations',
    tagline: 'Every lab test, accounted for.',
    problem:
      'Patients queue at reception to ask if their result is ready, reception phones the lab to find out, and a test that stalls stays unnoticed until a patient complains. Most hospital systems also let billing or pharmacy read clinical notes they have no reason to see.',
    outcome:
      'Naya Health takes our Nimmi hackathon build and turns it into a product any hospital can pilot. Each lab test moves through seven steps, from ordered and paid to verified and ready for the patient, and tests that run past their turnaround time or drop out of the flow are listed for staff without anyone asking. Reception, nurses, doctors, the lab, accounts, pharmacy and patients each get their own screen, opened on the question that role is asked most. Reception and accounts see only the step, never the value, because the server never sends it to them. Sensitive tests show as "Confidential test" outside the care team, and no admin role can read results. Every view, including refused attempts, is written to an access log whose sealed entries form a tamper-evident chain. Patients follow their own tests on a phone and open a released result with a one-time code. It runs on synthetic data only and is built as a light, installable web app for low-end Android phones on slow mobile data.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Clerk', 'Prisma', 'Neon Postgres', 'PWA', 'Vitest', 'Vercel'],
    color: '#0B6E79',
    gradient: 'from-teal-500/30 via-cyan-400/20 to-rose-400/30',
    liveUrl: 'https://nayahealth1.vercel.app/',
    githubUrl: 'https://github.com/antoniodemax/NayaHealth',
  },
  {
    id: 'opportunity-os',
    image: '/projects/opportunity-os.webp',
    title: 'Opportunity OS',
    industry: 'Careers / AI Agent',
    tagline: 'My personal job search agent, and I decide every application.',
    problem:
      'Job hunting from Kenya means checking many boards, reading every posting to see if it is open to someone in Nairobi, and guessing how well you fit. Most "remote" roles turn out to be US-only, and tools that auto-apply send applications in your name that you never checked.',
    outcome:
      'My personal agent that finds jobs in Kenya, East Africa and remote roles, ranks them against my profile and explains every match, while I decide every application. Each job gets a 0 to 100 fit score that shows which skills matched, which are missing and the line in the posting it came from. Eligibility is checked separately: a US-only remote role is marked not eligible, and a posting that does not say where applicants can live is marked unknown instead of guessed. There is no auto-apply. Accounts are isolated by Postgres row-level security, sessions use HttpOnly cookies with CSRF protection under a strict Content Security Policy, and every scraped description is treated as untrusted. About 1,900 backend tests and 190 frontend tests. The live demo runs the real frontend on sample data in the browser.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Python', 'FastAPI', 'SQLAlchemy', 'PostgreSQL', 'Docker', 'GitHub Actions', 'Vercel'],
    color: '#0F5E83',
    gradient: 'from-sky-500/30 via-cyan-300/20 to-slate-400/30',
    liveUrl: 'https://opportunityos-five.vercel.app/',
    githubUrl: 'https://github.com/antoniodemax/opportunityOS',
  },
  {
    id: 'venture-route',
    image: '/projects/venture-route.webp',
    title: 'Venture Route',
    industry: 'Venture Building / Neuro-Symbolic AI (4th Overall, 2nd in the MeTTa Track — SingularityNET × Omega × BASIX Hackathon, Oct 2026)',
    tagline: 'AI explains. MeTTa decides.',
    problem:
      'A founder with a startup idea knows BASIX has the people and resources they need, but those are scattered across profiles and records, so they end up guessing who is actually good, and an AI that "matches" people only gives a confident answer nobody can check.',
    outcome:
      'Placed 4th overall and 2nd in the MeTTa Track at the online SingularityNET × Omega × BASIX hackathon. Built in three days with Team ThisisAnfield (Simon Njuguna, Naomi Wangui and me), the app lets a founder describe an idea by typing or by speaking to Chloe, our voice assistant. Seven MeTTa rules on a Hyperon engine of 181 facts then pick the smallest credible team, plus reusable IP, a cohort and a partner through a four-hop partner chain, and show the facts behind each pick. A skill only counts when a confirmed credential or project proves it, and when the ecosystem can\'t deliver, the app names the gap and the next step instead of inventing a match. The AI model only turns the idea into a brief and explains the result; it never chooses anyone. The product also has sign-in, admin-confirmed credentials, bids only eligible builders can place, interview booking and a public Builder Showcase, backed by 1,100+ automated tests against the real MeTTa runtime with no mocks. I built the web app: the landing page, sign-in, the founder and builder dashboards, the Showcase and the mobile layout, so users can see on screen why something was recommended. I also added OpenRouter as a second model provider behind the engine\'s adapter.',
    stack: ['MeTTa', 'Hyperon', 'Python', 'FastAPI', 'React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Clerk', 'Neon Postgres', 'SQLModel', 'OpenRouter', 'PWA', 'Vercel', 'Render'],
    color: '#35418A',
    gradient: 'from-indigo-400/30 via-emerald-400/20 to-slate-400/30',
    liveUrl: 'https://basix-venture-route.vercel.app/',
    githubUrl: 'https://github.com/simpleHacker0893/basix-venture-route',
    eventUrl: 'https://basix.market/',
    certificateUrl: '/certificates/basix-metta-omega-hackathon-2026.pdf',
  },
  {
    id: 'smart-fundis',
    image: '/projects/smart-fundis.webp',
    title: 'Smart Fundis',
    industry: 'Marketplace / AI (Team project, GOMYCODE × NVIDIA "Come Build with AI" Hackathon, Sept 2026)',
    tagline: 'Kazi yako, sifa yako. Your work, your reputation.',
    problem:
      'Clients in Kenya can\'t easily tell a skilled fundi from an unskilled one, and skilled jua kali workers have no cheap, trusted way to prove what they can do.',
    outcome:
      'A verified-fundi marketplace for Kenya. Fundis prove their skills with a short phone video, NVIDIA AI checks the work step by step, and a human Expert gives the final approval. Built with my team at the GOMYCODE × NVIDIA "Come Build with AI" hackathon. A fundi records a real task, such as installing a 13A socket; NVIDIA Cosmos Reason 2 reviews the video against a skills rubric, and Nemotron writes clear feedback in English and Kiswahili. Approved work becomes a verified Badge on the fundi\'s public profile, where clients can find them. Trust is built in: the fundi shows a fresh handwritten code on camera so videos can\'t be reused, safety steps are never auto-passed, the AI can lower a verdict but never raise it, and consent is shown in English and Kiswahili before any upload.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Convex', 'Clerk', 'Vercel', 'NVIDIA Cosmos Reason 2', 'NVIDIA Nemotron', 'NVIDIA Brev', 'LangGraph', 'FastAPI', 'PWA'],
    color: '#76B900',
    gradient: 'from-lime-400/30 via-green-400/20 to-slate-400/30',
    liveUrl: 'https://smart-fundis.vercel.app',
    githubUrl: 'https://github.com/simpleHacker0893/smart-fundis',
    certificateUrl: '/certificates/gomycode-come-build-with-ai-2026.pdf',
  },
  {
    id: 'elimu-mtaani',
    image: '/projects/elimu-mtaani.webp',
    title: 'Elimu Mtaani',
    industry: 'EdTech / AI (1st Place, Claude Hackathon)',
    tagline: 'AI-assisted lesson planning and self-directed learning for Kenyan CBC classrooms',
    problem:
      'Kenyan teachers spend hours turning curriculum documents into term plans, daily lessons, quizzes and classroom activities, while students have no safe way to explore topics on their own.',
    outcome:
      'Led development of the first-place Claude Hackathon entry, a platform that turns one curriculum source into a full term timetable, narrated slide lessons, quizzes, classroom games and an AI tutor chat, with role-based teacher and student experiences and no learner data stored.',
    stack: ['Next.js', 'TypeScript', 'Convex', 'Clerk', 'Anthropic Claude API', 'Tailwind CSS', 'Playwright'],
    color: '#F59E0B',
    gradient: 'from-amber-400/30 via-orange-400/20 to-slate-400/30',
    githubUrl: 'https://github.com/jarviswuod/elimuMtaani',
  },
  {
    id: 'kada-ya-moko',
    image: '/projects/kada-ya-moko.webp',
    title: 'Kada Ya Moko',
    industry: 'Developer Tools / AI (4th Overall, 2nd Everyday Track — Claude Hackathon)',
    tagline: 'An AI coworker that sits in the middle of a developer\'s tools and holds the context',
    problem:
      'Developers live with the six tab problem — Slack, GitHub, Gmail, Calendar, the terminal and an AI chat all open at once, context copied between them by hand, the same situation re-explained to every tool, and nothing in the middle that knows what needs to happen next.',
    outcome:
      'Placed 4th overall and 2nd in the Everyday Track at the Claude Hackathon in Nairobi. Built with a team of five, an AI coworker that works across a developer\'s tools while holding one shared context: it pulls open GitHub issues, triages them and posts the summary straight into Slack. Behind it sits an orchestration layer where a manager keeps the broader plan and routes each task to a different model based on the effort it actually needs, rather than applying the same intelligence to everything.',
    stack: ['React', 'TypeScript', 'Anthropic Claude API', 'Multi-model orchestration', 'GitHub API', 'Slack API', 'Tailwind CSS', 'Vercel'],
    color: '#38BDF8',
    gradient: 'from-sky-400/30 via-cyan-400/20 to-slate-400/30',
    liveUrl: 'https://kada-ya-moko.vercel.app/',
  },
  {
    id: 'njuguna-njenga',
    image: '/projects/njuguna-njenga.webp',
    title: "Njuguna's Portfolio",
    industry: 'Personal Brand / Portfolio',
    tagline: 'A portfolio for a senior AI engineer that shows his systems part by part',
    problem:
      'A senior AI engineer and technical architect with ten years of work behind him needed a site that lets clients and recruiters see what he has built, and how his systems fit together, without reading a long CV.',
    outcome:
      'A fast portfolio site that opens with his headline numbers, lists six live products with their links and code, and explains his client work for the UN World Food Programme through a before-and-after system diagram visitors can click through. Pages are pre-rendered to plain HTML so search engines read every word, and the site can be installed on a phone like an app.',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Motion', 'React Router', 'PWA', 'Vercel'],
    color: '#D97706',
    gradient: 'from-amber-500/30 via-orange-400/20 to-slate-400/30',
    liveUrl: 'https://njuguna-njenga.vercel.app/',
    githubUrl: 'https://github.com/antoniodemax/njuguna-njenga',
  },
  {
    id: 'sokowise',
    image: '/projects/sokowise.webp',
    title: 'SokoWise',
    industry: 'Fintech / SMB Operations',
    tagline: 'Simple business management for Kenyan small businesses',
    problem:
      'Kenyan shop owners, food stalls and small retailers run on cash, M-Pesa and customer credit at once, yet most bookkeeping tools are foreign templates with the currency swapped, so sales, stock, debts and expenses end up in notebooks and memory.',
    outcome:
      'A mobile-first PWA where a sale can be split across cash, M-Pesa and credit, stock and customer debts are tracked automatically, M-Pesa confirmation SMSs can be shared straight into the app and matched to sales, supplier receipts are photographed and turned into restocks, and an assistant answers questions about the business in English or Swahili from the owner\'s own records.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'TanStack Query', 'FastAPI', 'PostgreSQL', 'PWA', 'Render'],
    color: '#0B6E4F',
    gradient: 'from-emerald-500/30 via-teal-400/20 to-slate-400/30',
    liveUrl: 'https://sokowise-staging.vercel.app/',
  },
  {
    id: 'pos-supermarket',
    image: '/projects/pos-supermarket.webp',
    title: 'POS Supermarket System',
    industry: 'Retail / Point-of-Sale',
    tagline: 'Streamlining supermarket operations with a full-stack POS',
    problem: 'A full-stack point-of-sale system for managing sales, products, inventory, and day-to-day supermarket operations.',
    outcome: 'A robust POS system that manages sales, inventory, and customer transactions efficiently, improving operational accuracy and speed.',
    stack: ['PHP', 'PostgreSQL', 'Blade', 'Tailwind CSS', 'TypeScript'],
    color: '#10B981',
    gradient: 'from-emerald-400/30 via-green-400/20 to-slate-400/30',
    githubUrl: 'https://github.com/flavian-jumba/POS-supermarket',
  },
  {
    id: 'crevia',
    image: '/projects/crevia.webp',
    title: 'Crevia',
    industry: 'B2B SaaS / Creative Economy',
    tagline: 'A brand studio building premium websites and digital platforms for Africa’s ambitious brands, with a community for founders',
    problem:
      'Creative agencies and independent consultants lacked a unified platform to manage contracts, invoicing, client communication, and compliance — relying on fragmented, expensive tools.',
    outcome:
      'Full-stack SaaS with real-time workspaces, cryptographic e-signatures, AI-assisted deal structuring, and white-label client portals.',
    stack: ['React', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS', 'Framer Motion'],
    color: '#D4AF37',
    gradient: 'from-amber-400/30 via-yellow-400/20 to-stone-400/30',
    liveUrl: 'https://www.crevia.app/',
  },
  {
    id: 'millux',
    image: '/projects/millux.webp',
    title: 'Millux Collections',
    industry: 'E-Commerce / Fashion & Luxury',
    tagline: 'A premium digital storefront for a luxury fashion brand',
    problem:
      'A luxury fashion brand needed a high-end online presence that matched the prestige of its physical collections — fast, elegant, and built to convert discerning shoppers.',
    outcome:
      'Delivered a sleek, performance-optimized e-commerce experience with smooth product browsing, a refined UI, and a checkout flow designed to reduce friction and drive sales.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    color: '#8B5CF6',
    gradient: 'from-violet-400/30 via-purple-400/20 to-slate-400/30',
    liveUrl: 'https://milluxcollections.vercel.app/',
  },

  {
    id: 'underwrld',
    image: '/projects/underwrld.webp',
    title: 'UNDERWRLD',
    industry: 'Music Production / Creative Studio',
    tagline: 'A bold digital home for an underground music production studio',
    problem:
      'A music production studio with a growing catalogue needed a website that matched its underground identity, showcased its services and releases, and let artists request sessions without the team chasing emails.',
    outcome:
      'A high-impact marketing site with a Spotify-linked catalogue and session-request form, plus a Google-secured admin dashboard for reviewing and managing every inquiry.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel Functions', 'Upstash Redis'],
    color: '#EF4444',
    gradient: 'from-red-500/30 via-rose-400/20 to-slate-400/30',
    liveUrl: 'https://underwrld.vercel.app/',
    githubUrl: 'https://github.com/antoniodemax/underwrld',
  },

  {
    id: 'simply-feminine-network',
    image: '/projects/simply-feminine-network.webp',
    title: 'Simply Feminine Network',
    industry: 'NGO / Women Empowerment',
    tagline: 'Empowering women, advocating for social causes, and uplifting vulnerable communities through mentorship, health campaigns, and charitable outreach.',
    problem: 'The organization needed a digital presence to amplify its mission, showcase initiatives, and facilitate outreach and donations.',
    outcome: 'A responsive website that highlights programs, impact stories, and enables community engagement and support.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    color: '#EC4899',
    gradient: 'from-rose-400/30 via-pink-400/20 to-slate-400/30',
    liveUrl: 'https://simplyfemininenetwork-42vf.vercel.app/',
    githubUrl: 'https://github.com/antoniodemax/simplyfemininenetwork'
  }
]
