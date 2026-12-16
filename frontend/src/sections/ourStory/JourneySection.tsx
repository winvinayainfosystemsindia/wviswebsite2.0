import { useState } from 'react'
import { alpha, styled } from '@mui/material/styles'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Grid from '@mui/material/Grid'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded'
import AutoGraphRoundedIcon from '@mui/icons-material/AutoGraphRounded'
import FormatQuoteRoundedIcon from '@mui/icons-material/FormatQuoteRounded'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import { SectionHeading } from '../../components'
import { storyJourney } from '../../data'

const SectionWrapper = styled('section')(({ theme }) => ({
  position: 'relative',
  backgroundColor: theme.palette.mode === 'light' ? '#FFFFFF' : theme.palette.background.default,
  borderTop: `1px solid ${theme.palette.divider}`,
  borderBottom: `1px solid ${theme.palette.divider}`,
  padding: theme.spacing(9, 0),
  [theme.breakpoints.up('md')]: {
    padding: theme.spacing(13, 0),
  },
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    right: '15%',
    width: '450px',
    height: '450px',
    background: `radial-gradient(circle, ${alpha(theme.palette.primary.main, 0.04)} 0%, transparent 70%)`,
    pointerEvents: 'none',
  },
}))

const PhaseCard = styled('button')<{ active: boolean; phaseIndex: number }>(
  ({ theme, active, phaseIndex }) => {
    const colors = [
      theme.palette.primary.main,
      theme.palette.accent.main,
      theme.palette.secondary.main,
    ]
    const activeColor = colors[phaseIndex % colors.length]

    return {
      width: '100%',
      textAlign: 'left',
      padding: theme.spacing(3),
      borderRadius: 18,
      border: active ? `2px solid ${activeColor}` : `1px solid ${theme.palette.divider}`,
      backgroundColor: active
        ? theme.palette.mode === 'light'
          ? '#FFFFFF'
          : alpha(theme.palette.background.paper, 0.95)
        : theme.palette.mode === 'light'
          ? alpha('#FFFFFF', 0.6)
          : alpha(theme.palette.background.paper, 0.4),
      boxShadow: active
        ? `0 12px 32px -8px ${alpha(activeColor, 0.22)}`
        : `0 4px 14px ${alpha(theme.palette.text.primary, 0.02)}`,
      cursor: 'pointer',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      gap: theme.spacing(2),
      transition: theme.transitions.create(['all']),
      position: 'relative',
      overflow: 'hidden',
      '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '4px',
        backgroundColor: active ? activeColor : 'transparent',
      },
      '&:hover': {
        backgroundColor: theme.palette.mode === 'light' ? '#FFFFFF' : theme.palette.background.paper,
        borderColor: active ? activeColor : alpha(activeColor, 0.5),
        transform: 'translateY(-3px)',
      },
      '&:focus-visible': {
        outline: `2px solid ${activeColor}`,
        outlineOffset: 2,
      },
    }
  }
)

const HighlightShelf = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(2),
  padding: theme.spacing(3, 3.5),
  borderRadius: 18,
  backgroundColor: alpha(theme.palette.accent.main, 0.07),
  border: `1px solid ${alpha(theme.palette.accent.main, 0.2)}`,
  [theme.breakpoints.down('sm')]: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    padding: theme.spacing(2.5),
  },
}))

