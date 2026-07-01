import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Paper, Typography, Card, CardContent, Button, Chip, CircularProgress } from '@mui/material';
import { useAuth } from '../context/AuthContext';
import { Build, CalendarMonth, CurrencyRupee, LocalActivity, RateReview } from '@mui/icons-material'; // 🎯 Added RateReview Icon
import axios from 'axios';

export default function MyBookings() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserBookings = async () => {
      if (!user?.email) return;
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`http://localhost:9080/api/bookings/customer/${user.email}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setBookings(response.data);
      } catch (error) {
        console.error("Error fetching customer bookings:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserBookings();
  }, [user]);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: 900, mx: 'auto', mt: 4, px: 2, mb: 6 }}>
      <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1, color: 'primary.main' }}>
        My Bookings History
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        Manage and track the real-time status of all your service requests.
      </Typography>

      {bookings.length === 0 ? (
        <Paper sx={{ p: 5, textAlign: 'center', borderRadius: 3 }} elevation={2}>
          <Typography variant="h6" color="text.secondary">You haven't booked any services yet.</Typography>
          <Button variant="contained" color="primary" sx={{ mt: 2 }} onClick={() => navigate('/')}>
            Book A Service Now
          </Button>
        </Paper>
      ) : (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {bookings.map((booking) => (
            <Card 
              key={booking.id}
              elevation={3} 
              sx={{ borderRadius: 3, borderLeft: '6px solid #1976d2', '&:hover': { boxShadow: 6 } }}
            >
              <CardContent sx={{ p: 3, '&:last-child': { pb: 3 } }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', flexWrap: 'wrap', gap: 2 }}>
                  
                  {/* Left Section: Info and Details */}
                  <Box sx={{ flex: '1 1 300px' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <Build color="primary" fontSize="small" />
                      <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                        {booking.serviceCategory?.toUpperCase()}
                      </Typography>
                    </Box>
                    
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                      <b>Description:</b> {booking.problemDescription || 'No description'}
                    </Typography>

                    <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap', mt: 2 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <CalendarMonth fontSize="inherit" color="action" />
                        <Typography variant="caption" color="text.secondary">
                          Date: {booking.date ? new Date(booking.date).toLocaleDateString() : 'TBD'}
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <CurrencyRupee fontSize="inherit" color="action" />
                        <Typography variant="caption" color="text.secondary">
                          Price: <b>₹{booking.price}</b>
                        </Typography>
                      </Box>
                    </Box>
                  </Box>

                  {/* Right Section: Badges & Live Status Buttons */}
                  <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: { xs: 'flex-start', sm: 'flex-end' }, gap: 1.5 }}>
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <Chip 
                        label={booking.status || 'NEW'} 
                        color={booking.status === 'COMPLETED' ? 'success' : 'primary'} 
                        size="small" 
                        sx={{ fontWeight: 'bold' }}
                      />
                      <Chip 
                        label={booking.paymentStatus || 'PENDING'} 
                        color={booking.paymentStatus === 'PAID' ? 'success' : 'warning'} 
                        variant="outlined"
                        size="small" 
                        sx={{ fontWeight: 'bold' }}
                      />
                    </Box>
                    
                    <Button 
                      variant="contained" 
                      color="secondary" 
                      size="small"
                      fullWidth
                      startIcon={<LocalActivity />}
                      onClick={() => navigate(`/track/${booking.id}`)}
                      sx={{ fontWeight: 'bold', textTransform: 'none', borderRadius: 2 }}
                    >
                      Track Live Status
                    </Button>

                    {/* 🎯 NEW: Give Feedback Button (Only shown when job is COMPLETED) */}
                    {booking.status === 'COMPLETED' && (
                      <Button 
                        variant="outlined" 
                        color="primary" 
                        size="small"
                        fullWidth
                        startIcon={<RateReview />}
                        onClick={() => navigate('/feedback', {
                          state: {
                            bookingId: booking.id,
                            technicianId: booking.technicianId,
                            technicianName: booking.technicianName || 'Our Certified Specialist'
                          }
                        })}
                        sx={{ 
                          fontWeight: 'bold', 
                          textTransform: 'none', 
                          borderRadius: 2,
                          borderWidth: 2,
                          '&:hover': { borderWidth: 2 }
                        }}
                      >
                        Give Feedback
                      </Button>
                    )}
                  </Box>

                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}
    </Box>
  );
}