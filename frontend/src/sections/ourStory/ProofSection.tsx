import { alpha, styled } from '@mui/material/styles'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Grid from '@mui/material/Grid'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined'
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined'
import TerminalRoundedIcon from '@mui/icons-material/TerminalRounded'
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded'
import HandshakeOutlinedIcon from '@mui/icons-material/HandshakeOutlined'
import { SectionHeading } from '../../components'
import { storyProof } from '../../data'

const ICONS = {
  'namm-academy': <SchoolOutlinedIcon sx={{ fontSize: '1.5rem' }} />,
  'ai-capacity-building': <GroupsOutlinedIcon sx={{ fontSize: '1.5rem' }} />,
  'force-for-good': <TerminalRoundedIcon sx={{ fontSize: '1.5rem' }} />,
}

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
    right: '12%',
    width: '450px',
    height: '450px',
    background: `radial-gradient(circle, ${alpha(theme.palette.accent.main, 0.05)} 0%, transparent 70%)`,
    pointerEvents: 'none',
  },
}))

const ProofSpotlightCard = styled(Box)<{ cardIndex: number }>(
  ({ theme, cardIndex }) => {
    const colors = [
      theme.palette.accent.main,
      theme.palette.primary.main,
      theme.palette.secondary.main,
    ]
    const targetColor = colors[cardIndex % colors.length]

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

export const ProofSection = () => (
  <SectionWrapper aria-labelledby="proof-heading">
    <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
      <Stack spacing={{ xs: 6, md: 8 }} sx={{ alignItems: 'center' }}>
        {/* Section Heading */}
        <SectionHeading
          headingId="proof-heading"
          eyebrow={storyProof.eyebrow}
          heading={storyProof.heading}
          description={storyProof.subheading}
          maxWidth={820}
        />

        {/* 3 Case Study Spotlight Cards */}
        <Grid container spacing={3.5} sx={{ width: '100%', alignItems: 'stretch' }}>
          {storyProof.items.map((item, idx) => {
            const icon = ICONS[item.id as keyof typeof ICONS] || <SchoolOutlinedIcon />

            return (
              <Grid key={item.id} size={{ xs: 12, md: 4 }} sx={{ display: 'flex' }}>
                <ProofSpotlightCard cardIndex={idx}>
                  <Stack spacing={2.5}>
                    {/* Top Header: Icon + Category Badge */}
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <Box
                        sx={(theme) => ({
                          width: 44,
                          height: 44,
                          borderRadius: 2,
                          bgcolor: alpha(
                            idx === 0
                              ? theme.palette.accent.main
                              : idx === 1
                                ? theme.palette.primary.main
                                : theme.palette.secondary.main,
                            0.12
                          ),
                          color:
                            idx === 0
                              ? theme.palette.accent.main
                              : idx === 1
                                ? theme.palette.primary.main
                                : theme.palette.secondary.main,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        })}
                      >
                        {icon}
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
                        {item.category}
                      </Box>
                    </Box>

                    {/* Title & Partner Tag */}
                    <Stack spacing={0.5}>
                      <Typography variant="h6" sx={{ fontWeight: 800, color: 'text.primary', fontSize: '1.15rem', lineHeight: 1.3 }}>
                        {item.title}
                      </Typography>
                      {item.partner && (
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.6, color: 'text.secondary' }}>
                          <HandshakeOutlinedIcon sx={{ fontSize: '0.875rem', color: 'accent.main' }} />
                          <Typography variant="caption" sx={{ fontWeight: 600, fontSize: '0.78125rem' }}>
                            {item.partner}
                          </Typography>
                        </Box>
                      )}
                    </Stack>

                    {/* Description */}
                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem', lineHeight: 1.7 }}>
                      {item.description}
                    </Typography>

                    {/* Impact Metric Callout */}
                    <Box
                      sx={(theme) => ({
                        p: 1.5,
                        borderRadius: 1.5,
                        bgcolor: alpha(theme.palette.text.primary, 0.03),
                        border: `1px solid ${theme.palette.divider}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      })}
                    >
                      <Typography
                        variant="h6"
                        sx={(theme) => ({
                          fontWeight: 800,
                          fontSize: '1.25rem',
                          color:
                            idx === 0
                              ? theme.palette.accent.main
                              : idx === 1
                                ? theme.palette.primary.main
                                : theme.palette.secondary.main,
                          lineHeight: 1,
                        })}
                      >
                        {item.impactMetric}
                      </Typography>
                      <Typography variant="caption" sx={{ fontWeight: 600, color: 'text.secondary', fontSize: '0.78125rem' }}>
                        {item.impactLabel}
                      </Typography>
                    </Box>
                  </Stack>

                  {/* Tags */}
                  <Stack spacing={0.75} sx={{ pt: 1.5, borderTop: (theme) => `1px solid ${theme.palette.divider}` }}>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
                      {item.tags.map((tag, tIdx) => (
                        <Box
                          key={tIdx}
                          sx={(theme) => ({
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 0.5,
                            px: 1,
                            py: 0.35,
                            borderRadius: 1,
                            fontSize: '0.71875rem',
                            fontWeight: 600,
                            bgcolor: alpha(theme.palette.text.primary, 0.04),
                            color: 'text.secondary',
                            border: `1px solid ${theme.palette.divider}`,
                          })}
                        >
                          <CheckCircleRoundedIcon sx={{ fontSize: '0.75rem', color: 'accent.main' }} />
                          <span>{tag}</span>
                        </Box>
                      ))}
                    </Box>
                  </Stack>
                </ProofSpotlightCard>
              </Grid>
            )
          })}
        </Grid>
      </Stack>
    </Container>
  </SectionWrapper>
)
