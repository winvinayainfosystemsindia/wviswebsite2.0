export interface StoryProofItem {
  id: string
  title: string
  category: string
  partner?: string
  description: string
  impactMetric: string
  impactLabel: string
  tags: string[]
}

export interface StoryProofContent {
  eyebrow: string
  heading: string
  subheading: string
  items: StoryProofItem[]
}

export const storyProof: StoryProofContent = {
  eyebrow: 'Proof in Practice',
  heading: 'Groundbreaking Initiatives Grounded in Real Impact',
  subheading:
    'Our social and technological innovations have been tested, proven, and recognized in partnership with world-class enterprises and global non-profits.',
  items: [
    {
      id: 'namm-academy',
      title: 'NammAcademy Inclusive E-Learning',
      category: 'Digital Education Platform',
      partner: 'WinVinaya Proprietary',
      description:
        'A 100% accessible, multi-lingual digital academy designed from the ground up for deaf, hard of hearing, visually impaired, and neurodivergent learners — delivering vocational IT, soft skills, and entrepreneurship tracks.',
      impactMetric: '10,000+',
      impactLabel: 'Active Course Hours Delivered',
      tags: ['Screen Reader Ready', 'Sign Language Integrated', '24/7 Cloud Access'],
    },
    {
      id: 'ai-capacity-building',
      title: 'GenAI Capacity Building for Social Sector',
      category: 'NGO Technology Empowerment',
      partner: 'Social Venture Partners (SVP) Bengaluru',
      description:
        'Delivered intensive GenAI enablement and prompt engineering masterclasses for non-profit leaders, including a specialized Train-the-Trainer program with VAANI Deaf Children\'s Foundation to accelerate impact storytelling and fundraising.',
      impactMetric: '40+',
      impactLabel: 'NGO Leadership Teams Trained',
      tags: ['Prompt Engineering', 'Grant Writing AI', 'Train-the-Trainer'],
    },
    {
      id: 'force-for-good',
      title: 'Experiential Coding with JPMorgan Chase',
      category: 'Assistive Tech Innovation',
      partner: 'JPMorgan Chase "Force for Good"',
      description:
        'Collaborated with JPMorgan Chase technologists to engineer an experimental multi-modal code learning sandbox, enabling blind and low-vision students to learn Python, logic, and data structures through tactile and audio cues.',
      impactMetric: '100%',
      impactLabel: 'Accessible Code Sandbox',
      tags: ['Tactile Logic', 'Audio IDE Emulation', 'Open Source Tech'],
    },
  ],
}
