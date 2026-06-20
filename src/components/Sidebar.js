import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const menuItems = [
  { label: 'Dashboard', path: '/dashboard', icon: '📊' },
  { label: 'Incoming Orders', path: '/incoming', icon: '🔔' },
  { label: 'Active Orders', path: '/active', icon: '🍳' },
  { label: 'Menu', path: '/menu', icon: '🍔' },
  { label: 'Settings', path: '/settings', icon: '⚙️' },
];

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const user = JSON.parse(localStorage.getItem('restaurant_user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('restaurant_token');
    localStorage.removeItem('restaurant_user');
    window.location.href = '/';
  };

  return (
    <div style={styles.sidebar}>
      <div style={styles.logo}>
        <span style={styles.logoIcon}>🍽️</span>
        <div>
          <h2 style={styles.logoText}>Restaurant Panel</h2>
          <p style={styles.logoSub}>Welcome, {user.name || 'Owner'}</p>
        </div>
      </div>

      <nav style={styles.nav}>
        {menuItems.map((item) => (
          <div
            key={item.path}
            style={location.pathname === item.path
              ? styles.menuItemActive
              : styles.menuItem}
            onClick={() => navigate(item.path)}
          >
            <span style={styles.icon}>{item.icon}</span>
            <span>{item.label}</span>
          </div>
        ))}
      </nav>

      <div style={styles.logout} onClick={handleLogout}>
        🚪 Logout
      </div>
    </div>
  );
}

const styles = {
  sidebar: {
    width: '240px',
    minHeight: '100vh',
    backgroundColor: '#1a1a2e',
    display: 'flex',
    flexDirection: 'column',
    position: 'fixed',
    left: 0,
    top: 0,
  },
  logo: {
    padding: '24px 20px',
    borderBottom: '1px solid #2a2a4a',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  logoIcon: { fontSize: '28px' },
  logoText: { color: '#fff', margin: 0, fontSize: '16px' },
  logoSub: { color: '#ff6b35', margin: '2px 0 0', fontSize: '12px' },
  nav: { flex: 1, padding: '20px 0' },
  menuItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px 20px',
    color: '#aaa',
    cursor: 'pointer',
    fontSize: '14px',
  },
  menuItemActive: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px 20px',
    color: '#fff',
    cursor: 'pointer',
    fontSize: '14px',
    backgroundColor: '#ff6b35',
    borderRight: '3px solid #fff',
  },
  icon: { fontSize: '18px' },
  logout: {
    padding: '20px',
    color: '#aaa',
    cursor: 'pointer',
    fontSize: '14px',
    borderTop: '1px solid #2a2a4a',
  },
};

export default Sidebar;