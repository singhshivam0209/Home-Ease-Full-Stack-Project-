import { useState, useEffect } from 'react';
// 🎯 FIXED: Missing Alert component ko explicit import list mein jod diya hai
import { Paper, Typography, Box, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Rating, CircularProgress, Alert } from '@mui/material';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { Message } from '@mui/icons-material';

interface ReviewRecord {
  id: number;
  bookingId: number;
  rating: number;
  comments: string;
  submittedAt: string;
}

export default function TechnicianReviews() {
  const { user } = useAuth();
  const { showNotification } = useNotification();
  const [reviews, setReviews] = useState<ReviewRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTechnicianLedgerReviews = async () => {
      try {
        const token = localStorage.getItem('token');
        // Active technician session framework filters mapping
        const response = await axios.get(`http://localhost:9080/api/reviews/technician/${user?.id || 1}`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        setReviews(response.data || []);
      } catch (err) {
        console.error("Error reading database logs:", err);
        showNotification("Failed to connect with database logs reviews registry pipeline.", "error");
      } finally {
        setLoading(false);
      }
    };

    if (user?.id) fetchTechnicianLedgerReviews();
  }, [user, showNotification]);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 4, maxWidth: 950, mx: 'auto' }}>
      <Paper elevation={3} sx={{ p: 4, borderRadius: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
          <Message color="primary" sx={{ fontSize: '2rem' }} />
          <Typography variant="h4" sx={{ fontWeight: '800', color: '#0f172a' }}>
            Client Reviews Matrix Dashboard
          </Typography>
        </Box>
        
        <Typography variant="body1" sx={{ color: 'text.secondary', mb: 4 }}>
          Monitor your post-service dynamic evaluation scores, star index parameters, and system suggestions log.
        </Typography>

        {reviews.length === 0 ? (
          <Alert severity="info" sx={{ borderRadius: 2 }}>
            No service evaluation ratings recorded in your database ledger yet.
          </Alert>
        ) : (
          <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #e2e8f0', borderRadius: 3 }}>
            <Table>
              <TableHead sx={{ bgcolor: '#f8fafc' }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: '700' }}>Job ID</TableCell>
                  <TableCell sx={{ fontWeight: '700' }}>Star Rating Status</TableCell>
                  <TableCell sx={{ fontWeight: '700' }}>Client Evaluation Comments</TableCell>
                  <TableCell sx={{ fontWeight: '700' }}>Submitted Date</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {reviews.map((row) => {
                  {/* 🎯 FIXED: Explicit 'return' wrapper block implement kiya hai to fix ts(17002) */}
                  return (
                    <TableRow key={row.id} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                      <TableCell sx={{ fontWeight: '600' }}>#{row.bookingId}</TableCell>
                      <TableCell>
                        <Rating value={row.rating} readOnly size="small" />
                      </TableCell>
                      <TableCell sx={{ color: '#334155', maxWidth: 350, wordWrap: 'break-word' }}>
                        "{row.comments}"
                      </TableCell>
                      <TableCell sx={{ color: 'text.secondary' }}>
                        {new Date(row.submittedAt).toLocaleDateString('en-IN')}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>
    </Box>
  );
}