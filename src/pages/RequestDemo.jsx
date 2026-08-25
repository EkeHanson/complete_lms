import React, { useState } from 'react';
import {
  Box,
  Button,
  Container,
  Grid,
  MenuItem,
  Paper,
  TextField,
  Typography
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { CheckCircle as SuccessIcon, ArrowForward as ArrowIcon } from '@mui/icons-material';
import Navbar from '../components/common/Navbar/Navbar';
import Footer from '../components/common/Footer/Footer';

const initialForm = {
  name: '',
  email: '',
  organization: '',
  role: '',
  teamSize: '',
  preferredDate: null,
  message: ''
};

const RequestDemo = () => {
  const [formData, setFormData] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!formData.preferredDate) {
      return;
    }
    setSubmitting(true);

    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setFormData(initialForm);
    }, 700);
  };

  return (
    <Box sx={{ backgroundColor: '#f7f4ee', minHeight: '100vh' }}>
      <Navbar />
      <Container maxWidth="lg" sx={{ py: { xs: 5, md: 9 } }}>
        <Grid container spacing={{ xs: 5, md: 10 }} alignItems="flex-start">
          <Grid item xs={12} md={5}>
            <Typography
              variant="overline"
              sx={{ color: 'primary.main', fontWeight: 700, letterSpacing: '0.14em' }}
            >
              See it in practice
            </Typography>
            <Typography component="h1" variant="h2" sx={{ fontWeight: 600, lineHeight: 1.1, mt: 1, mb: 3 }}>
              Let’s find the right fit for your learning community.
            </Typography>
            <Typography variant="h6" sx={{ color: '#536166', fontWeight: 400, lineHeight: 1.6 }}>
              Tell us a little about your organization. We’ll walk you through the platform, answer your questions, and focus the demo on what matters to you.
            </Typography>
          </Grid>

          <Grid item xs={12} md={7}>
            <Paper elevation={0} sx={{ p: { xs: 3, md: 5 }, border: '1px solid rgba(38,50,56,0.14)', borderRadius: 1, backgroundColor: '#fffdf9' }}>
              {submitted ? (
                <Box sx={{ textAlign: 'center', py: { xs: 4, md: 7 } }}>
                  <SuccessIcon color="success" sx={{ fontSize: 58, mb: 2 }} />
                  <Typography component="h2" variant="h4" sx={{ fontWeight: 600, mb: 2 }}>
                    Thanks, we’ll be in touch.
                  </Typography>
                  <Typography color="text.secondary" sx={{ maxWidth: 430, mx: 'auto', lineHeight: 1.7 }}>
                    We’ve received your request and will contact you soon to arrange a time that works for you.
                  </Typography>
                  <Button variant="text" sx={{ mt: 3 }} onClick={() => setSubmitted(false)}>
                    Request another demo
                  </Button>
                </Box>
              ) : (
                <Box component="form" onSubmit={handleSubmit}>
                  <Typography component="h2" variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
                    Request a demo
                  </Typography>
                  <Grid container spacing={2.5}>
                    <Grid item xs={12} sm={6}>
                      <TextField fullWidth required label="Your name" name="name" value={formData.name} onChange={handleChange} />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField fullWidth required type="email" label="Work email" name="email" value={formData.email} onChange={handleChange} />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField fullWidth required label="Organization or school" name="organization" value={formData.organization} onChange={handleChange} />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField fullWidth required select label="Your role" name="role" value={formData.role} onChange={handleChange}>
                        <MenuItem value="school-leader">School leader</MenuItem>
                        <MenuItem value="trainer">Trainer or instructor</MenuItem>
                        <MenuItem value="administrator">Administrator</MenuItem>
                        <MenuItem value="other">Other</MenuItem>
                      </TextField>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField fullWidth select label="Learners or staff" name="teamSize" value={formData.teamSize} onChange={handleChange}>
                        <MenuItem value="1-25">1–25</MenuItem>
                        <MenuItem value="26-100">26–100</MenuItem>
                        <MenuItem value="101-500">101–500</MenuItem>
                        <MenuItem value="500-plus">500+</MenuItem>
                      </TextField>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <LocalizationProvider dateAdapter={AdapterDateFns}>
                        <DatePicker
                          label="Preferred demo date"
                          value={formData.preferredDate}
                          onChange={(date) => setFormData((current) => ({ ...current, preferredDate: date }))}
                          minDate={new Date()}
                          shouldDisableDate={(date) => date.getDay() === 0 || date.getDay() === 6}
                          slotProps={{
                            textField: {
                              fullWidth: true,
                              required: true,
                              helperText: 'Weekdays only'
                            }
                          }}
                        />
                      </LocalizationProvider>
                    </Grid>
                    <Grid item xs={12}>
                      <TextField fullWidth multiline minRows={4} label="What would you like to see?" name="message" value={formData.message} onChange={handleChange} />
                    </Grid>
                    <Grid item xs={12}>
                      <Button type="submit" variant="contained" endIcon={<ArrowIcon />} disabled={submitting} sx={{ borderRadius: 1, px: 3, py: 1.4, boxShadow: 'none' }}>
                        {submitting ? 'Sending request...' : 'Request my demo'}
                      </Button>
                    </Grid>
                  </Grid>
                </Box>
              )}
            </Paper>
          </Grid>
        </Grid>
      </Container>
      <Footer />
    </Box>
  );
};

export default RequestDemo;
