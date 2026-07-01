import { useNavigate } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { useAuth } from '../../context/AuthContext'; // Exact same context import path
import { Handyman, History, Login, PersonAdd, Logout, Home } from '@mui/icons-material';

export default function Navbar() {
  const { user, logout } = useAuth(); // Exact same state variables preserved
  const navigate = useNavigate();

  return (
    <AppBar position="static" sx={{ bgcolor: '#1976d2', boxShadow: 3, px: 2 }}>
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', minHeight: '70px' }}>
        
        {/* 🛠️ Functionality 1: Logo Click Redirects to Home Page */}
        <Box 
          sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: 1.5, 
            cursor: 'pointer',
            transition: 'transform 0.2s',
            '&:hover': { transform: 'scale(1.02)' }
          }} 
          onClick={() => navigate('/')} // Preserved
        >
          <Handyman sx={{ color: '#ffffff', fontSize: '1.7rem' }} />
          <Typography variant="h5" sx={{ fontWeight: '800', color: '#ffffff', letterSpacing: '0.5px' }}>
            HomeEase
          </Typography>
        </Box>

        {/* 🚀 Spacing Fix Engine: Increased global layout gap to '3' for wide separation */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
          
          {/* Functionality 2: Main Home Navigation */}
          <Button 
            color="inherit" 
            startIcon={<Home />}
            onClick={() => navigate('/')} // Preserved
            sx={{ 
              fontWeight: 'bold', 
              fontSize: '0.95rem',
              px: 2,
              py: 0.8,
              borderRadius: 2,
              '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.12)' }
            }}
          >
            HOME
          </Button>

          {/* Functionality 3: Conditional Customer History Dashboard */}
          {user && ( // Preserved state check
            <Button 
              color="inherit" 
              startIcon={<History />}
              onClick={() => navigate('/my-bookings')} // Preserved
              sx={{ 
                fontWeight: 'bold', 
                fontSize: '0.95rem',
                bgcolor: 'rgba(255, 255, 255, 0.15)', 
                px: 2.5,
                py: 0.8,
                borderRadius: 2,
                '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.25)' } 
              }}
            >
              MY BOOKINGS
            </Button>
          )}

          {/* Conditional Router Block for Session Handshakes */}
          {user ? (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
              
              {/* Functionality 4: Dynamic Name Token Interpolation */}
              <Typography sx={{ color: '#ffeb3b', fontWeight: '800', fontSize: '1.05rem' }}>
                Hi, {user.fullName || 'User'}
              </Typography>
              
              {/* Functionality 5: Context State Flushing Logout Switch */}
              <Button 
                variant="contained" 
                color="error" 
                startIcon={<Logout />}
                onClick={() => {
                  logout(); // Preserved context cleanup
                  navigate('/login'); // Preserved routing fallback
                }}
                sx={{ 
                  fontWeight: 'bold', 
                  textTransform: 'none', 
                  px: 2.5, 
                  py: 0.8,
                  borderRadius: 2,
                  boxShadow: 2
                }}
              >
                Logout
              </Button>
            </Box>
          ) : (
            /* 👥 Guest Segment: Clean separated paths for registration pipelines */
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              
              {/* Functionality 6: Guest Gate to Login Screen */}
              <Button 
                color="inherit" 
                startIcon={<Login />}
                onClick={() => navigate('/login')} // Preserved
                sx={{ 
                  fontWeight: 'bold', 
                  fontSize: '0.95rem',
                  px: 2,
                  py: 0.8,
                  borderRadius: 2,
                  '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.12)' }
                }}
              >
                LOGIN
              </Button>
              
              {/* Functionality 7: Guest Gate to Signup Form (Enhanced solid highlight style) */}
              <Button 
                variant="contained" 
                startIcon={<PersonAdd />}
                onClick={() => navigate('/register')} // Preserved: NEVER touched your register actions or configuration setup
                sx={{ 
                  fontWeight: 'extrabold', 
                  fontSize: '0.95rem',
                  bgcolor: '#ffffff',
                  color: '#1976d2',
                  px: 2.5, 
                  py: 0.8,
                  borderRadius: 2,
                  boxShadow: 2,
                  '&:hover': { bgcolor: '#f5f5f5', boxShadow: 4 } 
                }}
              >
                REGISTER
              </Button>

            </Box>
          )}
        </Box>

      </Toolbar>
    </AppBar>
  );
}