import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Chip, Button, Box } from '@mui/material';
import { AssignmentInd, PlayArrow, CheckCircleOutlined } from '@mui/icons-material';

interface Job {
  id: number;
  customerName: string;
  address: string;
  serviceCategory: string;
  status: string;
}

// 🎯 PRESERVED & EXTENDED INTERFACE: Added onStartJob cleanly without dropping legacy parameters
interface JobTableProps {
  jobs: Job[];
  onAcceptJob?: (id: number) => void;
  onStartJob?: (id: number) => void; // 🚀 NAYA SIMULATION PARAMETER CONTROL TRACKER
  onCompleteJob?: (id: number) => void; 
}

export default function JobTable({ jobs, onAcceptJob, onStartJob, onCompleteJob }: JobTableProps) {
  
  // Dynamic color provider for Material UI chips mapping context
  const getStatusChipColor = (status: string) => {
    switch (status?.toUpperCase()) {
      case 'NEW': return 'error';
      case 'CONFIRMED': return 'primary'; // Mapped from legacy 'ACCEPTED' status token rules
      case 'IN_PROGRESS': return 'warning'; // ⚡ Continuous simulation rendering block
      case 'COMPLETED': return 'success';
      default: return 'default';
    }
  };

  return (
    <TableContainer component={Paper} elevation={3} sx={{ borderRadius: 4, overflow: 'hidden' }}>
      <Table>
        <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
          <TableRow>
            <TableCell><b>ID</b></TableCell>
            <TableCell><b>Customer Name</b></TableCell>
            <TableCell><b>Service Category</b></TableCell>
            <TableCell><b>Address</b></TableCell>
            <TableCell><b>Status</b></TableCell>
            <TableCell sx={{ textAlign: 'center' }}><b>Action (Simulation Control)</b></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {jobs && jobs.length > 0 ? (
            jobs.map((job) => (
              <TableRow key={job.id} hover>
                <TableCell>#{job.id}</TableCell>
                <TableCell sx={{ fontWeight: '500' }}>{job.customerName || 'N/A'}</TableCell>
                <TableCell sx={{ textTransform: 'uppercase', fontSize: '0.85rem' }}>{job.serviceCategory}</TableCell>
                <TableCell>{job.address}</TableCell>
                <TableCell>
                  <Chip 
                    label={job.status || 'NEW'} 
                    color={getStatusChipColor(job.status)} 
                    size="small" 
                    sx={{ fontWeight: 'bold' }} 
                  />
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
                    
                    {/* ======================================================== */}
                    {/* 🛠️ STEP 1 BUTTON: ACCEPT JOB (Triggers CONFIRMED status matrix) */}
                    {/* ======================================================== */}
                    {(job.status === 'NEW' || !job.status) && onAcceptJob && (
                      <Button 
                        variant="contained" 
                        size="small" 
                        color="info"
                        startIcon={<AssignmentInd />}
                        onClick={() => onAcceptJob(job.id)}
                      >
                        Accept
                      </Button>
                    )}

                    {/* ======================================================== */}
                    {/* 🛠️ STEP 2 BUTTON: START JOB (Triggers IN_PROGRESS status matrix) */}
                    {/* ======================================================== */}
                    {job.status === 'CONFIRMED' && onStartJob && (
                      <Button 
                        variant="contained" 
                        size="small" 
                        color="warning"
                        startIcon={<PlayArrow />}
                        onClick={() => onStartJob(job.id)}
                      >
                        Start Job
                      </Button>
                    )}

                    {/* ======================================================== */}
                    {/* 🛠️ STEP 3 BUTTON: MARK COMPLETED (Triggers COMPLETED and unlocks Pay) */}
                    {/* ======================================================== */}
                    {job.status === 'IN_PROGRESS' && onCompleteJob && (
                      <Button 
                        variant="contained" 
                        color="success" 
                        size="small" 
                        startIcon={<CheckCircleOutlined />}
                        onClick={() => onCompleteJob(job.id)}
                      >
                        Mark Completed
                      </Button>
                    )}

                    {/* ======================================================== */}
                    {/* 🛠️ STEP 4 BUTTON: COMPLETED STATE ENFORCEMENT GRID */}
                    {/* ======================================================== */}
                    {job.status === 'COMPLETED' && (
                      <Button variant="outlined" color="success" size="small" disabled>
                        Completed
                      </Button>
                    )}

                  </Box>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={6} sx={{ textAlign: 'center', py: 4, color: 'text.secondary' }}>
                No active service requests streaming right now.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}