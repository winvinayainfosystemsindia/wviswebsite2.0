import type { ReactNode } from 'react'
import { alpha, styled } from '@mui/material/styles'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Grid from '@mui/material/Grid'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import FactCheckOutlinedIcon from '@mui/icons-material/FactCheckOutlined'
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined'
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined'
import BoltOutlinedIcon from '@mui/icons-material/BoltOutlined'
import SmartToyOutlinedIcon from '@mui/icons-material/SmartToyOutlined'
import TrendingUpOutlinedIcon from '@mui/icons-material/TrendingUpOutlined'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded'
import { Button, SectionHeading } from '../../components'
import { storyServices } from '../../data'

interface ServiceItem {
  id: string
  title: string
  category: string
  href: string
  description: string
  deliverables: string[]
  icon: ReactNode
  tone: 'primary' | 'accent' | 'secondary'
}

const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'accessibility-audit-testing',
    title: 'Accessibility Audits & Lived-Experience QA',
    category: 'Accessibility & Compliance',
    href: '/services/accessibility-audit-testing',
    description: 'Manual and assistive-tech testing across WCAG 2.1/2.2 AA & AAA, Section 508, and ADA Title III by native PwD engineers.',
    deliverables: ['VPAT / ACR Reports', 'JAWS & NVDA Audits', 'Prioritized Code Fixes'],
    icon: <FactCheckOutlinedIcon sx={{ fontSize: '1.5rem' }} />,
    tone: 'accent',
  },
  {
    id: 'document-accessibility-remediation',
    title: 'Document Accessibility & Remediation',
    category: 'Document Solutions',
    href: '/services/document-accessibility-remediation',
    description: 'High-volume PDF, Word, Excel, and PowerPoint remediation ensuring strict PDF/UA and WCAG tag tree conformance.',
    deliverables: ['PDF/UA Conformance', 'Screen Reader Tag Tree', 'Enterprise Bulk Batches'],
    icon: <DescriptionOutlinedIcon sx={{ fontSize: '1.5rem' }} />,
    tone: 'accent',
  },
  {
    id: 'corporate-training',
    title: 'Corporate Accessibility & DEI Training',
    category: 'Training & Enablement',
    href: '/services/corporate-training',
    description: 'Masterclasses and hands-on workshops for engineers, UX designers, and leadership on inclusive product lifecycles.',
    deliverables: ['Dev & Design Tracks', 'Live AT Demos', 'WCAG Certification Prep'],
    icon: <SchoolOutlinedIcon sx={{ fontSize: '1.5rem' }} />,
    tone: 'primary',
  },
  {
    id: 'microsoft-power-platform-solutions',
    title: 'Accessible Power Platform & Power BI',
    category: 'Enterprise Engineering',
    href: '/services/microsoft-power-platform-solutions',
    description: 'Certified accessible Power BI executive dashboards, automated Power Apps workflows, and universal UX design.',
    deliverables: ['Accessible Dashboards', 'Power Apps UX', 'Automated Workflows'],
    icon: <BoltOutlinedIcon sx={{ fontSize: '1.5rem' }} />,
    tone: 'primary',
  },
  {
    id: 'agentic-ai-custom-application-development',
    title: 'Agentic AI & Custom Application Development',
    category: 'Next-Gen AI & Tech',
    href: '/services/agentic-ai-custom-application-development',
    description: 'Multi-agent AI systems, scalable full-stack web platforms, and cloud applications built with native accessibility.',
    deliverables: ['Autonomous AI Agents', 'Inclusive Cloud & Web Apps', 'Secure API Architecture'],
    icon: <SmartToyOutlinedIcon sx={{ fontSize: '1.5rem' }} />,
    tone: 'primary',
  },
  {
    id: 'capacity-building-adoption',
    title: 'Capacity Building & Inclusion Governance',
    category: 'DEI & Social Sector',
    href: '/services/capacity-building-adoption',
    description: 'Strategic advisory, NGO capacity building, community LMS hosting, and ongoing digital accessibility compliance roadmaps.',
    deliverables: ['Governance Roadmaps', 'Community LMS Hosting', 'EAA 2025 Readiness'],
    icon: <TrendingUpOutlinedIcon sx={{ fontSize: '1.5rem' }} />,
    tone: 'secondary',
  },
]

const SectionWrapper = styled('section')(({ theme }) => ({
  position: 'relative',
  backgroundColor: theme.palette.mode === 'light' ? '#FFFFFF' : theme.palette.background.default,
  borderTop: `1px solid ${theme.palette.divider}`,
  borderBottom: `1px solid ${theme.palette.divider}`,
  padding: theme.spacing(9, 0),
  [theme.breakpoints.up('md')]: {
    padding: theme.spacing(13, 0),
  },
}))

