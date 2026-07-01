import { useEffect, useState } from 'react';
import { Container, Typography } from '@mui/material';
import JobTable from '../components/dashboard/JobTable';
import { apiClient } from '../api';

export default function TechnicianDashboard() {
  const [jobs, setJobs] = useState<any[]>([]);

  // Backend se saari bookings mangwane ka logic
  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const response = await apiClient.get('/bookings/all');
      setJobs(response.data);
    } catch (error) {
      console.error("Error fetching jobs:", error);
    }
  };

  // 1. ACCEPT JOB LOGIC (Moves simulation status to 'CONFIRMED' -> Step 2 on Customer Stepper)
  const handleAcceptJob = async (id: number) => {
    try {
      await apiClient.put(`/bookings/${id}/accept`);
      fetchJobs(); // Hot-reload data metrics to sync state instantly
      alert(`Success! Job ID #${id} is now assigned to you.`);
    } catch (error) {
      console.error("Error accepting job:", error);
      alert("Failed to accept the job.");
    }
  };

  // 2. START JOB LOGIC (Moves simulation status to 'IN_PROGRESS' -> Step 3 on Customer Stepper)
  const handleStartJob = async (id: number) => {
    try {
      const token = localStorage.getItem('token');
      await apiClient.put(`/bookings/update/${id}`, 
        { status: 'IN_PROGRESS' },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchJobs();
      alert(`Job ID #${id} is now in progress.`);
    } catch (error) {
      console.error("Error starting job:", error);
      alert("Failed to start the job.");
    }
  };

  // 3. COMPLETE JOB LOGIC (Moves simulation status to 'COMPLETED' -> Triggers Payment Option on Customer side)
  const handleCompleteJob = async (id: number) => {
    try {
      await apiClient.put(`/bookings/${id}/complete`);
      fetchJobs();
      alert(`Great work! Job ID #${id} has been marked as completed.`);
    } catch (error) {
      console.error("Error completing job:", error);
      alert("Failed to mark job as completed.");
    }
  };

  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
        Available Jobs (Dashboard)
      </Typography>
      <Typography variant="body1" sx={{ mb: 3 }} color="textSecondary">
        Review and manage your service requests.
      </Typography>
      
      {/* 🎯 Connected all three simulation handlers cleanly to mirror JobTableProps */}
      <JobTable 
        jobs={jobs} 
        onAcceptJob={handleAcceptJob} 
        onStartJob={handleStartJob}
        onCompleteJob={handleCompleteJob} 
      />
    </Container>
  );
}