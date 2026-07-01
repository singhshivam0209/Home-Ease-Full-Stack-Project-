import { useState, useEffect } from 'react';
import { TextField, Button, Paper, Typography, Box, Link, InputAdornment, IconButton, Container } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom'; // 🎯 PRESERVED & CONNECTED: Router hooks
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { useNotification } from '../context/NotificationContext'; // 🎯 NEW: Premium Global Notification Context Hook
import { Lock, AlternateEmail, Visibility, VisibilityOff, AccountCircle } from '@mui/icons-material';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false); // New cosmetic state to toggle password view
  const { login } = useAuth();
  const navigate = useNavigate();
  const { showNotification } = useNotification(); // 🎯 Fancy Snap-bar Alert Hook Invocation
  const location = useLocation(); // 🎯 NEW LOGIC: Dynamic redirection memory parameters ko pakadega

  // ========================================================
  // 🎯 FIXED NOTIFIER LAYER WITH DUAL INTERLOCK ENGINE
  // ========================================================
  useEffect(() => {
    // 💡 LOCAL VARIABLE DEFINITION: Combines both persistent memory bridge and transient router state signals
    const shouldPrompt = localStorage.getItem('triggerLoginPrompt') === 'true' || location.state?.triggerLoginAlert;
    
    if (shouldPrompt) {
      // ⚡ SAFE BUFFER DELAY: 150ms buffer layout execution eliminates component unmounting state overlaps
      const timer = setTimeout(() => {
        showNotification("Fill Your Details Here To See The Database Contents.👇👇", "info");
      }, 150);

      // System cleanup loops: Clear session keys instantly to block endless notification loops on user refresh action
      localStorage.removeItem('triggerLoginPrompt');
      window.history.replaceState({}, document.title);

      return () => clearTimeout(timer);
    }
  }, [location.state, showNotification]);

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      // 🎯 PRESERVED FUNCTIONALITY 1: Exact same API Gateway router endpoint request
      const res = await axios.post('http://localhost:9080/api/auth/login', { email, password });
      
      // 🎯 PRESERVED FUNCTIONALITY 2: Debug log lines preserved safely
      console.log("Login Backend Response:", res.data); 

      // 🎯 PRESERVED FUNCTIONALITY 3: Exact same validation mapping
      const actualToken = res.data.token;

      // 🎯 PRESERVED FUNCTIONALITY 4: Strict token conditional router logic intact
      if (actualToken) {
        localStorage.setItem('token', actualToken); 
        
        // ========================================================
        // 🎯 CRITICAL HOT-FIX: Dynamic session enrollment storage token
        // ========================================================
        localStorage.setItem('userEmail', email); // Stores active input email globally to wipe out 'Session Expired' bugs!
        
        login(res.data); 
        
        // 🎯 FANCY ALERT UPDATE: Success message instead of ugly default pop-up
        showNotification(`Welcome back, ${res.data.fullName || 'User'}!`, 'success');
        
        // 🎯 INTELLIGENT REDIRECT: Agar user kisi protected route (jaise /my-bookings) se block hoke aaya tha, 
        // toh login ke baad use wapas wahi bhejega, nahi toh uske basic role route par raw forward karega.
        const originalDestination = location.state?.from?.pathname || (res.data.role === 'TECHNICIAN' ? '/technician/dashboard' : '/');
        navigate(originalDestination);
      } else {
        console.error("ALERT: Backend ne token nahi bheja! Data aaya:", res.data);
        
        // 🎯 FANCY ALERT UPDATE: Token missing error notification
        showNotification("Login failed: Token missing from server response!", "error");
      }

    } catch (error) {
      console.error("Login API Error:", error);
      
      // 🎯 FANCY ALERT UPDATE: Bad credentials toast message
      showNotification("Invalid email credentials or password. Try again.", "error");
    }
  };

  return (
    <Container maxWidth="xs" sx={{ mt: 10, mb: 6 }}>
      {/* 🌟 PREMIUM CARD DECORATION: Top line accent gradient layout, smooth physics shadows */}
      <Paper 
        elevation={6} 
        sx={{ 
          p: 4.5, 
          borderRadius: 4, 
          position: 'relative',
          overflow: 'hidden',
          borderTop: '8px solid #1976d2', // Matches perfectly with HomeEase main layout brand color
          background: 'linear-gradient(to bottom, #ffffff, #fafafa)',
          transition: 'transform 0.3s, box-shadow 0.3s',
          '&:hover': {
            boxShadow: '0px 10px 28px rgba(0, 0, 0, 0.15)'
          }
        }}
      >
        {/* Top Centered Avatar Ring Badge */}
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 2 }}>
          <Box sx={{ bgcolor: 'rgba(25, 118, 210, 0.08)', p: 1.5, borderRadius: '50%', mb: 1 }}>
            <AccountCircle sx={{ color: '#1976d2', fontSize: '2.5rem' }} />
          </Box>
          <Typography variant="h5" sx={{ fontWeight: '800', color: '#1a237e', textAlign: 'center', letterSpacing: '-0.3px' }}>
            Login to HomeEase
          </Typography>
        </Box>

        <form onSubmit={handleLogin}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3.5, mt: 2 }}>
            
            {/* 📧 DECORATED EMAIL INPUT */}
            <TextField 
              label="Email Address" 
              type="email" 
              required 
              fullWidth
              value={email}
              onChange={(e) => setEmail(e.target.value)} 
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <AlternateEmail color="action" fontSize="small" />
                    </InputAdornment>
                  ),
                },
              }}
              sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }}
            />

            {/* 🔒 DECORATED PASSWORD INPUT (With built-in reveal eyes switch) */}
            <TextField 
              label="Password" 
              type={showPassword ? 'text' : 'password'} 
              required 
              fullWidth
              value={password}
              onChange={(e) => setPassword(e.target.value)} 
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <Lock color="action" fontSize="small" />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                        {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
              sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }}
            />

            {/* 🚀 HIGH-FIDELITY SUBMIT BUTTON */}
            <Button 
              type="submit" 
              variant="contained" 
              color="primary" 
              size="large"
              sx={{ 
                fontWeight: 'bold', 
                fontSize: '1rem',
                py: 1.5, 
                textTransform: 'none', 
                borderRadius: 3,
                boxShadow: '0px 4px 12px rgba(25, 118, 210, 0.3)',
                transition: 'all 0.3s',
                '&:hover': {
                  bgcolor: '#1565c0',
                  boxShadow: '0px 6px 18px rgba(25, 118, 210, 0.45)',
                  transform: 'translateY(-1px)'
                }
              }}
            >
              Login
            </Button>

            {/* 👥 ACCOUNT REDIRECT SEGMENT */}
            <Typography sx={{ textAlign: 'center', color: 'text.secondary', fontWeight: '500', fontSize: '0.95rem' }}>
              Don't have an account?{' '}
              <Link href="/register" underline="hover" sx={{ fontWeight: '700', color: '#1976d2' }}>
                Register here
              </Link>
            </Typography>

          </Box>
        </form>
      </Paper>
    </Container>
  );
}