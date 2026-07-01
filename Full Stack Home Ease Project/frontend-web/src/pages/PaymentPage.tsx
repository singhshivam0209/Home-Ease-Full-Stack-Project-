import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Container, Paper, Typography, Box, Radio, RadioGroup, FormControlLabel, Button, CircularProgress } from '@mui/material';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import PaymentsIcon from '@mui/icons-material/Payments';

export default function PaymentPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { bookingId, price, category } = location.state || { price: 0, category: 'Service' };
  
  const [method, setMethod] = useState('upi');
  const [loading, setLoading] = useState(false);

  const handlePay = () => {
    setLoading(true);
    // Asli gateway ki tarah 2 second ka delay
    setTimeout(() => {
      setLoading(false);
      navigate('/booking-success', { state: { bookingId, category } });
    }, 2000);
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 8 }}>
      <Paper elevation={4} sx={{ p: 4, borderRadius: 4, textAlign: 'center' }}>
        <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold' }}>Checkout</Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary', mb: 3 }}>
          Pay for <b>{category}</b> Service
        </Typography>

        <Box sx={{ bgcolor: '#f0f7ff', p: 2, borderRadius: 2, mb: 4 }}>
          <Typography variant="h4" sx={{ color: 'primary.main', fontWeight: 'bold' }}>₹{price}</Typography>
        </Box>

        <RadioGroup value={method} onChange={(e) => setMethod(e.target.value)}>
          <Paper variant="outlined" sx={{ mb: 2, p: 1, borderColor: method === 'upi' ? 'primary.main' : '#ddd' }}>
            <FormControlLabel value="upi" control={<Radio />} label={
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <AccountBalanceWalletIcon color="primary" /> UPI (GPay, PhonePe, Paytm)
              </Box>
            } />
          </Paper>

          <Paper variant="outlined" sx={{ mb: 2, p: 1, borderColor: method === 'card' ? 'primary.main' : '#ddd' }}>
            <FormControlLabel value="card" control={<Radio />} label={
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <CreditCardIcon color="primary" /> Debit / Credit Card
              </Box>
            } />
          </Paper>

          <Paper variant="outlined" sx={{ mb: 4, p: 1, borderColor: method === 'cash' ? 'primary.main' : '#ddd' }}>
            <FormControlLabel value="cash" control={<Radio />} label={
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <PaymentsIcon color="primary" /> Cash After Service
              </Box>
            } />
          </Paper>
        </RadioGroup>

        <Button 
          fullWidth 
          variant="contained" 
          size="large" 
          onClick={handlePay}
          disabled={loading}
          sx={{ py: 1.5, fontSize: '1.1rem', borderRadius: 10 }}
        >
          {loading ? <CircularProgress size={24} color="inherit" /> : `Pay ₹${price}`}
        </Button>
      </Paper>
    </Container>
  );
}