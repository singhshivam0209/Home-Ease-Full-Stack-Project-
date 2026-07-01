import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { TextField, Button, Typography, Paper, Box, Alert, Divider } from '@mui/material';
import axios from 'axios';
import { useAuth } from '../context/AuthContext'; // User detail tracking context
import { useNotification } from '../context/NotificationContext'; // 🎯 NEW: Global Fancy Notification Context Hook

export default function BookingForm() {
  const { category } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth(); 
  const { showNotification } = useNotification(); // 🎯 Fancy Alert Controller Invocation

  const [price, setPrice] = useState(0);
  const [formData, setFormData] = useState({
    customerName: user?.fullName || '', 
    customerPhone: '',
    problemDescription: '',
    address: '',
    date: '' // Appointment Date
  });

  // 📅 NEW HELPER: Aaj ki local system date ko YYYY-MM-DD format mein return karega
  const getTodayDateString = () => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0'); // Months 0-indexed hote hain
    const dd = String(today.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  // 1. PRICE LOGIC: Preserved dynamic pricing engine based on categories
  useEffect(() => {
    const priceMap: { [key: string]: number } = {
      plumbing: 250,
      electrical: 350,
      "ac repair": 600,
      painting: 2000,
      "pest control": 800,
      "home salon": 1000,
      appliances: 400,
      gardening: 500,
      packers: 3000,
      "car wash": 400
    };
    setPrice(priceMap[category?.toLowerCase() || ""] || 300);
  }, [category]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user?.email) {
      // 🎯 FANCY ALERT UPDATE: Session verification check
      showNotification("Session expired. Please login again to book a service.", "warning");
      navigate('/login');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      
      // Full Payload: Preserved 100% exact backend mapping attributes
      const bookingPayload = {
        customerName: formData.customerName,
        customerPhone: formData.customerPhone,
        problemDescription: formData.problemDescription,
        address: formData.address,
        date: formData.date ? `${formData.date}T00:00:00` : null, // Maps to Java LocalDateTime
        serviceCategory: category, 
        price: price, 
        customerEmail: user.email, 
        customerId: user.id || 1,  
        serviceId: Math.floor(1000 + Math.random() * 9000), 
        status: "NEW", 
        paymentMethod: "CASH_OR_UPI", 
        paymentStatus: "PENDING" 
      };

      console.log("Sending Full Payload to Backend:", bookingPayload);

      const response = await axios.post('http://localhost:9080/api/bookings/create', 
        bookingPayload,
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );
      
      const generatedBookingId = response.data?.id || 'N/A';
      
      // 🎯 FANCY ALERT UPDATE: Kamyab booking message
      showNotification(`Booking Request Initialized Successfully! Estimated Bill: ₹${price}`, "success");
      
      navigate('/payment', { 
        state: { 
          bookingId: generatedBookingId, 
          category: category, 
          price: price 
        } 
      });

    } catch (error) {
      console.error("Booking Error:", error);
      // 🎯 FANCY ALERT UPDATE: Error state alert
      showNotification('Failed to submit request. Please check if your backend services are running.', 'error');
    }
  };

  return (
    <Paper elevation={3} sx={{ p: 4, maxWidth: 600, mx: 'auto', mt: 4, borderRadius: 3 }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: '900', color: 'primary.main', letterSpacing: '-0.5px' }}>
        Confirm Your Booking
      </Typography>
      
      <Typography variant="subtitle1" sx={{ mb: 3, color: 'text.secondary' }}>
        Service Category: <Box component="span" sx={{ color: '#0f172a', fontWeight: '800' }}>{category?.toUpperCase()}</Box>
      </Typography>

      <Alert severity="info" sx={{ mb: 4, fontSize: '1rem', fontWeight: '500', borderRadius: '8px' }}>
        Estimated Service Charge: <b>₹{price}</b>
      </Alert>

      <form onSubmit={handleSubmit}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          
          <TextField 
            label="Your Full Name" 
            required 
            fullWidth
            value={formData.customerName}
            onChange={(e) => setFormData({...formData, customerName: e.target.value})} 
          />
          
          <TextField 
            label="Phone Number" 
            required 
            fullWidth
            value={formData.customerPhone} // Fixed: Added value data-binding
            onChange={(e) => setFormData({...formData, customerPhone: e.target.value})} 
          />

          {/* 📅 FIXED DATE FIELD WITH PAST DATE RESTRICTION */}
          <TextField 
            label="Preferred Service Date" 
            type="date"
            required 
            fullWidth
            value={formData.date} // Fixed: Added value data-binding
            onChange={(e) => setFormData({...formData, date: e.target.value})} 
            // Logical Reason: slotProps standard input configuration rules calendar constraints target set karta hai
            slotProps={{
              inputLabel: {
                shrink: true,
              },
              htmlInput: {
                min: getTodayDateString() // 🎯 LOCK: Aaj se pehle ki saari dates calendar mein freeze (disabled) ho jaayengi
              }
            }}
          />
          
          <TextField 
            label="Complete Address" 
            required 
            multiline 
            rows={2}
            value={formData.address} // Fixed: Added value data-binding
            onChange={(e) => setFormData({...formData, address: e.target.value})} 
          />
          
          <TextField 
            label="Describe the issue (optional)" 
            multiline 
            rows={3}
            value={formData.problemDescription} // Fixed: Added value data-binding
            onChange={(e) => setFormData({...formData, problemDescription: e.target.value})} 
          />

          <Divider sx={{ my: 1, fontWeight: '700', color: 'text.secondary', fontSize: '0.85rem' }}>Payment Information</Divider>
          
          <Box sx={{ p: 2, bgcolor: '#f8fafc', borderRadius: 2, border: '1px dashed #cbd5e1' }}>
            <Typography variant="body2" sx={{ color: '#475569', mb: 0.5 }}>
              • Mode of Payment: <Box component="span" sx={{ fontWeight: '700', color: '#0f172a' }}>Cash / UPI after service</Box>
            </Typography>
            <Typography variant="body2" sx={{ color: '#475569' }}>
              • No advance payment required. Default status will be set to <Box component="span" sx={{ color: '#ea580c', fontWeight: '700' }}>PENDING</Box>.
            </Typography>
          </Box>

          <Button 
            type="submit" 
            variant="contained" 
            size="large" 
            color="primary"
            sx={{ 
              py: 1.5, 
              fontWeight: 'bold', 
              fontSize: '1.1rem',
              borderRadius: '8px',
              textTransform: 'none',
              boxShadow: '0 4px 12px rgba(25, 118, 210, 0.2)',
              '&:hover': {
                boxShadow: '0 6px 16px rgba(25, 118, 210, 0.3)',
              }
            }}
          >
            Confirm Booking — ₹{price}
          </Button>
        </Box>
      </form>
    </Paper>
  );
}