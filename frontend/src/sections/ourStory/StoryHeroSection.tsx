import { alpha, styled, keyframes } from '@mui/material/styles'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Grid from '@mui/material/Grid'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser'
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome'
import GroupsIcon from '@mui/icons-material/Groups'
import CodeRoundedIcon from '@mui/icons-material/CodeRounded'
import FormatQuoteRoundedIcon from '@mui/icons-material/FormatQuoteRounded'
import heroBg from '../../assets/hero/hero_1.webp'
import { storyHero } from '../../data'

const floatAnimation = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-8px); }
  100% { transform: translateY(0px); }
`

const SectionWrapper = styled('section')(({ theme }) => ({
  position: 'relative',
  overflow: 'hidden',
  backgroundColor: theme.palette.mode === 'light' ? '#FCFAF6' : '#14100D',
  borderBottom: `1px solid ${theme.palette.divider}`,
  padding: theme.spacing(8, 0, 10),
  [theme.breakpoints.up('md')]: {
    padding: theme.spacing(12, 0, 14),
  },
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: '10%',
    width: '500px',
    height: '500px',
    background: `radial-gradient(circle, ${alpha(theme.palette.primary.main, 0.06)} 0%, transparent 70%)`,
    pointerEvents: 'none',
    zIndex: 0,
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    bottom: 0,
    right: '8%',
    width: '450px',
    height: '450px',
    background: `radial-gradient(circle, ${alpha(theme.palette.accent.main, 0.06)} 0%, transparent 70%)`,
    pointerEvents: 'none',
    zIndex: 0,
  },
}))

const VisualFrame = styled(Box)(({ theme }) => ({
  position: 'relative',
  borderRadius: 24,
  padding: theme.spacing(1),
  background: `linear-gradient(135deg, ${theme.palette.mode === 'light' ? '#FFFFFF' : theme.palette.background.paper} 0%, ${alpha(theme.palette.accent.main, 0.12)} 100%)`,
  border: `1px solid ${theme.palette.divider}`,
  boxShadow: `0 20px 48px -10px ${alpha(theme.palette.text.primary, 0.08)}`,
}))

const VisualImage = styled(Box)(({ theme }) => ({
  width: '100%',
  height: 420,
  borderRadius: 20,
  backgroundImage: `url(${heroBg})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  position: 'relative',
  overflow: 'hidden',
  [theme.breakpoints.down('sm')]: {
    height: 320,
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    inset: 0,
    background: `linear-gradient(180deg, transparent 40%, ${alpha(theme.palette.common.black, 0.45)} 100%)`,
  },
}))

const FloatingBadge = styled(Box)<{ delay?: string }>(({ theme, delay }) => ({
  position: 'absolute',
  zIndex: 3,
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1.25),
  padding: theme.spacing(1.25, 2),
  borderRadius: 14,
  backgroundColor: theme.palette.mode === 'light' ? alpha('#FFFFFF', 0.95) : alpha(theme.palette.background.paper, 0.92),
  backdropFilter: 'blur(16px)',
  border: `1px solid ${theme.palette.divider}`,
  boxShadow: `0 12px 28px ${alpha(theme.palette.text.primary, 0.1)}`,
  animation: `${floatAnimation} 4.5s ease-in-out infinite`,
  animationDelay: delay || '0s',
}))

const MilestoneCard = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2.25, 2.5),
  borderRadius: 16,
  backgroundColor: theme.palette.mode === 'light' ? '#FFFFFF' : alpha(theme.palette.background.paper, 0.85),
  border: `1px solid ${theme.palette.divider}`,
  boxShadow: `0 4px 16px -2px ${alpha(theme.palette.text.primary, 0.03)}`,
  transition: theme.transitions.create(['border-color', 'transform', 'box-shadow']),
  '&:hover': {
    borderColor: alpha(theme.palette.primary.main, 0.45),
    transform: 'translateY(-3px)',
    boxShadow: `0 10px 24px -4px ${alpha(theme.palette.primary.main, 0.12)}`,
  },
}))

