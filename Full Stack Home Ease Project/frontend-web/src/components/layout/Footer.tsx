import { Box, Container, Typography, Link, Divider, Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom'; // Preserved internal navigation router
import { Handyman, RateReview, Place, Favorite } from '@mui/icons-material';

export default function Footer() {
  return (
    <Box 
      component="footer" 
      sx={{ 
        bgcolor: '#0f172a', // Preserved premium midnight dark slate layout theme
        color: '#94a3b8', 
        pt: 6, 
        pb: 4, 
        mt: 'auto',
        borderTop: '4px solid #1976d2', // Preserved identity accent line
        boxShadow: '0px -4px 20px rgba(0, 0, 0, 0.05)'
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2.5 }}>
          
          {/* 🛠️ BRAND IDENTITY WRAPPER */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Handyman sx={{ color: '#1976d2', fontSize: '1.6rem' }} />
            <Typography variant="h4" sx={{ fontWeight: '900', color: '#ffffff', letterSpacing: '0.5px' }}>
              HomeEase
            </Typography>
          </Box>
          
          {/* Main Informative Subtitle Row */}
          <Typography variant="body1" align="center" sx={{ color: '#cbd5e1', fontWeight: '500', maxWidth: '400px' }}>
            Professional Home Services at your Doorstep.
          </Typography>

          {/* 🚀 ELITE DYNAMIC FEEDBACK SWITCH HUB */}
          <Box sx={{ my: 1 }}>
            <Button
              component={RouterLink} 
              to="/feedback" // Preserved core function route mapping intact
              variant="outlined"
              startIcon={<RateReview />}
              sx={{
                color: '#ffffff',
                borderColor: 'rgba(255, 255, 255, 0.23)',
                fontWeight: '700',
                px: 3.5,
                py: 1.2,
                borderRadius: 2.5,
                textTransform: 'none',
                letterSpacing: '0.9px',
                bgcolor: 'rgba(25, 118, 210, 0.08)',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                '&:hover': {
                  borderColor: '#1976d2',
                  bgcolor: '#1976d2',
                  boxShadow: '0px 4px 15px rgba(25, 118, 210, 0.4)',
                  transform: 'translateY(-1.5px)'
                },
                '&:active': {
                  transform: 'translateY(1.5px)'
                }
              }}
            >
              Give Feedback / Suggestions
            </Button>
          </Box>

          {/* Translucent Separator Divider line */}
          <Divider sx={{ width: '100%', borderColor: 'rgba(255, 255, 255, 0.06)', my: 1 }} />

          {/* 👥 COPYRIGHT & GEOGRAPHIC METADATA CORE LOGS */}
          <Box sx={{ textAlign: 'center', width: '100%' }}>
            
            {/* Preserved Timestamp Engine */}
            <Typography variant="body2" sx={{ opacity: 0.6, mb: 1, fontSize: '0.88rem', letterSpacing: '0.2px' }}>
              © {new Date().getFullYear()} HomeEase. All rights reserved.
            </Typography>
            
            {/* Preserved Engineering Attribution Block */}
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: 0.5 }}>
              <Typography variant="body2" sx={{ fontSize: '0.98rem', color: '#94a3b8', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                Built with <Favorite sx={{ color: '#e11d48', fontSize: '0.95rem' }} /> and Teamwork Of Engineers in
              </Typography>
              
              {/* 🌟 NEW INTERACTIVE CLICKABLE GEOLOCATION CARD */}
              {/* Logical Reason: Converted plain box to active external link with modern zoom feedback */}
              <Link 
                href="https://maps.google.com/?q=Varanasi,+Uttar+Pradesh" // Default live geographical coordinate search endpoint
                target="_blank" // Opens in a new fresh tab cleanly
                rel="noopener noreferrer" // Security layer for target blank attributes
                
                /* 💡 Note: Agar tumne iska koi internal react component page banaya hai jaise /varanasi-location, 
                   toh upar ke href aur target ko hata kar bas itna likh dena:
                   component={RouterLink}
                   to="/varanasi-location" 
                */
                sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: 0.2, 
                  color: '#38bdf8', 
                  fontWeight: '700',
                  textDecoration: 'none',
                  borderRadius: '6px',
                  px: 0.5,
                  transition: 'all 0.2s ease-in-out',
                  '&:hover': { 
                    color: '#0ea5e9',
                    textDecoration: 'underline',
                    transform: 'scale(1.25)' // Subtle modern pop bounce effect on hover
                  } 
                }}
              >
                <Place sx={{ fontSize: '1rem' }} />
                <Typography variant="body2" sx={{ fontWeight: '800', fontSize: '0.88rem' }}>
                  Varanasi, UP.
                </Typography>
              </Link>
            </Box>

          </Box>

        </Box>
      </Container>
    </Box>
  );
}