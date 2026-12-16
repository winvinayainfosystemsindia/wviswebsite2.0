import { alpha, styled } from '@mui/material/styles'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import GroupsIcon from '@mui/icons-material/Groups'
import VolunteerActivismIcon from '@mui/icons-material/VolunteerActivism'
import { Button, SectionHeading } from '../../components'
import { storyCta } from '../../data'

const Root = styled('section')(({ theme }) => ({
  position: 'relative',
  overflow: 'hidden',
  backgroundColor: theme.palette.mode === 'light' ? '#14100D' : '#0B0907',
  color: '#FFFFFF',
  padding: theme.spacing(10, 0),
  [theme.breakpoints.up('md')]: {
    padding: theme.spacing(14, 0),
  },
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    right: '10%',
    width: '600px',
    height: '600px',
    background: `radial-gradient(circle, ${alpha(theme.palette.accent.main, 0.22)} 0%, transparent 65%)`,
    pointerEvents: 'none',
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    bottom: 0,
    left: '8%',
    width: '550px',
    height: '550px',
    background: `radial-gradient(circle, ${alpha(theme.palette.primary.main, 0.2)} 0%, transparent 65%)`,
    pointerEvents: 'none',
  },
}))

const StatsStrip = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexWrap: 'wrap',
  gap: theme.spacing(4),
  padding: theme.spacing(2.5, 4),
  borderRadius: 999,
  backgroundColor: alpha(theme.palette.common.white, 0.05),
  border: `1px solid ${alpha(theme.palette.common.white, 0.12)}`,
  backdropFilter: 'blur(12px)',
  [theme.breakpoints.down('sm')]: {
    borderRadius: 16,
    gap: theme.spacing(2.5),
    padding: theme.spacing(2, 3),
  },
}))

export const StoryCtaSection = () => (
  <Root aria-labelledby="story-cta-heading">
    <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
      <Stack spacing={{ xs: 5, md: 6 }} sx={{ alignItems: 'center', textAlign: 'center', maxWidth: 880, mx: 'auto' }}>
        {/* Eyebrow & Heading */}
        <SectionHeading
          headingId="story-cta-heading"
          eyebrow={storyCta.eyebrow}
          heading={storyCta.heading}
          description={storyCta.subheading}
          tone="inverse"
          maxWidth={820}
        />

        {/* Stats Strip */}
        <StatsStrip>
          {storyCta.stats.map((st, idx) => (
            <Box key={idx} sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
              <Typography variant="h5" sx={{ fontWeight: 800, color: 'accent.main', fontSize: '1.35rem', lineHeight: 1 }}>
                {st.value}
              </Typography>
              <Typography variant="caption" sx={{ color: alpha('#FFFFFF', 0.8), fontWeight: 600, fontSize: '0.8125rem' }}>
                {st.label}
              </Typography>
            </Box>
          ))}
        </StatsStrip>

        {/* Action Buttons */}
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2.5} sx={{ pt: 1, width: { xs: '100%', sm: 'auto' } }}>
          <Button
            tone="accent"
            variant="contained"
            size="large"
            href={storyCta.primaryCta.href}
            startIcon={<GroupsIcon />}
            endIcon={<ArrowForwardIcon />}
            sx={{ px: 3.5, py: 1.5, fontWeight: 700 }}
          >
            {storyCta.primaryCta.label}
          </Button>

          <Button
            variant="outlined"
            size="large"
            href={storyCta.secondaryCta.href}
            startIcon={<VolunteerActivismIcon />}
            sx={{
              px: 3,
              py: 1.5,
              fontWeight: 600,
              color: '#FFFFFF',
              borderColor: alpha('#FFFFFF', 0.35),
              backgroundColor: alpha('#FFFFFF', 0.04),
              backdropFilter: 'blur(8px)',
              '&:hover': {
                borderColor: '#FFFFFF',
                backgroundColor: alpha('#FFFFFF', 0.12),
                transform: 'translateY(-2px)',
              },
            }}
          >
            {storyCta.secondaryCta.label}
          </Button>
        </Stack>
      </Stack>
    </Container>
  </Root>
)
