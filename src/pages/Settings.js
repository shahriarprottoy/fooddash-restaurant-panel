import React from 'react';
import Sidebar from '../components/Sidebar';

function Settings() {
  const user = JSON.parse(localStorage.getItem('restaurant_user') || '{}');

  return (
    <div style={styles.container}>
      <Sidebar />
      <div style={styles.main}>
        <h1 style={styles.title}>⚙️ Settings</h1>
        <p style={styles.subtitle}>Restaurant account information</p>

        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Account Details</h2>
          <div style={styles.row}>
            <span style={styles.label}>Name</span>
            <span style={styles.value}>{user.name || 'N/A'}</span>
          </div>
          <div style={styles.row}>
            <span style={styles.label}>Email</span>
            <span style={styles.value}>{user.email || 'N/A'}</span>
          </div>
          <div style={styles.row}>
            <span style={styles.label}>Role</span>
            <span style={styles.value}>{user.role || 'N/A'}</span>
          </div>
        </div>

        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Coming Soon</h2>
          <p style={styles.comingSoon}>
            🕒 Opening hours management
          </p>
          <p style={styles.comingSoon}>
            📸 Restaurant photo upload
          </p>
          <p style={styles.comingSoon}>
            🔔 Notification preferences
          </p>
          <p style={styles.comingSoon}>
            💳 Payment settings
          </p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { display: 'flex', minHeight: '100vh', backgroundColor: '#f0f2f5' },
  main: { marginLeft: '240px', padding: '40px', flex: 1 },
  title: { fontSize: '28px', fontWeight: '700', color: '#1a1a1a', margin: 0 },
  subtitle: { color: '#888', marginTop: '4px', marginBottom: '30px' },
  card: {
    backgroundColor: '#fff', borderRadius: '12px', padding: '24px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)', marginBottom: '20px',
  },
  cardTitle: { fontSize: '18px', fontWeight: '600', margin: '0 0 20px', color: '#1a1a1a' },
  row: {
    display: 'flex', justifyContent: 'space-between',
    padding: '12px 0', borderBottom: '1px solid #f0f0f0',
  },
  label: { color: '#888', fontSize: '14px' },
  value: { color: '#1a1a1a', fontSize: '14px', fontWeight: '600' },
  comingSoon: { color: '#888', fontSize: '14px', margin: '8px 0' },
};

export default Settings;