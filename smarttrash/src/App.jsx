import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import styled from 'styled-components';
import { AuthProvider } from './contexts/AuthContext';
import './styles/globals.css';

// New Design System Pages
import { SplashScreen } from './pages/SplashScreen';
import { RoleSelection } from './pages/RoleSelection';
import { PhoneSignIn } from './pages/PhoneSignIn';
import { OTPVerification } from './pages/OTPVerification';
import ResidentDashboard from './pages/ResidentDashboard';
import CollectorDashboard from './pages/CollectorDashboard';

// Legacy pages (to be refactored)
import Welcome from './pages/Welcome';
import SignupResident from './pages/SignupResident';
import SignupCollector from './pages/SignupCollector';

const AppContainer = styled.div`
  width: 100%;
  min-height: 100vh;
  background-color: #f5f5f5;
`;

function App() {
  const splashShown = localStorage.getItem('splashShown');
  const [showSplash, setShowSplash] = useState(!splashShown);

  const handleSplashComplete = () => {
    setShowSplash(false);
    localStorage.setItem('splashShown', 'true');
  };

  return (
    <AppContainer>
      <AuthProvider>
        <Router>
          {showSplash ? (
            <SplashScreen onComplete={handleSplashComplete} />
          ) : (
            <Routes>
              {/* Auth Flows */}
              <Route path="/" element={<RoleSelection />} />
              <Route path="/resident-signup" element={<PhoneSignIn userType="resident" />} />
              <Route path="/collector-signup" element={<PhoneSignIn userType="collector" />} />
              <Route path="/otp-verification" element={<OTPVerification />} />
              
              {/* Dashboards */}
              <Route path="/resident/dashboard" element={<ResidentDashboard />} />
              <Route path="/collector/dashboard" element={<CollectorDashboard />} />
              
              {/* Legacy Routes */}
              <Route path="/welcome" element={<Welcome />} />
              <Route path="/signup/resident" element={<SignupResident />} />
              <Route path="/signup/collector" element={<SignupCollector />} />
              
              {/* Catch all */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          )}
        </Router>
      </AuthProvider>
    </AppContainer>
  );
}

export default App;
