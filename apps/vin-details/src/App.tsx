import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';
import LoginPage from './pages/LoginPage';
import VinDetailsPage from './pages/VinDetailsPage';

// Helper function to check for SSO token in URL
const hasSSOToken = (): boolean => {
  const urlParams = new URLSearchParams(window.location.search);
  return !!urlParams.get('token');
};

function App() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <div style={styles.loading}>Loading...</div>;
  }

  // Protect callback route: only allow if authenticated OR has SSO token
  const isCallbackAccessAllowed = isAuthenticated || hasSSOToken();

  return (
    <div style={styles.container}>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/callback"
          element={
            isCallbackAccessAllowed ? <VinDetailsPage /> : <Navigate to="/login" />
          }
        />
        <Route
          path="/vin/:vinId"
          element={isAuthenticated ? <VinDetailsPage /> : <Navigate to="/login" />}
        />
        <Route path="/" element={<Navigate to={isAuthenticated ? '/vin/1' : '/login'} />} />
      </Routes>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f5f5f5',
  },
  loading: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    fontSize: '18px',
    color: '#666',
  },
};

export default App;
