export interface FoundationPillar {
  title: string
  subtitle: string
  description: string
  points: string[]
  badge: string
}

export interface StoryFoundationContent {
  eyebrow: string
  heading: string
  subheading: string
  paragraphs: string[]
  cta: { label: string; href: string }
  ctaCompany: { label: string; href: string }
  pillars: {
    corporate: FoundationPillar
    foundation: FoundationPillar
  }
  synergyStat: {
    value: string
    label: string
    description: string
  }
}

export const storyFoundation: StoryFoundationContent = {
  eyebrow: 'The Symbiotic Dual-Engine Architecture',
  heading: 'A Registered Charitable Trust, Baked Directly Into How We Build',
  subheading:
    'Our commercial consulting firm (WinVinaya InfoSystems) and our non-profit trust (WinVinaya Foundation) work in tandem to create unmatched technical quality and sustainable social mobility.',
  paragraphs: [
    'WinVinaya Foundation, co-founded alongside the company by Akila Sankar, is a registered 80G charitable trust that provides free, industry-grade skill training and job placement support for Persons with Disabilities (PwDs) in software development, accessibility QA, and banking/financial operations.',
    'The two organizations operate in complete synergy: candidates trained through the Foundation bring native lived experience with assistive technologies (screen readers, braille displays, switch controls) into commercial client audits. This is why our audits catch 100% of functional blockers that automated scanners and generic agencies miss.',
  ],
  cta: { label: 'Explore WinVinaya Foundation', href: '/about/winvinaya-foundation' },
  ctaCompany: { label: 'View Commercial Services', href: '/services' },
  pillars: {
    corporate: {
      title: 'WinVinaya InfoSystems',
      subtitle: 'Commercial IT Consulting & AI Engineering',
      description:
        'Delivering mission-critical enterprise accessibility audits, high-volume PDF/UA document remediation, accessible Power Platform solutions, and custom Agentic AI applications for global clients.',
      points: [
        'WCAG 2.1 & 2.2 AA/AAA Audits & VPATs',
        'Bulk Enterprise Document Remediation',
        'Custom Agentic AI & Inclusive Apps',
        'Strict SLA & Enterprise Security Conformance',
      ],
      badge: 'Commercial Enterprise Hub',
    },
    foundation: {
      title: 'WinVinaya Foundation',
      subtitle: 'Registered 80G Charitable Non-Profit Trust',
      description:
        'Empowering youth and professionals with disabilities through 100% free software engineering bootcamps, assistive technology mastery, corporate DEI workshops, and career placements.',
      points: [
        'Free Technical & QA Training for PwDs',
        'NammAcademy 24/7 Inclusive E-Learning',
        'Corporate Disability Sensitization (DAO & ISL)',
        'Direct Hiring Pipelines into Global Tech Firms',
      ],
      badge: 'Non-Profit Inclusion Engine',
    },
  },
  synergyStat: {
    value: '50%+',
    label: 'PwD Engineering Ratio',
    description: 'Over half of our accessibility QA team are native assistive technology power users.',
  },
}
