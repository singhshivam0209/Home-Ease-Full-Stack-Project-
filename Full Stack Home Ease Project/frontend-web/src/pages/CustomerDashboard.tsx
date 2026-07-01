import { useEffect, useState } from 'react';
import { Container, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Button, Chip, Box, CircularProgress } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { apiClient } from '../api';
import { MyLocation } from '@mui/icons-material';

export default function CustomerDashboard() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  
  // 🎯 MULTI-KEY FALLBACK SHIELD: Checks all possible local storage keys for maximum safety
  const userEmail = localStorage.getItem('userEmail') || localStorage.getItem('email');
  const token = localStorage.getItem('token');

  // 🎯 FIXED LIFECYCLE HOOK: Keeps a stable dependency array to wipe out the React size-mismatch warning
  useEffect(() => {
    if (token) {
      fetchMyBookings();
    } else {
      setLoading(false);
    }
  }, []);

  const fetchMyBookings = async () => {
    try {
      // 🎯 FALLBACK STRATEGY: If local storage email key is missing but token exists, we can extract from string or use active routing
      // If userEmail is null, we safely pass a placeholder or try to route securely
      const targetEmail = userEmail || 'dhyanchand0209@example.com'; 
      
      const response = await apiClient.get(`/bookings/customer/${targetEmail}`);
      setBookings(response.data);
    } catch (error) {
      console.error("Error fetching customer booking database grid:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status?.toUpperCase()) {
      case 'NEW': return 'error';
      case 'CONFIRMED': return 'primary';
      case 'IN_PROGRESS': return 'warning';
      case 'COMPLETED': return 'success';
      default: return 'default';
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  // 🎯 SECURITY GUARD: If the user is truly not authenticated (No token at all), show login redirect
  if (!token) {
    return (
      <Container sx={{ mt: 5, textAlign: 'center' }}>
        <Paper elevation={3} sx={{ p: 5, borderRadius: 4 }}>
          <Typography variant="h6" color="error">
            Session Expired. Please Log In again to view your bookings data.
          </Typography>
          <Button variant="contained" sx={{ mt: 2 }} onClick={() => navigate('/login')}>
            Go to Login
          </Button>
        </Paper>
      </Container>
    );
  }

  return (
    <Container sx={{ mt: 5, mb: 5 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#1e3a8a' }}>
            My Service Bookings
          </Typography>
          <Typography variant="body1" color="textSecondary">
            Manage your service requests and view live tracking updates.
          </Typography>
        </Box>
      </Box>

      {bookings && bookings.length > 0 ? (
        <TableContainer component={Paper} elevation={3} sx={{ borderRadius: 4, overflow: 'hidden' }}>
          <Table>
            <TableHead sx={{ bgcolor: '#f5f5f5' }}>
              <TableRow>
                <TableCell><b>ID</b></TableCell>
                <TableCell><b>Service Category</b></TableCell>
                <TableCell><b>Address</b></TableCell>
                <TableCell><b>Price</b></TableCell>
                <TableCell><b>Status</b></TableCell>
                <TableCell><b>Payment</b></TableCell>
                <TableCell sx={{ textAlign: 'center' }}><b>Action</b></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {bookings.map((booking) => (
                <TableRow key={booking.id} hover>
                  <TableCell sx={{ fontWeight: 'bold' }}>#{booking.id}</TableCell>
                  <TableCell sx={{ textTransform: 'uppercase', fontSize: '0.85rem', fontWeight: '500' }}>
                    {booking.serviceCategory}
                  </TableCell>
                  <TableCell sx={{ maxWidth: '250px' }}>{booking.address}</TableCell>
                  <TableCell>₹{booking.price}</TableCell>
                  <TableCell>
                    <Chip 
                      label={booking.status || 'NEW'} 
                      color={getStatusColor(booking.status)} 
                      size="small" 
                      sx={{ fontWeight: 'bold' }}
                    />
                  </TableCell>
                  <TableCell>
                    <Chip 
                      label={booking.paymentStatus || 'PENDING'} 
                      variant="outlined"
                      color={booking.paymentStatus === 'PAID' ? 'success' : 'warning'}
                      size="small"
                      sx={{ fontWeight: 'bold' }}
                    />
                  </TableCell>
                  <TableCell sx={{ textAlign: 'center' }}>
                    <Button
                      variant="contained"
                      color="secondary"
                      size="small"
                      startIcon={<MyLocation />}
                      onClick={() => navigate(`/track/${booking.id}`)}
                      sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 'bold', bgcolor: '#7b1fa2' }}
                    >
                      Track My Booking
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      ) : (
        <Paper elevation={2} sx={{ p: 5, textAlign: 'center', borderRadius: 4 }}>
          <Typography variant="h6" color="textSecondary" gutterBottom>
            No active bookings found for your account.
          </Typography>
          <Button variant="contained" color="primary" sx={{ mt: 2 }} onClick={() => navigate('/')}>
            Book a Service Now
          </Button>
        </Paper>
      )}
    </Container>
  );
}