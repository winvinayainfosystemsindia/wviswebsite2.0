export interface JourneyPhase {
  phase: string
  period: string
  title: string
  description: string
  keyMilestones: string[]
  badge: string
}

export interface StoryJourneyContent {
  eyebrow: string
  heading: string
  subheading: string
  paragraphs: string[]
  highlight: string
  phases: JourneyPhase[]
}

export const storyJourney: StoryJourneyContent = {
  eyebrow: 'Our Evolution',
  heading: 'From Conventional Testing to an Inclusion-Led IT Powerhouse',
  subheading:
    'How a specialized software testing and analytics firm evolved into an internationally recognized accessibility and enterprise AI engineering partner.',
  paragraphs: [
    'WinVinaya InfoSystems began in rigorous enterprise territory: data analytics, Power BI and Tableau implementation, along with end-to-end software quality assurance — test automation, load testing, and cloud architecture.',
    'Accessibility testing was part of our early service offering. But over time, it stopped being "just another checklist" and became our core identity — high-precision engineering performed by assistive technology power users who understand accessibility from the inside.',
  ],
  highlight: 'That fundamental shift transformed a traditional software testing company into a globally certified, accessibility-first IT partner.',
  phases: [
    {
      phase: 'Phase 01',
      period: '2013 – 2015',
      title: 'Enterprise QA, BI & Analytics Roots',
      description:
        'Established by NIT Trichy software testing veteran Sivasankar Jayagopal, delivering high-stakes test automation, performance benchmarks, and Power BI dashboards for multinational enterprises.',
      keyMilestones: ['Enterprise Test Automation', 'Power BI & Tableau Practice', 'NIT Trichy Heritage'],
      badge: 'Foundation Era',
    },
    {
      phase: 'Phase 02',
      period: '2016 – 2020',
      title: 'The Lived-Experience Accessibility Standard',
      description:
        'Founded the WinVinaya Foundation to train Persons with Disabilities (PwDs). Integrated native screen reader specialists (NVDA, JAWS, VoiceOver) directly into corporate software audits.',
      keyMilestones: ['WinVinaya Foundation Founded', '50%+ PwD QA Team', 'WCAG 2.1 Audits Launched'],
      badge: 'Inclusion Pivot',
    },
    {
      phase: 'Phase 03',
      period: '2021 – Present',
      title: 'Agentic AI, Document Remediation & Global Scale',
      description:
        'Scaled to 50,000+ remediated enterprise documents, launched autonomous accessible AI agents, and established international compliance partnerships across US, UK, and European markets.',
      keyMilestones: ['Agentic AI Solutions', '50K+ Documents Fixed', 'EAA 2025 & WCAG 2.2 Ready'],
      badge: 'Global AI Era',
    },
  ],
}
