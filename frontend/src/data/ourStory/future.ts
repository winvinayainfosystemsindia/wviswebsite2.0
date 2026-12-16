export interface FuturePillar {
  title: string
  description: string
  target: string
  badge: string
}

export interface StoryFutureContent {
  eyebrow: string
  heading: string
  subheading: string
  paragraphs: string[]
  pillars: FuturePillar[]
  closingLine: string
}

export const storyFuture: StoryFutureContent = {
  eyebrow: "Where We're Headed",
  heading: 'The Next Decade: Autonomous AI, Global Mandates & Boundless Inclusion',
  subheading:
    'Our founding ethos remains unwavering: rigorous technical excellence built by people who understand accessibility firsthand. What scales is our global reach, cutting-edge AI architecture, and societal transformation.',
  paragraphs: [
    "We are still the same passionate team that founded WinVinaya in 2013 — mathematically rigorous, deeply empathetic, and guided by lived experience. Over the next decade, we are pioneering autonomous AI systems that remediate web defects in real-time, preparing global enterprises for European Accessibility Act (EAA 2025) enforcement, and scaling vocational training to tens of thousands of individuals with disabilities.",
  ],
  pillars: [
    {
      title: 'Agentic AI & Real-Time Remediation',
      description: 'Building self-healing UI architectures and inclusive multi-modal AI agents that proactively eliminate accessibility barriers before code deploys.',
      target: 'Sub-second Fixes',
      badge: 'Next-Gen Tech',
    },
    {
      title: 'Global Compliance & VPAT Leadership',
      description: 'Empowering Fortune 500 enterprises to achieve 100% WCAG 2.2 AAA, Section 508, and EAA 2025 compliance across global digital estates.',
      target: 'Zero Legal Risk',
      badge: 'Global Governance',
    },
    {
      title: 'Scaling NammAcademy to 50,000+ Learners',
      description: 'Expanding our inclusive digital academy with AI-assisted sign language generation and automated captioning across 12+ regional languages.',
      target: '50K+ Trained',
      badge: 'Social Impact',
    },
  ],
  closingLine: 'The mission hasn’t moved. Everything else keeps building around it.',
}
