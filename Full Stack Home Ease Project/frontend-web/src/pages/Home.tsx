import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
// 🎯 FIXED EXPORTS & IMPORT STRATEGY: Grid removed completely to prevent any typing mismatch overload
import { Typography, Container, Box, Chip, Paper, Button, CircularProgress } from '@mui/material';
import ServiceCard from '../components/common/ServiceCard';
import { Verified, Speed, Security, AutoAwesome, LockReset } from '@mui/icons-material';

// 🎯 PRESERVED FUNCTIONALITY: All your 12 service nodes remain 100% untouched
const services = [
  { title: 'Plumbing', icon: '🚰' },
  { title: 'Electrical', icon: '⚡' },
  { title: 'Cleaning', icon: '🧹' },
  { title: 'AC Repair', icon: '❄️' },
  { title: 'Painting', icon: '🎨' },
  { title: 'Pest Control', icon: '🐜' },
  { title: 'Carpentry', icon: '🔨' },
  { title: 'Home Salon', icon: '💅' },
  { title: 'Appliances', icon: '📺' },
  { title: 'Gardening', icon: '🌿' },
  { title: 'Packers', icon: '🚚' },
  { title: 'Car Wash', icon: '🚗' }
];

export default function Home() {
  const location = useLocation();
  const navigate = useNavigate();
  
  // ⏳ 10 Seconds Golden Countdown State Initialization
  const [countdown, setCountdown] = useState<number>(10);

  // 🎯 ROUTE VIOLATION CHECK: Intercepts if RouteGuard dropped an unauthorized route traffic node here
  const triggerUrlViolationAlert = location.state?.triggerUrlViolationAlert || false;

  // 🔄 REDIRECTION TIMER ENGINE: Ticks down from 10 to 0 if unauthorized entry is cached
  useEffect(() => {
    if (triggerUrlViolationAlert) {
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            
            // ========================================================
            // 🎯 CRITICAL CURE: Safe Asynchronous Micro-Task Redirection Reducer
            // ========================================================
            setTimeout(() => {
              // 1. Lock the persistent storage bridge before shifting domains
              localStorage.setItem('triggerLoginPrompt', 'true');
              
              // 2. Clear state weights and push profile context to auth screen smoothly
              navigate('/login', { 
                state: { triggerLoginAlert: true },
                replace: true 
              });
            }, 150);

            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [triggerUrlViolationAlert, navigate]);

  return (
    <Box sx={{ bgcolor: '#f8fafc', pb: 10 }}>
      
      {/* ========================================== */}
      {/* 🔒 CRITICAL UI OVERRIDE: Displays the Golden Prompt instead of standard banner if token leak is intercepted */}
      {/* ========================================== */}
      {triggerUrlViolationAlert ? (
        <Box 
          sx={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            minHeight: '75vh', 
            px: 2,
            pt: 4
          }}
        >
          <Paper 
            elevation={10} 
            sx={{ 
              p: 5, 
              maxWidth: 650, 
              textAlign: 'center', 
              borderRadius: 5,
              border: '2px solid #e5c158', // Premium light gold border framing
              background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', // Luxury dark layout wrapper
              boxShadow: '0 25px 50px rgba(0,0,0,0.4)'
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

            {/* 🏆 BADE BADE SUNHARE METALLIC AKSHAR AS DEMANDED FOR PROMPT */}
            <Typography 
              variant="h4" 
              sx={{ 
                fontWeight: '900', 
                letterSpacing: '0.5px',
                lineHeight: 1.4,
                mb: 4,
                background: 'linear-gradient(45deg, #f6d365 0%, #fda085 100%)', 
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                textTransform: 'uppercase'
              }}
            >
              YOU ARE NOT LOGGED IN, KINDLY LOGIN YOURSELF AND SEE THE ASSETS
            </Typography>

            <Box sx={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', mb: 3 }}>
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
              Redirecting you to the secure login gateway panel automatically...
            </Typography>

            <Button
              variant="contained"
              size="large"
              onClick={() => {
                localStorage.setItem('triggerLoginPrompt', 'true');
                navigate('/login', { state: { triggerLoginAlert: true }, replace: true });
              }}
              sx={{
                mt: 4,
                bgcolor: '#e5c158',
                color: '#0f172a',
                fontWeight: '900',
                px: 5,
                py: 1.8,
                borderRadius: 3,
                textTransform: 'none',
                boxShadow: '0px 4px 15px rgba(229, 193, 88, 0.2)',
                '&:hover': { bgcolor: '#d4af37' }
              }}
            >
              Log In Right Now
            </Button>
          </Paper>
        </Box>
      ) : (
        /* 🌟 ORIGINAL PREMIUM HERO BANNER SECTION (Rendered if standard flow is active) */
        <Box 
          sx={{ 
            background: 'linear-gradient(135deg, #e0f2fe 0%, #eff6ff 50%, #ffffff 100%)',
            pt: 8,
            pb: 8,
            borderBottom: '1px solid #e2e8f0',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          <AutoAwesome sx={{ position: 'absolute', left: '10%', top: '20%', color: 'rgba(25, 118, 210, 0.1)', fontSize: '3rem' }} />
          <AutoAwesome sx={{ position: 'absolute', right: '12%', bottom: '25%', color: 'rgba(25, 118, 210, 0.1)', fontSize: '2.5rem' }} />

          <Container maxWidth="md">
            <Chip 
              icon={<Verified sx={{ fontSize: '1rem !important', color: '#1d4ed8 !important' }} />} 
              label="India's Most Trusted Home Services Network" 
              sx={{ 
                bgcolor: '#dbeafe', 
                color: '#1e40af', 
                fontWeight: '700', 
                mb: 3, 
                px: 1,
                boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
              }} 
            />

            <Typography 
              variant="h2" 
              sx={{ 
                fontWeight: '900', 
                color: '#1e3a8a', 
                mb: 2,
                letterSpacing: '-1px',
                fontSize: { xs: '2.5rem', sm: '3.5rem' }
              }}
            >
              Professional Home Services
            </Typography>

            <Typography 
              variant="h6" 
              sx={{ 
                color: '#475569', 
                maxWidth: '600px', 
                mx: 'auto', 
                fontWeight: '500',
                lineHeight: 1.6,
                mb: 5
              }}
            >
              Book verified technicians at your doorstep in minutes. Quality work guaranteed.
            </Typography>

            {/* 🛡️ TRUST INFRASTRUCTURE STATS WIDGET ROW */}
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, maxWidth: '800px', mx: 'auto', width: '100%' }}>
              
              <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 calc(33.33% - 16px)' }, maxWidth: { sm: 'calc(33.33% - 16px)' } }}>
                <Paper elevation={0} sx={{ p: 2, borderRadius: 3, bgcolor: 'rgba(255,255,255,0.8)', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: 1.5, height: '100%' }}>
                  <Verified sx={{ color: '#16a34a' }} />
                  <Typography variant="subtitle2" sx={{ fontWeight: '700', color: '#334155', textAlign: 'left' }}>
                    100% Verified <br /><Box component="span" sx={{ fontWeight: '500', color: '#64748b' }}>Experts</Box>
                  </Typography>
                </Paper>
              </Box>

              <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 calc(33.33% - 16px)' }, maxWidth: { sm: 'calc(33.33% - 16px)' } }}>
                <Paper elevation={0} sx={{ p: 2, borderRadius: 3, bgcolor: 'rgba(255,255,255,0.8)', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: 1.5, height: '100%' }}>
                  <Speed sx={{ color: '#ea580c' }} />
                  <Typography variant="subtitle2" sx={{ fontWeight: '700', color: '#334155', textAlign: 'left' }}>
                    45 Mins Fast <br /><Box component="span" sx={{ fontWeight: '500', color: '#64748b' }}>Doorstep Arrival</Box>
                  </Typography>
                </Paper>
              </Box>

              <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 calc(33.33% - 16px)' }, maxWidth: { sm: 'calc(33.33% - 16px)' } }}>
                <Paper elevation={0} sx={{ p: 2, borderRadius: 3, bgcolor: 'rgba(255,255,255,0.8)', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: 1.5, height: '100%' }}>
                  <Security sx={{ color: '#2563eb' }} />
                  <Typography variant="subtitle2" sx={{ fontWeight: '700', color: '#334155', textAlign: 'left' }}>
                    Insurance Covered <br /><Box component="span" sx={{ fontWeight: '500', color: '#64748b' }}>Safe Services</Box>
                  </Typography>
                </Paper>
              </Box>

            </Box>
          </Container>
        </Box>
      )}

      {/* 🗂️ FLEX BOX CATEGORIES SECTION */}
      <Container sx={{ mt: 6 }}>
        <Box sx={{ mb: 4, display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box sx={{ width: '6px', height: '24px', bgcolor: '#1976d2', borderRadius: 1 }} />
          <Typography variant="h5" sx={{ fontWeight: '800', color: '#0f172a' }}>
            Explore Available Services
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
          {services.map((service) => (
            <Box 
              key={service.title}
              sx={{ 
                flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 16px)', md: '1 1 calc(25% - 24px)' }, 
                maxWidth: { sm: 'calc(50% - 16px)', md: 'calc(25% - 24px)' } 
              }}
            >
              <ServiceCard title={service.title} icon={service.icon} />
            </Box>
          ))}
        </Box>
      </Container>

    </Box>
  );
}