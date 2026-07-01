import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Box, Paper, Typography, Stepper, Step, StepLabel, CircularProgress, Card, CardContent, Divider, Button, Chip } from '@mui/material';
import { Home, Build, CalendarMonth, CurrencyRupee, CreditCard, ArrowBack, CheckCircle } from '@mui/icons-material';
import axios from 'axios';

const steps = ['Booking Placed', 'Technician Assigned', 'Service In Progress', 'Completed'];

const getStatusStep = (status: string) => {
  switch (status?.toUpperCase()) {
    case 'NEW': return 0;
    case 'CONFIRMED': return 1;
    case 'IN_PROGRESS': return 2;
    case 'COMPLETED': return 3;
    default: return 0;
  }
};

export default function BookingTracker() {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Function to fetch or refresh booking details from backend
  const fetchBookingDetails = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`http://localhost:9080/api/bookings/${bookingId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setBooking(response.data);
    } catch (error) {
      console.error("Error fetching tracker details:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (bookingId) {
      fetchBookingDetails();
      // 🎯 REAL-TIME SYNCHRONIZATION POOLING ENGINE
      // Background threads auto refresh state blocks every 4 seconds without any frame freezing lag
      const liveThread = setInterval(fetchBookingDetails, 4000);
      return () => clearInterval(liveThread);
    }
  }, [bookingId]);

  // Handler to update payment status via backend API when customer clicks "CONFIRM PAYMENT"
  const handlePaymentUpdate = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(`http://localhost:9080/api/bookings/${bookingId}/pay?method=UPI`, 
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchBookingDetails(); // Instantly refresh layout variables mapping context
    } catch (error: any) {
      console.error("Payment registration crashed:", error);
      alert(error.response?.data?.error || "Failed to confirm payment on backend.");
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <CircularProgress color="primary" />
      </Box>
    );
  }

  if (!booking) {
    return (
      <Paper sx={{ p: 4, maxWidth: 600, mx: 'auto', mt: 4, textAlign: 'center' }} elevation={2}>
        <Typography variant="h6" color="error">Booking details could not be found.</Typography>
        <Button variant="contained" sx={{ mt: 2 }} onClick={() => navigate('/my-bookings')}>Go to My Bookings</Button>
      </Paper>
    );
  }

  const activeStep = getStatusStep(booking.status);

  return (
    <Box sx={{ maxWidth: 800, mx: 'auto', mt: 4, px: 2, mb: 6 }}>
      
      <Button startIcon={<ArrowBack />} onClick={() => navigate('/my-bookings')} sx={{ mb: 2, fontWeight: 'bold' }}>
        Back to My Bookings
      </Button>

      <Paper elevation={4} sx={{ p: 4, borderRadius: 4, bgcolor: '#ffffff', mb: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2, mb: 3 }}>
          <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
            Track Your Booking
          </Typography>
          <Chip 
            label={`ID: #${booking.id}`} 
            color="secondary" 
            variant="outlined" 
            sx={{ fontWeight: 'bold', fontSize: '1rem', py: 2 }} 
          />
        </Box>

        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Thank you for trusting <b>HomeEase</b>. Here is the live status of your home service deployment.
        </Typography>

        {/* THE STEPPER ANIMATION TRACKER */}
        <Box sx={{ width: '100%', my: 5 }}>
          <Stepper activeStep={activeStep} alternativeLabel>
            {steps.map((label, index) => (
              <Step key={label}>
                <StepLabel
                  sx={{
                    '& .MuiStepIcon-root': {
                      fontSize: '2rem',
                      color: `${index <= activeStep ? 'primary.main' : 'text.disabled'} !important`,
                    }
                  }}
                >
                  <Typography sx={{ fontWeight: index === activeStep ? 'bold' : 'normal', fontSize: '0.95rem' }}>
                    {label}
                  </Typography>
                </StepLabel>
              </Step>
            ))}
          </Stepper>
        </Box>

        <Divider sx={{ my: 4 }} />

        <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3 }}>
          Service Summary
        </Typography>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
          
          {/* Left Card: Customer Info */}
          <Card variant="outlined" sx={{ borderRadius: 3, bgcolor: '#fcfcfc' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <Build color="action" />
                <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>Job & Category</Typography>
              </Box>
              <Typography variant="body2" sx={{ mb: 1 }}>
                <b>Category:</b> {booking.serviceCategory?.toUpperCase()}
              </Typography>
              <Typography variant="body2" sx={{ mb: 1 }}>
                <b>Description:</b> {booking.problemDescription || "No specific instructions provided."}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'start', gap: 1, mt: 2 }}>
                <Home color="action" fontSize="small" />
                <Typography variant="body2">
                  <b>Address:</b> {booking.address}
                </Typography>
              </Box>
            </CardContent>
          </Card>

          {/* Right Card: Billing Info */}
          <Card variant="outlined" sx={{ borderRadius: 3, bgcolor: '#fcfcfc' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <CalendarMonth color="action" />
                <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>Schedule & Billing</Typography>
              </Box>
              <Typography variant="body2" sx={{ mb: 1 }}>
                <b>Service Date:</b> {booking.date ? new Date(booking.date).toLocaleDateString() : 'TBD'}
              </Typography>
              <Typography variant="body2" sx={{ mb: 1, display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <CurrencyRupee fontSize="inherit" />
                <b>Total Amount:</b> ₹{booking.price}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 2 }}>
                <CreditCard color="action" fontSize="small" />
                <Typography variant="body2">
                  <b>Payment Status:</b>{' '}
                  <Chip 
                    label={booking.paymentStatus || 'PENDING'} 
                    size="small" 
                    color={booking.paymentStatus === 'PAID' ? 'success' : 'warning'} 
                    sx={{ fontWeight: 'bold' }} 
                  />
                </Typography>
              </Box>
            </CardContent>
          </Card>

        </Box>

        {/* 📢 LIVE INFRASTRUCTURE TEXT NOTIFIER STATUS */}
        <Box sx={{ mt: 4, p: 2.5, bgcolor: '#f0f7ff', borderRadius: 3, border: '1px solid #c2e0ff', mb: 3 }}>
          <Typography variant="body2" color="primary.dark" sx={{ fontWeight: '500' }}>
            {activeStep === 0 && "🚀 Your request is listed! Our nearest technician will accept the job shortly."}
            {activeStep === 1 && "📞 Technician has been mapped! They will call you soon to confirm their arrival time."}
            {activeStep === 2 && "⚡ Work is currently in progress. Please inspect the service before confirmation."}
            {activeStep === 3 && "✅ Service completed successfully! Thank you for utilizing HomeEase."}
          </Typography>
        </Box>

        {/* ======================================================== */}
        {/* 🔒 RESTORED & UPGRADED CUSTOMER INTERLOCK PAYMENT OPTION LAYER */}
        {/* ======================================================== */}
        {booking.status?.toUpperCase() === 'COMPLETED' && booking.paymentStatus !== 'PAID' && (
          <Box sx={{ mt: 4, p: 3, border: '2px dashed #16a34a', borderRadius: 3, bgcolor: '#f0fdf4', textAlign: 'center' }}>
            <Typography variant="h6" sx={{ fontWeight: '700', color: '#166534', mb: 1 }}>
              🎉 Task Completed Successfully by Technician!
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Kindly confirm the completion of service by secure payment gateway checkout context.
            </Typography>
            <Button
              variant="contained"
              color="success"
              size="large"
              startIcon={<CheckCircle />}
              onClick={handlePaymentUpdate}
              sx={{ fontWeight: '900', px: 5, py: 1.5, borderRadius: 3, textTransform: 'none' }}
            >
              CONFIRM PAYMENT
            </Button>
          </Box>
        )}

      </Paper>
    </Box>
  );
}