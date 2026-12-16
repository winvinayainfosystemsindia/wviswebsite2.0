import { alpha, styled } from '@mui/material/styles'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Grid from '@mui/material/Grid'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import BusinessIcon from '@mui/icons-material/Business'
import VolunteerActivismIcon from '@mui/icons-material/VolunteerActivism'
import SyncAltRoundedIcon from '@mui/icons-material/SyncAltRounded'
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import { Button, SectionHeading } from '../../components'
import { storyFoundation } from '../../data'

const SectionWrapper = styled('section')(({ theme }) => ({
  position: 'relative',
  backgroundColor: theme.palette.mode === 'light' ? '#FCFAF6' : '#14100D',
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
    left: '10%',
    width: '450px',
    height: '450px',
    background: `radial-gradient(circle, ${alpha(theme.palette.accent.main, 0.05)} 0%, transparent 70%)`,
    pointerEvents: 'none',
  },
}))

const DualEngineCard = styled(Box)<{ cardTheme: 'primary' | 'accent' }>(
  ({ theme, cardTheme }) => {
    const targetColor = cardTheme === 'primary' ? theme.palette.primary.main : theme.palette.accent.main

    return {
      height: '100%',
      padding: theme.spacing(4),
      borderRadius: 22,
      backgroundColor: theme.palette.mode === 'light' ? '#FFFFFF' : alpha(theme.palette.background.paper, 0.9),
      border: `1px solid ${theme.palette.divider}`,
      boxShadow: `0 8px 24px -4px ${alpha(theme.palette.text.primary, 0.04)}`,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      gap: theme.spacing(3),
      position: 'relative',
      overflow: 'hidden',
      transition: theme.transitions.create(['border-color', 'box-shadow', 'transform']),
      '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '4px',
        backgroundColor: targetColor,
      },
      '&:hover': {
        borderColor: alpha(targetColor, 0.45),
        boxShadow: `0 14px 32px -6px ${alpha(targetColor, 0.16)}`,
        transform: 'translateY(-4px)',
      },
      [theme.breakpoints.down('sm')]: {
        padding: theme.spacing(3),
      },
    }
  }
)

const SynergyBridge = styled(Box)(({ theme }) => ({
  width: '100%',
  padding: theme.spacing(2.5, 3.5),
  borderRadius: 16,
  backgroundColor: alpha(theme.palette.accent.main, 0.08),
  border: `1px solid ${alpha(theme.palette.accent.main, 0.25)}`,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  flexWrap: 'wrap',
  gap: theme.spacing(2),
}))