export const StoryHeroSection = () => {
  return (
    <SectionWrapper aria-labelledby="story-hero-heading">
      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
        <Grid container spacing={{ xs: 6, lg: 8 }} sx={{ alignItems: 'center' }}>
          {/* Left Column: Story Origin Narrative */}
          <Grid size={{ xs: 12, lg: 6 }}>
            <Stack spacing={3.5}>
              {/* Eyebrow Tag */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box
                  sx={(theme) => ({
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 0.75,
                    px: 1.5,
                    py: 0.5,
                    borderRadius: 999,
                    bgcolor: alpha(theme.palette.accent.main, 0.1),
                    color: theme.palette.accent.main,
                    border: `1px solid ${alpha(theme.palette.accent.main, 0.25)}`,
                    fontWeight: 700,
                    fontSize: '0.8125rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                  })}
                >
                  <AutoAwesomeIcon sx={{ fontSize: '1rem' }} />
                  <span>{storyHero.eyebrow}</span>
                </Box>
                <Box
                  sx={(theme) => ({
                    px: 1.25,
                    py: 0.5,
                    borderRadius: 999,
                    bgcolor: alpha(theme.palette.text.primary, 0.04),
                    color: 'text.secondary',
                    border: `1px solid ${theme.palette.divider}`,
                    fontWeight: 600,
                    fontSize: '0.78125rem',
                  })}
                >
                  Founded 2013 • NIT Trichy Roots
                </Box>
              </Box>

              {/* Main Headline */}
              <Typography
                id="story-hero-heading"
                variant="h1"
                sx={{
                  fontWeight: 800,
                  fontSize: { xs: '2.25rem', sm: '2.85rem', md: '3.35rem' },
                  lineHeight: 1.15,
                  letterSpacing: '-0.03em',
                  color: 'text.primary',
                }}
              >
                Where Engineering Rigor Meets{' '}
                <Box
                  component="span"
                  sx={(theme) => ({
                    background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.accent.main} 100%)`,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    display: 'inline',
                  })}
                >
                  Lived Experience
                </Box>
              </Typography>

              {/* Founder Narrative */}
              <Typography
                variant="body1"
                color="text.secondary"
                sx={{ fontSize: { xs: '1rem', md: '1.125rem' }, lineHeight: 1.8 }}
              >
                {storyHero.body}
              </Typography>

              {/* Founder Philosophy Quote Callout */}
              <Box
                sx={(theme) => ({
                  display: 'flex',
                  gap: 1.5,
                  p: 2.25,
                  borderRadius: 2,
                  bgcolor: alpha(theme.palette.accent.main, 0.06),
                  borderLeft: `4px solid ${theme.palette.accent.main}`,
                  borderTop: `1px solid ${alpha(theme.palette.accent.main, 0.15)}`,
                  borderRight: `1px solid ${alpha(theme.palette.accent.main, 0.15)}`,
                  borderBottom: `1px solid ${alpha(theme.palette.accent.main, 0.15)}`,
                })}
              >
                <FormatQuoteRoundedIcon sx={{ color: 'accent.main', fontSize: '1.75rem', flexShrink: 0 }} />
                <Typography
                  variant="subtitle2"
                  sx={{
                    fontStyle: 'italic',
                    color: 'text.primary',
                    fontWeight: 600,
                    fontSize: '0.9375rem',
                    lineHeight: 1.6,
                  }}
                >
                  "Accessibility isn’t a favor or a compliance checklist. It is an engineering discipline best mastered by those who navigate the digital world with assistive technologies every single day."
                </Typography>
              </Box>

              {/* 3 Interactive Milestone Cards */}
              <Stack spacing={1.5} sx={{ pt: 1 }}>
                <Typography
                  variant="caption"
                  sx={{
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    color: 'text.secondary',
                    fontSize: '0.75rem',
                  }}
                >
                  Key Organizational Milestones:
                </Typography>
                <Grid container spacing={2}>
                  {storyHero.milestones.map((m, idx) => (
                    <Grid key={idx} size={{ xs: 12, sm: 4 }}>
                      <MilestoneCard>
                        <Typography
                          variant="caption"
                          sx={(theme) => ({
                            fontWeight: 800,
                            color: theme.palette.primary.main,
                            fontSize: '0.9375rem',
                            display: 'block',
                            mb: 0.25,
                          })}
                        >
                          {m.year}
                        </Typography>
                        <Typography
                          variant="subtitle2"
                          sx={{ fontWeight: 700, color: 'text.primary', fontSize: '0.875rem', lineHeight: 1.3, mb: 0.5 }}
                        >
                          {m.label}
                        </Typography>
                        {m.description && (
                          <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.78125rem', lineHeight: 1.4, display: 'block' }}>
                            {m.description}
                          </Typography>
                        )}
                      </MilestoneCard>
                    </Grid>
                  ))}
                </Grid>
              </Stack>
            </Stack>
          </Grid>

          {/* Right Column: Visual Frame with Floating Badges */}
          <Grid size={{ xs: 12, lg: 6 }}>
            <VisualFrame>
              <VisualImage />

              {/* Floating Badge 1: 50%+ PwD QA Engineers */}
              <FloatingBadge sx={{ top: 24, right: -12, delay: '0s' }}>
                <Box
                  sx={(theme) => ({
                    width: 38,
                    height: 38,
                    borderRadius: 1.5,
                    bgcolor: alpha(theme.palette.accent.main, 0.15),
                    color: theme.palette.accent.main,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  })}
                >
                  <GroupsIcon sx={{ fontSize: '1.25rem' }} />
                </Box>
                <Stack spacing={0}>
                  <Typography variant="caption" sx={{ fontWeight: 800, color: 'text.primary', fontSize: '0.875rem' }}>
                    50%+ PwD QA Team
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.71875rem' }}>
                    Native Assistive Tech Experts
                  </Typography>
                </Stack>
              </FloatingBadge>

              {/* Floating Badge 2: 13+ Years Rigor */}
              <FloatingBadge sx={{ bottom: 32, left: -12, delay: '1.5s' }}>
                <Box
                  sx={(theme) => ({
                    width: 38,
                    height: 38,
                    borderRadius: 1.5,
                    bgcolor: alpha(theme.palette.primary.main, 0.15),
                    color: theme.palette.primary.main,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  })}
                >
                  <VerifiedUserIcon sx={{ fontSize: '1.25rem' }} />
                </Box>
                <Stack spacing={0}>
                  <Typography variant="caption" sx={{ fontWeight: 800, color: 'text.primary', fontSize: '0.875rem' }}>
                    13+ Years Quality Rigor
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.71875rem' }}>
                    Zero Compliance Lawsuits
                  </Typography>
                </Stack>
              </FloatingBadge>

              {/* Floating Badge 3: Multi-modal AI & Code */}
              <FloatingBadge sx={{ bottom: 100, right: 20, delay: '2.5s' }}>
                <Box
                  sx={(theme) => ({
                    width: 36,
                    height: 36,
                    borderRadius: 1.5,
                    bgcolor: alpha(theme.palette.secondary.main, 0.15),
                    color: theme.palette.secondary.main,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  })}
                >
                  <CodeRoundedIcon sx={{ fontSize: '1.25rem' }} />
                </Box>
                <Stack spacing={0}>
                  <Typography variant="caption" sx={{ fontWeight: 800, color: 'text.primary', fontSize: '0.8125rem' }}>
                    Next-Gen AI & Tech
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.6875rem' }}>
                    WCAG 2.2 AAA & PDF/UA
                  </Typography>
                </Stack>
              </FloatingBadge>
            </VisualFrame>
          </Grid>
        </Grid>
      </Container>
    </SectionWrapper>
  )
}
