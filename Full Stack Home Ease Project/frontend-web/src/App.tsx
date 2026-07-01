import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme, CssBaseline, Box } from '@mui/material';
import { AuthProvider } from './context/AuthContext'; // 🎯 Connected useAuth hook to watch global sessions
// 🎯 PRESERVED & CONNECTED: Both global context provider layers
import { NotificationProvider } from './context/NotificationContext';
import ProtectedRoute from './components/layout/ProtectedRoute';

import AdminDashboard from './pages/AdminDashboard';
import CustomerDashboard from './pages/CustomerDashboard'; // 🚀 IMPORTED NAYA REBUILT COMPONENT WITHOUT DATA LOSS
import BookingTracker from './pages/BookingTracker';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer'; 
import PaymentPage from './pages/PaymentPage';
import BookingSuccess from './pages/BookingSuccess';
import Home from './pages/Home';
import BookingForm from './pages/BookingForm';
import Feedback from './pages/Feedback'; 
import TechnicianDashboard from './pages/TechnicianDashboard';
import TechnicianProfile from './pages/TechnicianProfile'; 
import Login from './pages/Login';
import Register from './pages/Register';
import TechnicianReviews from './pages/TechnicianReviews'; // 🎯 PRESERVED: Technician isolated viewer registry page

const theme = createTheme({
  palette: {
    mode: 'light',
  },
});

// 🎯 NEW HELPER WRAPPER: Handles instant URL diversion redirection directly to homepage
// 🎯 FIXED TYPESAFE FIX: Replaced namespace layout with modern standard React.ReactElement template definition to clear ts(2503)
function CustomerRouteGuard({ children }: { children: React.ReactElement }) {
  const token = localStorage.getItem('token');
  const isAuthenticated = token && token !== 'null' && token !== 'undefined';

  // 🚀 CRUCIAL DIVERTER ACTION: If a sneaky user types '/my-bookings' without login,
  // we instantly bounce them to '/' (Home) so the gold warning prompt renders right on the Homepage!
  if (!isAuthenticated) {
    return <Navigate to="/" state={{ triggerUrlViolationAlert: true }} replace />;

    
  }

  return children;
}

function AppContent() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Top Navigation Bar */}
      <Navbar />
      
      {/* Main Content Area */}
      <Box sx={{ flexGrow: 1, pb: 5 }}>
        <Routes>
          {/* 🌍 PUBLIC ROUTES: 100% Intact and accessible by anyone */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/track/:bookingId" element={<BookingTracker />} />

          {/* 🔒 RESTORED STRICT LOCKED CUSTOMER ROUTES WITH DUAL-LAYER PROTECTION */}
          {/* Direct URL access attempts will now instantly drop users onto Homepage to display the 10s alert */}
          <Route 
            path="/book/:category" 
            element={
              <CustomerRouteGuard>
                <ProtectedRoute allowedRole="CUSTOMER">
                  <BookingForm />
                </ProtectedRoute>
              </CustomerRouteGuard>
            } 
          />
          
          {/* ======================================================== */}
          {/* 🎯 SIGNATURE ROUTE FIXED: Directed seamlessly to CustomerDashboard grid */}
          {/* ======================================================== */}
          <Route 
            path="/my-bookings" 
            element={
              <CustomerRouteGuard>
                <ProtectedRoute allowedRole="CUSTOMER">
                  <CustomerDashboard />
                </ProtectedRoute>
              </CustomerRouteGuard>
            } 
          />
          
          <Route 
            path="/payment" 
            element={
              <CustomerRouteGuard>
                <ProtectedRoute allowedRole="CUSTOMER">
                  <PaymentPage />
                </ProtectedRoute>
              </CustomerRouteGuard>
            } 
          />
          <Route 
            path="/booking-success" 
            element={
              <CustomerRouteGuard>
                <ProtectedRoute allowedRole="CUSTOMER">
                  <BookingSuccess />
                </ProtectedRoute>
              </CustomerRouteGuard>
            } 
          />
          
          {/* 🎯 INTENTIONAL UNPROTECTED ROUTE: Handled internally inside component to trigger its own 10-second redirect prompt inside the card layout */}
          <Route path="/feedback" element={<Feedback />} />

          {/* 🔒 RESTORED_TECHNICIAN DASHBOARDS: Strictly locked for TECHNICIAN role */}
          <Route 
            path="/technician/dashboard" 
            element={
              <ProtectedRoute allowedRole="TECHNICIAN">
                <TechnicianDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/technician/profile" 
            element={
              <ProtectedRoute allowedRole="TECHNICIAN">
                <TechnicianProfile />
              </ProtectedRoute>
            } 
          />
          
          {/* 🎯 NEW TECHNICIAN ROUTE GATEWAY: Isolated evaluation inspection screen */}
          <Route 
            path="/technician/reviews" 
            element={
              <ProtectedRoute allowedRole="TECHNICIAN">
                <TechnicianReviews />
              </ProtectedRoute>
            } 
          />

          {/* 🔒 RESTORED PROTECTED ADMIN DASHBOARD: Strictly locked for ADMIN role */}
          <Route 
            path="/admin/dashboard" 
            element={
              <ProtectedRoute allowedRole="ADMIN">
                <AdminDashboard />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </Box>

      {/* Bottom Footer Layout - Preserved exactly at the end */}
      <Footer /> 
    </Box>
  );
}

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <NotificationProvider>
        <AuthProvider> 
          <Router>
            <AppContent />
          </Router>
        </AuthProvider>
      </NotificationProvider>
    </ThemeProvider>
  );
}