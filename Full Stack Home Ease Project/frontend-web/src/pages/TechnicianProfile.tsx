import { Container, Paper, Typography, Box, Avatar, Divider, Button } from '@mui/material';
import Grid from '@mui/material/Grid';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function TechnicianProfile() {
  const { user, logout } = useAuth(); 
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
        
        {/* Profile Avatar aur Name */}
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 3 }}>
          <Avatar sx={{ width: 90, height: 90, bgcolor: 'primary.main', mb: 2 }}>
            {user?.fullName?.charAt(0).toUpperCase() || "T"}
          </Avatar>
          <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
            {user?.fullName || "Technician Name"}
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', textTransform: 'uppercase', letterSpacing: 1 }}>
            {user?.role || "TECHNICIAN"}
          </Typography>
        </Box>

        <Divider sx={{ my: 3 }} />

        {/* Profile Details */}
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Typography variant="subtitle2" sx={{ color: 'text.secondary' }}>Email Address</Typography>
            <Typography variant="body1" sx={{ fontWeight: 500 }}>
              {user?.email || "Not Available"}
            </Typography>
          </Grid>
          
          <Grid size={{ xs: 12, sm: 6 }}>
            <Typography variant="subtitle2" sx={{ color: 'text.secondary' }}>Account Status</Typography>
            <Typography variant="body1" sx={{ fontWeight: 'bold', color: 'success.main' }}>
              Active & Verified
            </Typography>
          </Grid>

          <Grid size={{ xs: 12 }}>
             <Typography variant="body1" sx={{ fontWeight: 500 }}>
               Varanasi
             </Typography>
          </Grid>
        </Grid>

        <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}>
          <Button variant="outlined" color="error" onClick={handleLogout}>
            Logout Securely
          </Button>
        </Box>

      </Paper>
    </Container>
  );
}