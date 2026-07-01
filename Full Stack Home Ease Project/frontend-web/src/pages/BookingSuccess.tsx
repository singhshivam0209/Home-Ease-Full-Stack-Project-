import { Container, Typography, Button, Box, Paper } from '@mui/material';
// 👇 Line 2: Sahi spelling ke saath deep import jo error nahi dega
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined';
import { useLocation, useNavigate } from 'react-router-dom'; 

export default function BookingSuccess() {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Safe destructuring taaki agar state null ho toh app crash na kare
  const { bookingId, category } = location.state || { bookingId: 'N/A', category: 'Service' };

  return (
    <Container maxWidth="sm" sx={{ mt: 10, textAlign: 'center' }}>
      <Paper elevation={0} sx={{ p: 6, borderRadius: 5, bgcolor: 'transparent' }}>
        
        {/* 👇 Yahan text tick (✓) ki jagah asli sunder MUI Icon laga diya hai */}
        {/* Isse 'CheckCircleOutlinedIcon is declared but never read' ka error fix ho gaya */}
        <CheckCircleOutlinedIcon sx={{ fontSize: 100, color: 'success.main', mb: 3 }} />
        
        <Typography variant="h3" gutterBottom sx={{ fontWeight: 'bold' }}>
          Booking Confirmed!
        </Typography>
        <Typography variant="h6" sx={{ color: 'text.secondary', mb: 4 }}>
          Your <b>{category || 'Service'}</b> service request (ID: #{bookingId}) has been successfully placed.
        </Typography>
        
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Button variant="contained" size="large" onClick={() => navigate('/my-bookings')}>
            Track My Booking
          </Button>
          
          {/* Tumhara purana Back to Home button surakshit hai */}
          <Button variant="text" onClick={() => navigate('/')}>
            Back to Home
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}