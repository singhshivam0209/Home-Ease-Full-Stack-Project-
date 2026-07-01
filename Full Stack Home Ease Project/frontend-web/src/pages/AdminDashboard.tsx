import { useEffect, useState } from 'react';
import { Container, Typography, Paper, Box } from '@mui/material';
import Grid from '@mui/material/Grid';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import WorkIcon from '@mui/icons-material/Work';
import PeopleIcon from '@mui/icons-material/People';

// If your project exports apiClient as a named export from src/api, keep this import.
// Otherwise adjust to the correct path (e.g. '../apiClient' or '../api/index').
import { apiClient } from '../api';

export default function AdminDashboard() {
  const [stats, setStats] = useState<{ totalRevenue: number; totalBookings: number; activeJobs: number }>(
    { totalRevenue: 0, totalBookings: 0, activeJobs: 0 }
  );

  useEffect(() => {
    // defensive: ignore errors here so component doesn't crash during initial render
    apiClient
      .get('/bookings/admin/stats')
      .then((res: any) => setStats(res.data))
      .catch(() => {});
  }, []);

  const cards = [
    { title: 'Revenue', value: `₹${stats.totalRevenue}`, icon: <TrendingUpIcon />, color: '#4caf50' },
    { title: 'Total Bookings', value: stats.totalBookings, icon: <WorkIcon />, color: '#2196f3' },
    { title: 'Active Jobs', value: stats.activeJobs, icon: <PeopleIcon />, color: '#ff9800' },
  ];

  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
        Admin Overview
      </Typography>

      <Grid container spacing={3}>
        {cards.map((item) => (
          <Grid size={{ xs: 12, md: 4 }} key={item.title}>
            <Paper elevation={4} sx={{ p: 3, borderRadius: 3, borderLeft: `8px solid ${item.color}` }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box sx={{ color: item.color }}>{item.icon}</Box>
                <Box>
                  <Typography variant="subtitle2" sx={{ color: 'text.secondary' }}>
                    {item.title}
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                    {item.value}
                  </Typography>
                </Box>
              </Box>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
