export interface Service {
  id: string
  title: string
  description: string
  features: string[]
  timeline: string
  timelineNote?: string
  recommended?: boolean
}

export const services: Service[] = [
  {
    id: 'basic-websites',
    title: 'Basic Websites',
    description: 'Professional, responsive websites for individuals, startups, and small businesses.',
    features: [],
    timeline: '',
    recommended: false,
  },
  {
    id: 'backend-development',
    title: 'Backend Development',
    description: 'Secure APIs, databases, authentication, business logic, and reliable backend systems.',
    features: [],
    timeline: '',
    recommended: false,
  },
  {
    id: 'custom-web-development',
    title: 'Custom Web Development',
    description: 'Purpose-built web applications tailored to specific business requirements and workflows.',
    features: [],
    timeline: '',
    recommended: false,
  },
  {
    id: 'cybersecurity-services',
    title: 'Cybersecurity Services',
    description: 'Threat analysis, system safeguards, network defense, resource security, and other cybersecurity services.',
    features: [],
    timeline: '',
    recommended: false,
  },
  {
    id: 'ai-integrations',
    title: 'AI Integrations',
    description: 'Practical AI capabilities integrated into applications and workflows to automate processes and create smarter experiences.',
    features: [],
    timeline: '',
    recommended: false,
  },
  {
    id: 'ai-tech-training',
    title: 'AI & Tech Training',
    description: 'Practical one-on-one sessions and team workshops on using AI and modern tech tools in everyday work.',
    features: [],
    timeline: '',
    recommended: false,
  },
  {
    id: 'technology-consulting',
    title: 'Technology Consulting',
    description: 'Technical guidance covering architecture, technology decisions, product development, and digital solutions.',
    features: [],
    timeline: '',
    recommended: false,
  },
]