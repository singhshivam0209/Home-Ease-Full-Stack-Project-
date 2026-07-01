import { useState } from 'react';
import { TextField, Button, Paper, Typography, Box, Link, MenuItem, Select, FormControl, InputLabel, IconButton, InputAdornment, Container } from '@mui/material';
import { Visibility, VisibilityOff, Person, AlternateEmail, Lock, LocalPhone, LocationOn, AssignmentInd, HowToReg } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { apiClient } from '../api';

export default function Register() {
  const navigate = useNavigate();
  
  // 🎯 PRESERVED FUNCTIONALITY 1: Exact same data schema structure
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    role: 'CUSTOMER', 
    phone: '',        
    address: ''       
  });

  // 🎯 PRESERVED FUNCTIONALITY 2: Password visibility switches state hooks
  const [showPassword, setShowPassword] = useState(false);

  const handleClickShowPassword = () => {
    setShowPassword((prev) => !prev);
  };

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      // 🎯 PRESERVED FUNCTIONALITY 3: Debug console tracking lines intact
      console.log("Sending Registration Data:", formData);
      
      // Gateway endpoint synchronization pipeline
      await apiClient.post('/auth/register', formData);
      
      alert('Registration Successful! Please login.');
      navigate('/login');
    } catch (error) {
      alert("Registration failed. Email might already exist.");
    }
  };

  return (
    /* Layout Container for professional centered framework alignment */
    <Container maxWidth="xs" sx={{ mt: 5, mb: 6 }}>
      
      {/* 🌟 PREMIUM CARD DECORATION: Top color line accent banner, sleek rounded canvas bounds */}
      <Paper 
        elevation={6} 
        sx={{ 
          p: 4.5, 
          borderRadius: 4, 
          position: 'relative',
          overflow: 'hidden',
          borderTop: '8px solid #9c27b0', // Matches with your secondary design palette signature beautifully
          background: 'linear-gradient(to bottom, #ffffff, #fafafa)',
          transition: 'transform 0.3s, box-shadow 0.3s',
          '&:hover': {
            boxShadow: '0px 10px 30px rgba(0, 0, 0, 0.15)'
          }
        }}
      >
        {/* Top Header Badge Row */}
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 2 }}>
          <Box sx={{ bgcolor: 'rgba(156, 39, 176, 0.08)', p: 1.5, borderRadius: '50%', mb: 1 }}>
            <HowToReg sx={{ color: '#9c27b0', fontSize: '2.5rem' }} />
          </Box>
          <Typography variant="h5" sx={{ fontWeight: '800', color: '#1a237e', textAlign: 'center', letterSpacing: '-0.3px' }}>
            Create an Account
          </Typography>
        </Box>

        <form onSubmit={handleRegister}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, mt: 2 }}>
            
            {/* 👤 DECORATED FULL NAME INPUT */}
            <TextField 
              label="Full Name" 
              required 
              fullWidth
              value={formData.fullName}
              onChange={(e) => setFormData({...formData, fullName: e.target.value})} 
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <Person color="action" fontSize="small" />
                    </InputAdornment>
                  ),
                },
              }}
              sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }}
            />
            
            {/* 📧 DECORATED EMAIL ADDRESS INPUT */}
            <TextField 
              label="Email Address" 
              type="email" 
              required 
              fullWidth
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})} 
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
            
            {/* 🔒 DECORATED PASSWORD INPUT (TYPESAFE slotProps framework retained) */}
            <TextField 
              label="Password" 
              type={showPassword ? 'text' : 'password'} 
              required 
              fullWidth
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})} 
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <Lock color="action" fontSize="small" />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="toggle password visibility"
                        onClick={handleClickShowPassword}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
              sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }}
            />

            {/* 📞 DECORATED PHONE NUMBER INPUT */}
            <TextField 
              label="Phone Number" 
              required 
              fullWidth
              placeholder="e.g. 9998887766"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})} 
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <LocalPhone color="action" fontSize="small" />
                    </InputAdornment>
                  ),
                },
              }}
              sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }}
            />

            {/* 🏠 DECORATED COMPLETE ADDRESS TEXTAREA */}
            <TextField 
              label="Complete Address" 
              required 
              fullWidth
              multiline
              rows={2}
              placeholder="Enter your street, area, city..."
              value={formData.address}
              onChange={(e) => setFormData({...formData, address: e.target.value})} 
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start" sx={{ alignSelf: 'flex-start', mt: 1.2 }}>
                      <LocationOn color="action" fontSize="small" />
                    </InputAdornment>
                  ),
                },
              }}
              sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }}
            />
            
            {/* 👥 DECORATED CHOOSE ROLE MENU SELECT */}
            <FormControl fullWidth sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }}>
              <InputLabel id="role-select-label">I am a...</InputLabel>
              <Select
                labelId="role-select-label"
                value={formData.role}
                label="I am a..."
                onChange={(e) => setFormData({...formData, role: e.target.value})}
                startAdornment={
                  <InputAdornment position="start" sx={{ pl: 1, mr: -0.5 }}>
                    <AssignmentInd color="action" fontSize="small" />
                  </InputAdornment>
                }
              >
                <MenuItem value="CUSTOMER">Customer (Looking for services)</MenuItem>
                <MenuItem value="TECHNICIAN">Technician (Providing services)</MenuItem>
              </Select>
            </FormControl>

            {/* 🚀 HIGH-FIDELITY INTERACTIVE SUBMIT BUTTON */}
            <Button 
              type="submit" 
              variant="contained" 
              color="secondary" 
              size="large" 
              sx={{ 
                mt: 1,
                fontWeight: 'bold', 
                fontSize: '1.02rem',
                py: 1.5, 
                textTransform: 'none', 
                borderRadius: 3,
                boxShadow: '0px 4px 12px rgba(156, 39, 176, 0.3)',
                transition: 'all 0.3s',
                '&:hover': {
                  bgcolor: '#7b1fa2',
                  boxShadow: '0px 6px 18px rgba(156, 39, 176, 0.45)',
                  transform: 'translateY(-1px)'
                }
              }}
            >
              Register Now
            </Button>
            
            {/* LOGIN REDIRECT LINK SEGMENT */}
            <Typography sx={{ textAlign: 'center', color: 'text.secondary', fontWeight: '500', fontSize: '0.95rem' }}>
              Already have an account?{' '}
              <Link href="/login" underline="hover" sx={{ fontWeight: '700', color: '#1976d2' }}>
                Login here
              </Link>
            </Typography>
          </Box>
        </form>
      </Paper>
    </Container>
  );
}