export const JourneySection = () => {
  const [activePhaseIdx, setActivePhaseIdx] = useState<number>(1) // Default to Phase 2 (Inclusion pivot)

  return (
    <SectionWrapper aria-labelledby="journey-heading">
      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
        <Stack spacing={{ xs: 6, md: 8 }} sx={{ alignItems: 'center' }}>
          {/* Section Heading */}
          <SectionHeading
            headingId="journey-heading"
            eyebrow={storyJourney.eyebrow}
            heading={storyJourney.heading}
            description={storyJourney.subheading}
            maxWidth={840}
          />

          {/* 3-Phase Interactive Grid */}
          <Grid container spacing={3} sx={{ width: '100%', alignItems: 'stretch' }}>
            {storyJourney.phases.map((phase, idx) => {
              const isActive = idx === activePhaseIdx

              return (
                <Grid key={idx} size={{ xs: 12, md: 4 }} sx={{ display: 'flex' }}>
                  <PhaseCard
                    type="button"
                    active={isActive}
                    phaseIndex={idx}
                    onClick={() => setActivePhaseIdx(idx)}
                    aria-label={`View ${phase.phase} details`}
                  >
                    <Stack spacing={2}>
                      {/* Top Phase Header & Era Badge */}
                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <AutoGraphRoundedIcon
                            sx={(theme) => ({
                              fontSize: '1.25rem',
                              color:
                                idx === 0
                                  ? theme.palette.primary.main
                                  : idx === 1
                                    ? theme.palette.accent.main
                                    : theme.palette.secondary.main,
                            })}
                          />
                          <Typography variant="caption" sx={{ fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'text.secondary' }}>
                            {phase.phase}
                          </Typography>
                        </Box>

                        <Box
                          sx={(theme) => ({
                            px: 1.1,
                            py: 0.35,
                            borderRadius: 1,
                            fontSize: '0.71875rem',
                            fontWeight: 700,
                            bgcolor: alpha(theme.palette.text.primary, 0.05),
                            color: 'text.secondary',
                            border: `1px solid ${theme.palette.divider}`,
                          })}
                        >
                          {phase.period}
                        </Box>
                      </Box>

                      {/* Phase Title */}
                      <Typography variant="h5" sx={{ fontWeight: 700, color: 'text.primary', fontSize: '1.25rem', lineHeight: 1.3 }}>
                        {phase.title}
                      </Typography>

                      {/* Description */}
                      <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem', lineHeight: 1.65 }}>
                        {phase.description}
                      </Typography>
                    </Stack>

                    {/* Milestones Checklist */}
                    <Stack spacing={0.85} sx={{ pt: 1.5, borderTop: (theme) => `1px solid ${theme.palette.divider}` }}>
                      {phase.keyMilestones.map((m, mIdx) => (
                        <Box key={mIdx} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <CheckCircleRoundedIcon
                            sx={(theme) => ({
                              fontSize: '0.9375rem',
                              color:
                                idx === 0
                                  ? theme.palette.primary.main
                                  : idx === 1
                                    ? theme.palette.accent.main
                                    : theme.palette.secondary.main,
                              flexShrink: 0,
                            })}
                          />
                          <Typography variant="caption" sx={{ fontWeight: 600, color: 'text.primary', fontSize: '0.8125rem' }}>
                            {m}
                          </Typography>
                        </Box>
                      ))}
                    </Stack>
                  </PhaseCard>
                </Grid>
              )
            })}
          </Grid>

          {/* Golden Core Thesis Quote Shelf */}
          <HighlightShelf sx={{ width: '100%' }}>
            <Box
              sx={(theme) => ({
                width: 44,
                height: 44,
                borderRadius: 2,
                bgcolor: alpha(theme.palette.accent.main, 0.15),
                color: theme.palette.accent.main,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              })}
            >
              <FormatQuoteRoundedIcon sx={{ fontSize: '1.75rem' }} />
            </Box>
            <Stack spacing={0.25} sx={{ flex: 1 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'text.primary', fontSize: '1.05rem', lineHeight: 1.5 }}>
                {storyJourney.highlight}
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.8125rem' }}>
                Auditing accessibility from the perspective of native users produces software that is truly universally designed.
              </Typography>
            </Stack>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: 'accent.main', fontWeight: 700, fontSize: '0.875rem' }}>
              <span>Learn Our Methods</span>
              <ArrowForwardIcon sx={{ fontSize: '1rem' }} />
            </Box>
          </HighlightShelf>
        </Stack>
      </Container>
    </SectionWrapper>
  )
}
