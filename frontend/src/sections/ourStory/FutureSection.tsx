import { alpha, styled } from '@mui/material/styles'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Grid from '@mui/material/Grid'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined'
import PublicOutlinedIcon from '@mui/icons-material/PublicOutlined'
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined'
import FormatQuoteRoundedIcon from '@mui/icons-material/FormatQuoteRounded'
import { SectionHeading } from '../../components'
import { storyFuture } from '../../data'

const PILLAR_ICONS = [
  <AutoAwesomeOutlinedIcon sx={{ fontSize: '1.45rem' }} />,
  <PublicOutlinedIcon sx={{ fontSize: '1.45rem' }} />,
  <SchoolOutlinedIcon sx={{ fontSize: '1.45rem' }} />,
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
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: '15%',
    width: '450px',
    height: '450px',
    background: `radial-gradient(circle, ${alpha(theme.palette.primary.main, 0.05)} 0%, transparent 70%)`,
    pointerEvents: 'none',
  },
}))

const HorizonCard = styled(Box)<{ cardIndex: number }>(({ theme, cardIndex }) => {
  const colors = [
    theme.palette.primary.main,
    theme.palette.accent.main,
    theme.palette.secondary.main,
  ]
  const targetColor = colors[cardIndex % colors.length]

  return {
    height: '100%',
    padding: theme.spacing(3.5),
    borderRadius: 20,
    backgroundColor: theme.palette.mode === 'light' ? '#FFFFFF' : alpha(theme.palette.background.paper, 0.85),
    border: `1px solid ${theme.palette.divider}`,
    boxShadow: `0 6px 20px -4px ${alpha(theme.palette.text.primary, 0.04)}`,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    gap: theme.spacing(2.5),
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
  }
})

const ClosingShelf = styled(Box)(({ theme }) => ({
  width: '100%',
  padding: theme.spacing(4),
  borderRadius: 22,
  backgroundColor: alpha(theme.palette.accent.main, 0.08),
  border: `1.5px solid ${alpha(theme.palette.accent.main, 0.25)}`,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  gap: theme.spacing(2),
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(3),
    flexDirection: 'column',
  },
}))

export const FutureSection = () => (
  <SectionWrapper aria-labelledby="future-heading">
    <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
      <Stack spacing={{ xs: 6, md: 8 }} sx={{ alignItems: 'center' }}>
        {/* Section Heading */}
        <SectionHeading
          headingId="future-heading"
          eyebrow={storyFuture.eyebrow}
          heading={storyFuture.heading}
          description={storyFuture.subheading}
          maxWidth={840}
        />

        {/* 3 Futuristic Horizon Cards */}
        <Grid container spacing={3.5} sx={{ width: '100%', alignItems: 'stretch' }}>
          {storyFuture.pillars.map((pillar, idx) => (
            <Grid key={idx} size={{ xs: 12, md: 4 }} sx={{ display: 'flex' }}>
              <HorizonCard cardIndex={idx}>
                <Stack spacing={2}>
                  {/* Top Header */}
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Box
                      sx={(theme) => ({
                        width: 44,
                        height: 44,
                        borderRadius: 2,
                        bgcolor: alpha(
                          idx === 0
                            ? theme.palette.primary.main
                            : idx === 1
                              ? theme.palette.accent.main
                              : theme.palette.secondary.main,
                          0.12
                        ),
                        color:
                          idx === 0
                            ? theme.palette.primary.main
                            : idx === 1
                              ? theme.palette.accent.main
                              : theme.palette.secondary.main,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      })}
                    >
                      {PILLAR_ICONS[idx]}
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
                      {pillar.badge}
                    </Box>
                  </Box>

                  {/* Title & Description */}
                  <Typography variant="h6" sx={{ fontWeight: 800, color: 'text.primary', fontSize: '1.125rem', lineHeight: 1.35 }}>
                    {pillar.title}
                  </Typography>

                  <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem', lineHeight: 1.7 }}>
                    {pillar.description}
                  </Typography>
                </Stack>

                {/* Target Metric Badge */}
                <Box
                  sx={(theme) => ({
                    p: 1.25,
                    borderRadius: 1.5,
                    bgcolor: alpha(theme.palette.text.primary, 0.03),
                    border: `1px solid ${theme.palette.divider}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    mt: 1,
                  })}
                >
                  <Typography variant="caption" sx={{ fontWeight: 600, color: 'text.secondary' }}>
                    Target Impact:
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={(theme) => ({
                      fontWeight: 800,
                      fontSize: '0.875rem',
                      color:
                        idx === 0
                          ? theme.palette.primary.main
                          : idx === 1
                            ? theme.palette.accent.main
                            : theme.palette.secondary.main,
                    })}
                  >
                    {pillar.target}
                  </Typography>
                </Box>
              </HorizonCard>
            </Grid>
          ))}
        </Grid>

        {/* Golden Closing Line Shelf */}
        <ClosingShelf>
          <FormatQuoteRoundedIcon sx={{ fontSize: '2rem', color: 'accent.main', opacity: 0.8 }} />
          <Typography
            variant="h4"
            sx={{
              fontWeight: 800,
              fontSize: { xs: '1.25rem', md: '1.5rem' },
              color: 'text.primary',
              letterSpacing: '-0.01em',
            }}
          >
            "{storyFuture.closingLine}"
          </Typography>
        </ClosingShelf>
      </Stack>
    </Container>
  </SectionWrapper>
)
