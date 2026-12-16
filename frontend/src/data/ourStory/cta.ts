export interface StoryCtaContent {
  eyebrow: string
  heading: string
  subheading: string
  primaryCta: { label: string; href: string }
  secondaryCta: { label: string; href: string }
  stats: { label: string; value: string }[]
}

export const storyCta: StoryCtaContent = {
  eyebrow: 'Join the Movement',
  heading: 'Meet the Minds & Mission Shaping the Future of Digital Inclusion',
  subheading:
    'Whether you need enterprise accessibility compliance, document remediation, custom AI development, or want to partner with WinVinaya Foundation to empower PwDs in tech — let’s build together.',
  primaryCta: { label: 'Meet Our Leadership & Team', href: '/about/our-team' },
  secondaryCta: { label: 'Explore WinVinaya Foundation', href: '/about/winvinaya-foundation' },
  stats: [
    { label: 'Years of Engineering', value: '13+' },
    { label: 'PwD Workforce Ratio', value: '50%+' },
    { label: 'Global Standard', value: '100% WCAG' },
  ],
}