const ServiceBentoCard = styled('a')<{ cardTone: 'primary' | 'accent' | 'secondary' }>(
  ({ theme, cardTone }) => {
    const colorMap = {
      primary: theme.palette.primary.main,
      accent: theme.palette.accent.main,
      secondary: theme.palette.secondary.main,
    }
    const targetColor = colorMap[cardTone]

    return {
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      height: '100%',
      padding: theme.spacing(3.5),
      borderRadius: 20,
      backgroundColor: theme.palette.mode === 'light' ? '#FFFFFF' : alpha(theme.palette.background.paper, 0.9),
      border: `1px solid ${theme.palette.divider}`,
      textDecoration: 'none',
      color: theme.palette.text.primary,
      position: 'relative',
      overflow: 'hidden',
      boxShadow: `0 4px 16px -2px ${alpha(theme.palette.text.primary, 0.03)}`,
      transition: theme.transitions.create(['border-color', 'box-shadow', 'transform']),
      '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '4px',
        backgroundColor: 'transparent',
        transition: theme.transitions.create(['background-color']),
      },
      '&:hover': {
        borderColor: alpha(targetColor, 0.5),
        boxShadow: `0 14px 32px -6px ${alpha(targetColor, 0.16)}`,
        transform: 'translateY(-4px)',
        '&::before': {
          backgroundColor: targetColor,
        },
        '& .arrow-icon': {
          transform: 'translateX(4px)',
          color: targetColor,
        },
        '& .explore-text': {
          color: targetColor,
        },
      },
      '&:focus-visible': {
        outline: `2px solid ${targetColor}`,
        outlineOffset: 2,
      },
      [theme.breakpoints.down('sm')]: {
        padding: theme.spacing(2.75),
      },
    }
  }
)

export const ServicesTodaySection = () => (
  <SectionWrapper aria-labelledby="services-today-heading">
    <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
      <Stack spacing={{ xs: 6, md: 8 }} sx={{ alignItems: 'center' }}>
        {/* Section Heading */}
        <SectionHeading
          headingId="services-today-heading"
          eyebrow={storyServices.eyebrow}
          heading={storyServices.heading}
          description={storyServices.intro}
          maxWidth={820}
        />

        {/* 6-Card Bento Grid */}
        <Grid container spacing={3} sx={{ width: '100%', alignItems: 'stretch' }}>
          {SERVICES_LIST.map((service) => (
            <Grid key={service.id} size={{ xs: 12, sm: 6, lg: 4 }} sx={{ display: 'flex' }}>
              <ServiceBentoCard href={service.href} cardTone={service.tone} aria-label={`View ${service.title}`}>
                <Stack spacing={2.5}>
                  {/* Top Header: Icon + Category Badge */}
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Box
                      sx={(theme) => ({
                        width: 44,
                        height: 44,
                        borderRadius: 2,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        bgcolor:
                          service.tone === 'accent'
                            ? alpha(theme.palette.accent.main, 0.12)
                            : alpha(theme.palette.primary.main, 0.12),
                        color:
                          service.tone === 'accent'
                            ? theme.palette.accent.main
                            : theme.palette.primary.main,
                        border: `1px solid ${
                          service.tone === 'accent'
                            ? alpha(theme.palette.accent.main, 0.25)
                            : alpha(theme.palette.primary.main, 0.25)
                        }`,
                      })}
                    >
                      {service.icon}
                    </Box>

                    <Box
                      sx={(theme) => ({
                        px: 1,
                        py: 0.35,
                        borderRadius: 1,
                        fontSize: '0.6875rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.04em',
                        bgcolor: alpha(theme.palette.text.primary, 0.05),
                        color: 'text.secondary',
                        border: `1px solid ${theme.palette.divider}`,
                      })}
                    >
                      {service.category}
                    </Box>
                  </Box>

                  {/* Title & Description */}
                  <Stack spacing={0.75}>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary', fontSize: '1.0625rem', lineHeight: 1.35 }}>
                      {service.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem', lineHeight: 1.65 }}>
                      {service.description}
                    </Typography>
                  </Stack>

                  {/* Deliverables Checklist */}
                  <Stack spacing={0.6} sx={{ pt: 1, borderTop: (theme) => `1px solid ${theme.palette.divider}` }}>
                    {service.deliverables.map((del, dIdx) => (
                      <Box key={dIdx} sx={{ display: 'flex', alignItems: 'center', gap: 0.85 }}>
                        <CheckCircleRoundedIcon
                          sx={(theme) => ({
                            fontSize: '0.875rem',
                            color:
                              service.tone === 'accent'
                                ? theme.palette.accent.main
                                : theme.palette.primary.main,
                            flexShrink: 0,
                          })}
                        />
                        <Typography variant="caption" sx={{ fontWeight: 600, color: 'text.primary', fontSize: '0.8125rem' }}>
                          {del}
                        </Typography>
                      </Box>
                    ))}
                  </Stack>
                </Stack>

                {/* Bottom Link */}
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    pt: 2,
                    mt: 2,
                    borderTop: (theme) => `1px solid ${theme.palette.divider}`,
                  }}
                >
                  <Typography
                    className="explore-text"
                    variant="caption"
                    sx={{ fontWeight: 700, fontSize: '0.8125rem', color: 'text.primary', transition: 'color 0.15s ease' }}
                  >
                    Explore Service Details
                  </Typography>
                  <ArrowForwardIcon
                    className="arrow-icon"
                    sx={{ fontSize: '1rem', color: 'text.secondary', transition: 'all 0.15s ease' }}
                  />
                </Box>
              </ServiceBentoCard>
            </Grid>
          ))}
        </Grid>

        {/* Closing Note Callout */}
        <Box
          sx={(theme) => ({
            width: '100%',
            p: 3,
            borderRadius: 18,
            bgcolor: alpha(theme.palette.primary.main, 0.04),
            border: `1px solid ${alpha(theme.palette.primary.main, 0.18)}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 2,
          })}
        >
          <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.9375rem', lineHeight: 1.7, maxWidth: 880 }}>
            {storyServices.closingNote}
          </Typography>
          <Button tone="primary" variant="contained" href="/services" endIcon={<ArrowForwardIcon />}>
            View All Services
          </Button>
        </Box>
      </Stack>
    </Container>
  </SectionWrapper>
)
