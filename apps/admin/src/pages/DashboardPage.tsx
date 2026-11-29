import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';

interface VinItem {
  id: string;
  vin: string;
  make: string;
  model: string;
  year: number;
}

export default function DashboardPage() {
  const { user, logout, redirectToVinApp } = useAuth();
  const [vins] = useState<VinItem[]>([
    { id: '1', vin: '1HGCM41JXFA109186', make: 'Honda', model: 'Civic', year: 2015 },
    { id: '2', vin: '2G1FB1E39D1225376', make: 'Chevy', model: 'Malibu', year: 2013 },
    { id: '3', vin: '3G1YL52G965108850', make: 'Saturn', model: 'Ion', year: 2006 },
  ]);

  const handleVinClick = (vinId: string) => {
    // Trigger SSO and redirect to VIN details app
    redirectToVinApp(vinId);
  };

  const handleLogout = async () => {
    await logout();
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div style={styles.headerContent}>
          <h1 style={styles.headerTitle}>Admin Dashboard</h1>
          <div style={styles.userInfo}>
            <span>Welcome, {user?.fullName}</span>
            <button onClick={handleLogout} style={styles.logoutButton}>
              Logout
            </button>
          </div>
        </div>
      </header>

      <main style={styles.main}>
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Vehicles</h2>
          <p style={styles.cardDescription}>
            Click on any VIN to view details. This will trigger SSO and redirect to the VIN Details application.
          </p>

          <div style={styles.vinList}>
            {vins.map((vin) => (
              <div key={vin.id} style={styles.vinCard}>
                <div style={styles.vinInfo}>
                  <h3 style={styles.vinTitle}>
                    {vin.year} {vin.make} {vin.model}
                  </h3>
                  <p style={styles.vinNumber}>VIN: {vin.vin}</p>
                </div>
                <button
                  onClick={() => handleVinClick(vin.id)}
                  style={styles.viewButton}
                  onMouseOver={(e) => {
                    e.currentTarget.style.backgroundColor = '#0056b3';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.backgroundColor = '#007bff';
                  }}
                >
                  View Details
                </button>
              </div>
            ))}
          </div>
        </div>

        <div style={styles.infoBox}>
          <h3>🔐 SSO Flow</h3>
          <ol style={styles.infoList}>
            <li>Click "View Details" on any vehicle</li>
            <li>System initiates OAuth 2.0 flow with AWS Cognito</li>
            <li>User is redirected to VIN Details app with token</li>
            <li>VIN details are automatically displayed</li>
          </ol>
        </div>
      </main>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#2c3e50',
    color: 'white',
    padding: '20px 0',
    boxShadow: '0 2px 5px rgba(0, 0, 0, 0.1)',
  },
  headerContent: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    margin: 0,
    fontSize: '28px',
  },
  userInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
  },
  logoutButton: {
    backgroundColor: '#e74c3c',
    color: 'white',
    padding: '8px 16px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
  },
  main: {
    maxWidth: '1200px',
    margin: '40px auto',
    padding: '0 20px',
  },
  card: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
    marginBottom: '30px',
  },
  cardTitle: {
    marginTop: 0,
    marginBottom: '8px',
    color: '#2c3e50',
    fontSize: '24px',
  },
  cardDescription: {
    marginTop: 0,
    marginBottom: '20px',
    color: '#666',
    fontSize: '14px',
  },
  vinList: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '15px',
  },
  vinCard: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '15px',
    backgroundColor: '#f9f9f9',
    border: '1px solid #ddd',
    borderRadius: '4px',
  },
  vinInfo: {
    flex: 1,
  },
  vinTitle: {
    marginTop: 0,
    marginBottom: '5px',
    color: '#2c3e50',
    fontSize: '16px',
  },
  vinNumber: {
    marginTop: 0,
    marginBottom: 0,
    color: '#666',
    fontSize: '12px',
    fontFamily: 'monospace',
  },
  viewButton: {
    backgroundColor: '#007bff',
    color: 'white',
    padding: '10px 20px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
  },
  infoBox: {
    backgroundColor: '#e7f3ff',
    border: '1px solid #b3d9ff',
    padding: '20px',
    borderRadius: '4px',
    color: '#004085',
  },
  infoList: {
    marginTop: '10px',
    marginBottom: 0,
  },
};
