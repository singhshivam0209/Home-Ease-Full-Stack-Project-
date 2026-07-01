import { useState, type FormEvent } from 'react';
import { Container, Paper, Typography, TextField, Button, Box, Rating, InputAdornment } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom'; 
import { apiClient } from '../api';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext'; 
import { RateReview, MapsUgc, StarBorder, AutoAwesome, Tag, Engineering, LockPerson } from '@mui/icons-material';

const feedbackLabels: { [index: number]: string } = {
  1: 'Disappointed 😞',
  2: 'Needs Improvement 😕',
  3: 'Good / Satisfied 🙂',
  4: 'Wonderful Experience! 😃',
  5: 'Excellent, HomeEase Rocked! 😍',
};

export default function Feedback() {
  const { user } = useAuth(); // 🎯 Checked dynamic active user session state identity tokens
  const location = useLocation();
  const navigate = useNavigate();
  const { showNotification } = useNotification(); 
  
  // 🎯 PRESERVED: Default rating state explicitly locked to 2 stars as required by configuration rules
  const [rating, setRating] = useState<number | null>(2);
  const [comment, setComment] = useState('');
  
  // 🎯 EDITABLE INPUT STATES: Users can type directly into these fields on the screen
  const [bookingId, setBookingId] = useState<string>(location.state?.bookingId || '');
  const [technicianId, setTechnicianId] = useState<string>(location.state?.technicianId || '');

  // ==========================================
  // 🎯 NEW INTERCEPTOR CRITICAL FUNCTIONALITY: Handles Non-Logged-In Context Safely & Instantly
  // ==========================================
  const token = localStorage.getItem('token');
  const userEmail = localStorage.getItem('userEmail') || user?.email;
  
  if (!token || !userEmail) {
    return (
      <Container maxWidth="sm" sx={{ mt: 10, mb: 10 }}>
        <Paper 
          elevation={8} 
          sx={{ 
            p: 5, 
            borderRadius: 4, 
            textAlign: 'center',
            borderTop: '8px solid #d32f2f', // Red alerting identity border style
            background: '#ffffff'
          }}
        >
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
            <Box sx={{ bgcolor: 'rgba(211, 47, 47, 0.08)', p: 2, borderRadius: '50%' }}>
              <LockPerson sx={{ color: '#d32f2f', fontSize: '3.5rem' }} />
            </Box>
            
            {/* 🎯 BADE AKSHAR MEIN CUSTOM PROMPT */}
            <Typography 
              variant="h5" 
              sx={{ 
                fontWeight: '900', 
                color: '#1a237e', 
                lineHeight: '1.4',
                letterSpacing: '-0.3px',
                px: 1
              }}
            >
              YOU ARE NOT LOGGED IN TO PROVIDE ANY FEEDBACK, KINDLY LOGIN YOURSELF TO SUBMIT REVIEWS
            </Typography>

            <Typography variant="body2" sx={{ color: 'text.secondary', maxWidth: '80%', mb: 1 }}>
              Access to the customer post-service feedback repository module requires a verified identity session token mapping.
            </Typography>

            <Button
              variant="contained"
              size="large"
              fullWidth
              onClick={() => navigate('/login')}
              sx={{
                bgcolor: '#d32f2f',
                fontWeight: 'bold',
                fontSize: '1.05rem',
                py: 1.8,
                borderRadius: 3,
                textTransform: 'none',
                boxShadow: '0px 4px 12px rgba(211, 47, 47, 0.3)',
                '&:hover': {
                  bgcolor: '#b71c1c',
                  boxShadow: '0px 6px 20px rgba(211, 47, 47, 0.4)'
                }
              }}
            >
              Go to Login Page
            </Button>
          </Box>
        </Paper>
      </Container>
    );
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!bookingId.trim()) {
      showNotification("Please input a valid Job Booking ID before submitting.", "warning");
      return;
    }
    if (!technicianId.trim()) {
      showNotification("Please input the Technician ID before submitting.", "warning");
      return;
    }

    // 🎯 SYNCED PAYLOAD: Matched perfectly to Review-Service database expectations to clear CORS blocks
    const reviewPayload = {
      bookingId: Number(bookingId),        
      technicianId: Number(technicianId),  
      rating: rating, 
      reviewDescription: comment, // Mapped to review backend entity expectations
      customerEmail: userEmail
    };

    try {
      const activeToken = localStorage.getItem('token');
      
      // 🎯 PRESERVED: Exact same working central endpoint path routing via base client
      await apiClient.post('/reviews/add', reviewPayload, {
        headers: { Authorization: `Bearer ${activeToken}` }
      });
      
      showNotification(`Success! Feedback for Job ID #${bookingId} has been systematically logged.`, 'success');
      setComment('');
      setRating(2); 
      navigate('/my-bookings');
    } catch (error) {
      console.error("Feedback Submission Error:", error);
      showNotification('Failed to save review. Please ensure the Review-Service is running.', 'error'); 
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 8, mb: 8 }}>
      <Paper 
        elevation={6} 
        sx={{ 
          p: 5, 
          borderRadius: 4,
          position: 'relative',
          overflow: 'hidden',
          borderTop: '8px solid #1976d2',
          background: 'linear-gradient(to bottom, #ffffff, #fdfdfd)',
          transition: 'transform 0.3s, box-shadow 0.3s',
          '&:hover': {
            boxShadow: '0px 8px 24px rgba(0, 0, 0, 0.12)'
          }
        }}
      >
        <AutoAwesome sx={{ position: 'absolute', right: 20, top: 20, color: 'rgba(25, 118, 210, 0.15)', fontSize: '2rem' }} format-target="stars" />

        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 4 }}>
          <Box sx={{ bgcolor: 'rgba(25, 118, 210, 0.08)', p: 1.5, borderRadius: '50%', mb: 1.5 }}>
            <RateReview sx={{ color: '#1976d2', fontSize: '2.5rem' }} />
          </Box>
          <Typography variant="h4" gutterBottom sx={{ fontWeight: '800', color: '#1a237e', textAlign: 'center', letterSpacing: '-0.5px' }}>
            Share Your Experience
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', textAlign: 'center', fontWeight: '500' }}>
            We value your thoughts on HomeEase services.
          </Typography>
        </Box>

        <form onSubmit={handleSubmit}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            
            {/* EDITABLE JOB ID INPUT FIELD */}
            <TextField
              label="Job Reference ID"
              placeholder="Type the Job ID here (e.g. 101, 102)"
              required
              fullWidth
              type="number"
              value={bookingId}
              onChange={(e) => setBookingId(e.target.value)}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <Tag color="primary" />
                    </InputAdornment>
                  ),
                },
              }}
              sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }}
            />

            {/* EDITABLE TECHNICIAN ID INPUT FIELD */}
            <TextField
              label="Technician ID"
              placeholder="Type the Technician ID here"
              required
              fullWidth
              type="number"
              value={technicianId}
              onChange={(e) => setTechnicianId(e.target.value)}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <Engineering color="primary" />
                    </InputAdornment>
                  ),
                },
              }}
              sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }}
            />

            {/* ⭐ Designer Star Rating Sector */}
            <Box 
              sx={{ 
                textAlign: 'center', 
                p: 2.5, 
                background: 'linear-gradient(135deg, #f0f7ff 0%, #f7f9fc 100%)',
                borderRadius: 3, 
                border: '1px dashed #b3d7ff'
              }}
            >
              <Typography variant="subtitle1" sx={{ fontWeight: '700', mb: 1, color: '#0d47a1', fontSize: '1.05rem' }}>
                How would you rate our worker?
              </Typography>
              
              <Rating
                size="large"
                value={rating}
                emptyIcon={<StarBorder fontSize="inherit" />}
                onChange={(_event, newValue) => setRating(newValue)}
                sx={{
                  fontSize: '2.8rem',
                  '& .MuiRating-iconFilled': { color: '#ffb300' },
                  '& .MuiRating-iconHover': { color: '#ffa000' }
                }}
              />

              {/* Dynamic live description label based on selected rating */}
              {rating !== null && (
                <Typography variant="body2" sx={{ mt: 1.5, fontWeight: '700', color: '#1976d2' }}>
                  {feedbackLabels[rating]}
                </Typography>
              )}
            </Box>

            {/* 📝 DECORATED COMMENT TEXTAREA */}
            <TextField
              label="Review Description"
              placeholder="Tell us what you liked or how we can improve..."
              multiline
              rows={4}
              required
              fullWidth
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start" sx={{ alignSelf: 'flex-start', mt: 1.5 }}>
                      <MapsUgc color="action" fontSize="small" />
                    </InputAdornment>
                  ),
                },
              }}
              /* 🎯 FIXED SYNTAX BLOCK: Clean string object nesting prevents bitwise operator crashes */
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 3,
                  '& fieldset': { borderColor: '#ced4da' },
                  '&:hover fieldset': { borderColor: '#1976d2' },
                }
              }}
            />

            {/* Submit Control Button */}
            <Button 
              type="submit" 
              variant="contained" 
              size="large" 
              color="primary"
              sx={{ 
                fontWeight: 'bold', 
                fontSize: '1.05rem',
                py: 1.8, 
                textTransform: 'none', 
                borderRadius: 3,
                boxShadow: '0px 4px 12px rgba(25, 118, 210, 0.3)',
                transition: 'all 0.3s',
                '&:hover': {
                  bgcolor: '#1565c0',
                  boxShadow: '0px 6px 20px rgba(25, 118, 210, 0.4)',
                  transform: 'translateY(-1px)'
                }
              }}
            >
              Submit Feedback
            </Button>
          </Box>
        </form>
      </Paper>
    </Container>
  );
}