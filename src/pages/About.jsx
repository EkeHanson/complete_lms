import React from 'react';
import { Link } from 'react-router-dom';
import {
  Box,
  Button,
  Container,
  Grid,
  Stack,
  Typography,
  useMediaQuery,
  useTheme
} from '@mui/material';
import {
  ArrowForward as ArrowIcon,
  BarChart as ManageIcon,
  Code as CodeIcon,
  Devices as LearnIcon,
  Layers as CreateIcon,
  Lock as LockIcon,
  PlayCircleOutline as PlayIcon
} from '@mui/icons-material';

const About = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const workflow = [
    {
      number: '01',
      icon: <CreateIcon />,
      title: 'Create',
      description: 'Build engaging courses from video lectures, text resources, and interactive quizzes. Drag, drop, and publish without writing code.'
    },
    {
      number: '02',
      icon: <ManageIcon />,
      title: 'Manage',
      description: 'See class averages, submission rates, and individual progress in a live gradebook built for timely intervention.'
    },
    {
      number: '03',
      icon: <LearnIcon />,
      title: 'Learn',
      description: 'Move from phone to tablet to desktop without losing your place. A responsive experience keeps learning close.'
    }
  ];

  return (
    <Box sx={{ backgroundColor: '#101820', color: '#f6f2e9', overflow: 'hidden' }}>
      <Container maxWidth="lg">
        <Box component="section" sx={{ py: { xs: 7, md: 12 } }}>
          <Grid container spacing={{ xs: 5, md: 10 }} alignItems="center">
            <Grid item xs={12} md={7}>
              <Typography variant="overline" sx={{ color: '#f1b24a', fontWeight: 700, letterSpacing: '0.18em' }}>
                COMPLETE / LMS
              </Typography>
              <Typography component="h1" variant={isMobile ? 'h3' : 'h1'} sx={{ maxWidth: 760, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 0.98, mt: 2, mb: 3 }}>
                Education, engineered for the digital age.
              </Typography>
              <Typography variant="h6" sx={{ maxWidth: 650, color: '#b4c0c3', fontWeight: 400, lineHeight: 1.6, mb: 4 }}>
                Our Learning Management System streamlines the educational journey from enrollment to graduation. Django brings the security; React brings the speed.
              </Typography>
              <Stack direction={isMobile ? 'column' : 'row'} spacing={2} alignItems={isMobile ? 'stretch' : 'center'}>
                <Button component={Link} to="/signup" variant="contained" endIcon={<ArrowIcon />} sx={{ backgroundColor: '#f1b24a', color: '#101820', borderRadius: 0, px: 3, py: 1.5, fontWeight: 700, boxShadow: 'none', '&:hover': { backgroundColor: '#ffc765', boxShadow: 'none' } }}>
                  Enter the platform
                </Button>
                <Button component={Link} to="/contact" variant="text" sx={{ color: '#f6f2e9', justifyContent: isMobile ? 'flex-start' : 'center' }}>
                  Talk to the team <ArrowIcon sx={{ ml: 1, fontSize: 18 }} />
                </Button>
              </Stack>
            </Grid>
            <Grid item xs={12} md={5}>
              <Box sx={{ border: '1px solid #35444a', backgroundColor: '#17242b', minHeight: { xs: 285, md: 390 }, p: { xs: 3, md: 4 }, position: 'relative' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', color: '#91a2a5', mb: 5 }}>
                  <Typography variant="caption" sx={{ letterSpacing: '0.12em' }}>SYSTEM STATUS</Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: '#74c69d' }}><Box sx={{ width: 7, height: 7, borderRadius: '50%', backgroundColor: '#74c69d' }} /> LIVE</Box>
                </Box>
                <Typography sx={{ fontFamily: 'monospace', color: '#f1b24a', fontSize: 14, mb: 1 }}>learning_os / overview</Typography>
                <Typography variant="h4" sx={{ fontWeight: 700, mb: 4 }}>One system.<br />Every next step.</Typography>
                <Box sx={{ borderTop: '1px solid #35444a', pt: 2, display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="caption" sx={{ color: '#91a2a5' }}>ENROLLMENT -&gt; GRADUATION</Typography>
                  <PlayIcon sx={{ color: '#f1b24a' }} />
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Box>

        <Box component="section" sx={{ borderTop: '1px solid #35444a', borderBottom: '1px solid #35444a', py: { xs: 6, md: 9 } }}>
          <Typography variant="overline" sx={{ color: '#f1b24a', fontWeight: 700, letterSpacing: '0.16em' }}>THE CORE WORKFLOW</Typography>
          <Typography variant="h4" component="h2" sx={{ fontWeight: 700, mb: 5, mt: 1, maxWidth: 560 }}>From first draft to lasting progress.</Typography>
          <Grid container spacing={4}>
            {workflow.map((step) => (
              <Grid item xs={12} md={4} key={step.title}>
                <Box sx={{ borderTop: '2px solid #f1b24a', pt: 2, height: '100%' }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#f1b24a', mb: 3 }}>
                    <Typography sx={{ fontFamily: 'monospace', fontSize: 13 }}>{step.number}</Typography>
                    {step.icon}
                  </Box>
                  <Box>
                    <Typography variant="h5" component="h3" sx={{ fontWeight: 700, mb: 1 }}>{step.title}</Typography>
                    <Typography sx={{ color: '#b4c0c3', lineHeight: 1.7 }}>{step.description}</Typography>
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>

        <Box component="section" sx={{ py: { xs: 7, md: 10 } }}>
          <Grid container spacing={{ xs: 5, md: 10 }} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography variant="overline" sx={{ color: '#f1b24a', fontWeight: 700, letterSpacing: '0.16em' }}>BUILT DIFFERENT</Typography>
              <Typography component="h2" variant="h4" sx={{ fontWeight: 700, mt: 1, mb: 2 }}>A secure backbone. A remarkably fast face.</Typography>
              <Typography sx={{ color: '#b4c0c3', lineHeight: 1.8 }}>
                We chose Django Rest Framework for the backbone, handling complex user roles, secure JWT authentication, and heavy data processing. We chose React for the face, delivering an interactive UI that updates in real time without constant page refreshes.
              </Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Stack spacing={2}>
                <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', border: '1px solid #35444a', p: 2.5, backgroundColor: '#17242b' }}>
                  <LockIcon sx={{ color: '#74c69d' }} />
                  <Box><Typography sx={{ fontWeight: 700 }}>Django REST Framework</Typography><Typography variant="body2" sx={{ color: '#91a2a5' }}>Roles, auth, and reliable data</Typography></Box>
                </Box>
                <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', border: '1px solid #35444a', p: 2.5, backgroundColor: '#17242b' }}>
                  <CodeIcon sx={{ color: '#f1b24a' }} />
                  <Box><Typography sx={{ fontWeight: 700 }}>React architecture</Typography><Typography variant="body2" sx={{ color: '#91a2a5' }}>Responsive, interactive, and live</Typography></Box>
                </Box>
              </Stack>
            </Grid>
          </Grid>
        </Box>

        <Box component="section" sx={{ backgroundColor: '#f1b24a', color: '#101820', px: { xs: 3, md: 6 }, py: { xs: 5, md: 6 }, mb: { xs: 6, md: 10 } }}>
          <Grid container spacing={3} alignItems="center" justifyContent="space-between">
            <Grid item xs={12} md={8}>
              <Typography component="h2" variant="h4" sx={{ fontWeight: 700, mb: 1 }}>Accessible. Measurable. Effective.</Typography>
              <Typography sx={{ color: 'rgba(16,24,32,0.72)', lineHeight: 1.6 }}>An ecosystem that adapts to modern learning habits.</Typography>
            </Grid>
            <Grid item xs={12} md="auto">
              <Button component={Link} to="/signup" variant="contained" endIcon={<ArrowIcon />} sx={{ backgroundColor: '#101820', color: '#f6f2e9', borderRadius: 0, px: 3, py: 1.4, boxShadow: 'none', '&:hover': { backgroundColor: '#263943', boxShadow: 'none' } }}>
                Start building
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default About;