export const FoundationStorySection = () => {
  const { corporate, foundation } = storyFoundation.pillars

  return (
    <SectionWrapper aria-labelledby="foundation-story-heading">
      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
        <Stack spacing={{ xs: 6, md: 8 }} sx={{ alignItems: 'center' }}>
          {/* Section Heading */}
          <SectionHeading
            headingId="foundation-story-heading"
            eyebrow={storyFoundation.eyebrow}
            heading={storyFoundation.heading}
            description={storyFoundation.subheading}
            maxWidth={840}
          />

          {/* Symbiotic 2-Column Bento Grid */}
          <Grid container spacing={3.5} sx={{ width: '100%', alignItems: 'stretch' }}>
            {/* Engine 1: Commercial Consulting */}
            <Grid size={{ xs: 12, md: 6 }} sx={{ display: 'flex' }}>
              <DualEngineCard cardTheme="primary">
                <Stack spacing={2.5}>
                  {/* Top Header */}
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Box
                        sx={(theme) => ({
                          width: 44,
                          height: 44,
                          borderRadius: 2,
                          bgcolor: alpha(theme.palette.primary.main, 0.12),
                          color: theme.palette.primary.main,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        })}
                      >
                        <BusinessIcon sx={{ fontSize: '1.45rem' }} />
                      </Box>
                      <Box>
                        <Typography variant="h6" sx={{ fontWeight: 800, color: 'text.primary', fontSize: '1.15rem', lineHeight: 1.2 }}>
                          {corporate.title}
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                          {corporate.subtitle}
                        </Typography>
                      </Box>
                    </Box>

                    <Box
                      sx={(theme) => ({
                        px: 1.1,
                        py: 0.35,
                        borderRadius: 1,
                        fontSize: '0.6875rem',
                        fontWeight: 700,
                        bgcolor: alpha(theme.palette.primary.main, 0.1),
                        color: theme.palette.primary.main,
                        border: `1px solid ${alpha(theme.palette.primary.main, 0.25)}`,
                        textTransform: 'uppercase',
                        letterSpacing: '0.04em',
                      })}
                    >
                      {corporate.badge}
                    </Box>
                  </Box>

                  {/* Description */}
                  <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.90625rem', lineHeight: 1.7 }}>
                    {corporate.description}
                  </Typography>

                  {/* Points Checklist */}
                  <Stack spacing={1} sx={{ pt: 1, borderTop: (theme) => `1px solid ${theme.palette.divider}` }}>
                    {corporate.points.map((pt, idx) => (
                      <Box key={idx} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <CheckCircleRoundedIcon sx={{ fontSize: '1rem', color: 'primary.main', flexShrink: 0 }} />
                        <Typography variant="caption" sx={{ fontWeight: 600, color: 'text.primary', fontSize: '0.84375rem' }}>
                          {pt}
                        </Typography>
                      </Box>
                    ))}
                  </Stack>
                </Stack>

                <Box sx={{ pt: 2 }}>
                  <Button tone="primary" variant="outlined" href={storyFoundation.ctaCompany.href} endIcon={<ArrowForwardIcon />}>
                    {storyFoundation.ctaCompany.label}
                  </Button>
                </Box>
              </DualEngineCard>
            </Grid>

            {/* Engine 2: Non-profit Trust */}
            <Grid size={{ xs: 12, md: 6 }} sx={{ display: 'flex' }}>
              <DualEngineCard cardTheme="accent">
                <Stack spacing={2.5}>
                  {/* Top Header */}
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Box
                        sx={(theme) => ({
                          width: 44,
                          height: 44,
                          borderRadius: 2,
                          bgcolor: alpha(theme.palette.accent.main, 0.12),
                          color: theme.palette.accent.main,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        })}
                      >
                        <VolunteerActivismIcon sx={{ fontSize: '1.45rem' }} />
                      </Box>
                      <Box>
                        <Typography variant="h6" sx={{ fontWeight: 800, color: 'text.primary', fontSize: '1.15rem', lineHeight: 1.2 }}>
                          {foundation.title}
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                          {foundation.subtitle}
                        </Typography>
                      </Box>
                    </Box>

                    <Box
                      sx={(theme) => ({
                        px: 1.1,
                        py: 0.35,
                        borderRadius: 1,
                        fontSize: '0.6875rem',
                        fontWeight: 700,
                        bgcolor: alpha(theme.palette.accent.main, 0.12),
                        color: theme.palette.accent.main,
                        border: `1px solid ${alpha(theme.palette.accent.main, 0.25)}`,
                        textTransform: 'uppercase',
                        letterSpacing: '0.04em',
                      })}
                    >
                      {foundation.badge}
                    </Box>
                  </Box>

                  {/* Description */}
                  <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.90625rem', lineHeight: 1.7 }}>
                    {foundation.description}
                  </Typography>

                  {/* Points Checklist */}
                  <Stack spacing={1} sx={{ pt: 1, borderTop: (theme) => `1px solid ${theme.palette.divider}` }}>
                    {foundation.points.map((pt, idx) => (
                      <Box key={idx} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <CheckCircleRoundedIcon sx={{ fontSize: '1rem', color: 'accent.main', flexShrink: 0 }} />
                        <Typography variant="caption" sx={{ fontWeight: 600, color: 'text.primary', fontSize: '0.84375rem' }}>
                          {pt}
                        </Typography>
                      </Box>
                    ))}
                  </Stack>
                </Stack>

                <Box sx={{ pt: 2 }}>
                  <Button tone="accent" variant="contained" href={storyFoundation.cta.href} endIcon={<ArrowForwardIcon />}>
                    {storyFoundation.cta.label}
                  </Button>
                </Box>
              </DualEngineCard>
            </Grid>
          </Grid>

          {/* Central Synergy Stat & Bridge */}
          <SynergyBridge>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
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
                <SyncAltRoundedIcon sx={{ fontSize: '1.5rem' }} />
              </Box>
              <Stack spacing={0.25}>
                <Typography variant="subtitle2" sx={{ fontWeight: 800, color: 'text.primary', fontSize: '0.96875rem' }}>
                  The Lived-Experience Competitive Advantage
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.8125rem' }}>
                  {storyFoundation.synergyStat.description}
                </Typography>
              </Stack>
            </Box>

            <Box
              sx={(theme) => ({
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1,
                px: 2,
                py: 0.75,
                borderRadius: 999,
                bgcolor: alpha(theme.palette.accent.main, 0.15),
                border: `1px solid ${alpha(theme.palette.accent.main, 0.3)}`,
              })}
            >
              <Typography variant="h6" sx={{ fontWeight: 800, color: 'accent.main', fontSize: '1.2rem', lineHeight: 1 }}>
                {storyFoundation.synergyStat.value}
              </Typography>
              <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.primary', fontSize: '0.78125rem' }}>
                {storyFoundation.synergyStat.label}
              </Typography>
            </Box>
          </SynergyBridge>
        </Stack>
      </Container>
    </SectionWrapper>
  )
}
