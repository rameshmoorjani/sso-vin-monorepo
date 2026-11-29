import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { VinDetails } from '@sso-vin/shared';

export default function VinDetailsPage() {
  const { vinId } = useParams<{ vinId: string }>();
  const { user, logout } = useAuth();
  const [vinData, setVinData] = useState<VinDetails | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching VIN details
    const mockVinData: VinDetails = {
      id: vinId || '1',
      vin: '1HGCM41JXFA109186',
      make: 'Honda',
      model: 'Civic',
      year: 2015,
      color: 'Blue',
      mileage: 45200,
      owner: {
        id: '1',
        name: 'John Doe',
        email: 'john@example.com',
      },
      maintenanceHistory: [
        {
          id: '1',
          date: new Date('2024-01-15'),
          type: 'oil_change',
          description: 'Regular oil change',
          cost: 45.99,
          mileageAtService: 44500,
        },
        {
          id: '2',
          date: new Date('2023-08-20'),
          type: 'inspection',
          description: 'Annual inspection',
          cost: 0,
          mileageAtService: 42000,
        },
      ],
      createdAt: new Date('2015-06-10'),
      updatedAt: new Date(),
    };

    setTimeout(() => {
      setVinData(mockVinData);
      setLoading(false);
    }, 500);
  }, [vinId]);

  const handleLogout = async () => {
    await logout();
  };

  if (loading) {
    return <div style={styles.loading}>Loading VIN details...</div>;
  }

  if (!vinData) {
    return <div style={styles.error}>VIN details not found</div>;
  }

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div style={styles.headerContent}>
          <h1 style={styles.headerTitle}>VIN Details Viewer</h1>
          <div style={styles.userInfo}>
            <span>Logged in as: {user?.email}</span>
            <button onClick={handleLogout} style={styles.logoutButton}>
              Logout
            </button>
          </div>
        </div>
      </header>

      <main style={styles.main}>
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>
            {vinData.year} {vinData.make} {vinData.model}
          </h2>

          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>Vehicle Information</h3>
            <div style={styles.infoGrid}>
              <div style={styles.infoItem}>
                <label>VIN</label>
                <p style={styles.monospace}>{vinData.vin}</p>
              </div>
              <div style={styles.infoItem}>
                <label>Make</label>
                <p>{vinData.make}</p>
              </div>
              <div style={styles.infoItem}>
                <label>Model</label>
                <p>{vinData.model}</p>
              </div>
              <div style={styles.infoItem}>
                <label>Year</label>
                <p>{vinData.year}</p>
              </div>
              <div style={styles.infoItem}>
                <label>Color</label>
                <p>{vinData.color}</p>
              </div>
              <div style={styles.infoItem}>
                <label>Mileage</label>
                <p>{vinData.mileage.toLocaleString()} miles</p>
              </div>
            </div>
          </div>

          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>Owner Information</h3>
            <div style={styles.infoGrid}>
              <div style={styles.infoItem}>
                <label>Name</label>
                <p>{vinData.owner.name}</p>
              </div>
              <div style={styles.infoItem}>
                <label>Email</label>
                <p>{vinData.owner.email}</p>
              </div>
            </div>
          </div>

          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>Maintenance History</h3>
            {vinData.maintenanceHistory.length > 0 ? (
              <div style={styles.maintenanceList}>
                {vinData.maintenanceHistory.map((record) => (
                  <div key={record.id} style={styles.maintenanceItem}>
                    <div style={styles.maintenanceHeader}>
                      <strong>
                        {record.type.replace(/_/g, ' ').toUpperCase()} -{' '}
                        {new Date(record.date).toLocaleDateString()}
                      </strong>
                      {record.cost > 0 && <span style={styles.cost}>${record.cost.toFixed(2)}</span>}
                    </div>
                    <p style={styles.maintenanceDesc}>{record.description}</p>
                    <small style={styles.mileage}>Mileage: {record.mileageAtService.toLocaleString()} miles</small>
                  </div>
                ))}
              </div>
            ) : (
              <p>No maintenance records found</p>
            )}
          </div>

          <div style={styles.ssoInfo}>
            <h4>🔐 SSO Information</h4>
            <p>
              This page was accessed via Single Sign-On (SSO) from the Admin Dashboard. The token was
              automatically transferred and you were authenticated without re-entering credentials.
            </p>
          </div>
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
  loading: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    fontSize: '18px',
    color: '#666',
  },
  error: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    fontSize: '18px',
    color: '#c33',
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
  },
  cardTitle: {
    marginTop: 0,
    marginBottom: '30px',
    color: '#2c3e50',
    fontSize: '28px',
  },
  section: {
    marginBottom: '30px',
  },
  sectionTitle: {
    marginTop: 0,
    marginBottom: '15px',
    color: '#2c3e50',
    fontSize: '18px',
    borderBottom: '2px solid #007bff',
    paddingBottom: '10px',
  },
  infoGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '20px',
  },
  infoItem: {
    backgroundColor: '#f9f9f9',
    padding: '15px',
    borderRadius: '4px',
    border: '1px solid #ddd',
  },
  monospace: {
    fontFamily: 'monospace',
    backgroundColor: '#f0f0f0',
    padding: '8px',
    borderRadius: '3px',
    wordBreak: 'break-word' as const,
    marginTop: '5px',
    marginBottom: 0,
  },
  maintenanceList: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '15px',
  },
  maintenanceItem: {
    backgroundColor: '#f9f9f9',
    padding: '15px',
    borderRadius: '4px',
    border: '1px solid #ddd',
  },
  maintenanceHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '10px',
  },
  cost: {
    backgroundColor: '#d4edda',
    color: '#155724',
    padding: '4px 8px',
    borderRadius: '3px',
    fontSize: '12px',
    fontWeight: 'bold' as const,
  },
  maintenanceDesc: {
    marginTop: '8px',
    marginBottom: '8px',
    color: '#666',
  },
  mileage: {
    color: '#999',
    fontSize: '12px',
  },
  ssoInfo: {
    backgroundColor: '#e7f3ff',
    border: '1px solid #b3d9ff',
    padding: '20px',
    borderRadius: '4px',
    color: '#004085',
    marginTop: '30px',
  },
};
