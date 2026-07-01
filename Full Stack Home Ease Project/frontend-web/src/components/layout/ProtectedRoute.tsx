import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Box, Typography, Paper, CircularProgress } from '@mui/material';
import { LockReset } from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext'; // 🎯 PRESERVED: Role checks ke liye authentic user mapping
import { useNotification } from '../../context/NotificationContext'; // 🎯 PRESERVED: Fancy snap-bar toast connector
import type { ReactElement } from 'react';

interface ProtectedRouteProps {
  children: ReactElement;
  allowedRole?: 'TECHNICIAN' | 'CUSTOMER' | 'ADMIN'; // 🎯 PRESERVED: Strict role validation parameter template
}

export default function ProtectedRoute({ children, allowedRole }: ProtectedRouteProps) {
  const token = localStorage.getItem('token');
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth(); // Auth Context se logged-in user aur uska current role fetch kiya
  const { showNotification } = useNotification(); // Notification hook object instantiation
  
  // 🎯 AIRTIGHT AUTH CHECK: Stringified 'null' aur 'undefined' ko bhedbhav kiye bina block karega
  const isAuthenticated = token && token !== 'null' && token !== 'undefined';

  // ⏳ 10 Seconds Counter State
  const [countdown, setCountdown] = useState(10);

  // 🛠️ DEBUG LOG: F12 console mein check karne ke liye ki router kya read kar raha hai
  console.log("ProtectedRoute - Token Raw Value:", token, "| Is Authenticated:", !!isAuthenticated, "| User Role:", user?.role);

  // 🎯 CRITICAL SYSTEM CORRECTION FLAG: If token exists but user role is undefined/null, treat as unauthenticated!
  const shouldShowAlert = !isAuthenticated || (!user && token);

  // 🔄 EFFECT 1: Handle Unauthenticated/Expired Token Users (10 Seconds Golden Countdown Ticker)
  useEffect(() => {
    // Agar user logged-in nahi hai ya token invalid/expired hai, tabhi timer initialization pipeline run karo
    if (shouldShowAlert) {
      const timer = setInterval(() => {
        setCountdown((prev) => {//prev represents the current value of countdown.
          if (prev <= 1) {
            clearInterval(timer);// here timer us chalte huye setInterval loop ki unique ID hai.
            // Expired token clean-up to prevent infinite state corruptions.
            localStorage.removeItem('token');
            localStorage.setItem('triggerLoginPrompt', 'true');
            // 10 Sec khatam hote hi user ko navigate karo aur login page ke liye payload bhejo
            navigate('/login', { 
              state: { from: location  }, 
              replace: true 
            });
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [shouldShowAlert, navigate, location]);

  // 🔄 EFFECT 2: Role Authorization Enforcement (Customer vs Technician Cross-Route Protection)
  useEffect(() => {
    // Agar user valid logged in hai, lekin role mismatch hai
    if (isAuthenticated && user && allowedRole && user.role !== allowedRole) {
      
      // 💥 FANCY TOAST AT PRODUCTION LEVEL: Instantly fires a red error snap-bar alert on screen UI
      showNotification(`Access Denied! This section is strictly restricted to authorized personnel only.`, 'error');
      
      // Role validation fallback redirection routing path algorithm rules:
      const fallbackRedirect = user.role === 'TECHNICIAN' ? '/technician/dashboard' : '/';
      navigate(fallbackRedirect, { replace: true });
    }
  }, [isAuthenticated, allowedRole, user, navigate, showNotification]);


  // ==========================================
  // 🛑 CRITICAL ORDER FIXED (THE SPINNER KILLER):
  // Agar user ke pass token nahi hai, YA uska token saved hai par role 'undefined' aa raha hai (Expired State),
  // toh infinite blue loader loop mein screen freeze mat karo! Direct aapka sunhare aksharon wala counter prompt render karo!
  // ==========================================
  if (shouldShowAlert) {
    return (
      <Box 
        sx={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          minHeight: '70vh', 
          px: 2,
          background: 'transparent'
        }}
      >
        <Paper 
          elevation={8} 
          sx={{ 
            p: 5, 
            maxWidth: 650, 
            textAlign: 'center', 
            borderRadius: 5,
            border: '2px solid #e5c158', // Light gold border framing
            background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', // Premium dark background wrapper
            boxShadow: '0 20px 40px rgba(0,0,0,0.35)'
          }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
            <Box 
              sx={{ 
                bgcolor: 'rgba(229, 193, 88, 0.1)', 
                p: 2, 
                borderRadius: '50%',
                animation: 'pulse 2s infinite ease-in-out',
                '@keyframes pulse': {
                  '0%': { transform: 'scale(1)', boxShadow: '0 0 0 0 rgba(229, 193, 88, 0.4)' },
                  '70%': { transform: 'scale(1.05)', boxShadow: '0 0 0 15px rgba(229, 193, 88, 0)' },
                  '100%': { transform: 'scale(1)' }
                }
              }}
            >
              <LockReset sx={{ color: '#e5c158', fontSize: '3.5rem' }} />
            </Box>
          </Box>

          {/* 🏆 PRESERVED & EXACT STRING MATCHED AS DEMANDED */}
          <Typography 
            variant="h4" 
            sx={{ 
              fontWeight: '900', 
              letterSpacing: '0.5px',
              lineHeight: 1.4,
              mb: 4,
              background: 'linear-gradient(45deg, #f6d365 0%, #fda085 100%)', // Luxury gold metallic shade
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textTransform: 'uppercase'
            }}
          >
            YOU HAVE NOT LOGGED IN YET . KINDLY LOGIN TO SEE ALL YOUR BOOKINGS
          </Typography>

          <Box sx={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
            <CircularProgress 
              variant="determinate" 
              value={(countdown / 10) * 100} 
              size={80}
              thickness={5}
              sx={{ color: '#e5c158' }}
            />
            <Box 
              sx={{ 
                top: 0, left: 0, bottom: 0, right: 0, 
                position: 'absolute', display: 'flex', 
                alignItems: 'center', justifyContent: 'center' 
              }}
            >
              <Typography variant="h5" component="div" sx={{ fontWeight: '800', color: '#ffffff' }}>
                {countdown}s
              </Typography>
            </Box>
          </Box>

          <Typography variant="body1" sx={{ color: '#94a3b8', mt: 1, fontWeight: '500' }}>
            Redirecting you to the secure login portal automatically...
          </Typography>
        </Paper>
      </Box>
    );
  }

  // 🛑 CONDITION 3: Agar token valid hai par Auth Context se async payload fetch ho raha hai, tabhi loader dikhao.
  if (user === undefined) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <CircularProgress size={50} color="primary" />
      </Box>
    );
  }

  // 🛑 CONDITION 4: Role mismatch state check filter execution. 
  if (allowedRole && user && user.role !== allowedRole) {
    return null;
  }

  // ✅ CONDITION 5: Passthrough authorization success checkpoint! 
  return children;
}