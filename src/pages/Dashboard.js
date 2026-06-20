import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import API from '../services/api';

function Dashboard() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await API.get('/orders');
      setOrders(response.data);
    } catch (err) {
      console.error('Failed to fetch orders');
    }
    setLoading(false);
  };

  const todayOrders = orders.filter(o => {
    const today = new Date().toDateString();
    return new Date(o.createdAt).toDateString() === today;
  });

  const totalRevenue = todayOrders.reduce((sum, o) => sum + (o.total || 0), 0);
  const pendingCount = orders.filter(o => o.status === 'pending').length;
  const activeCount = orders.filter(o =>
    ['accepted', 'preparing'].includes(o.status)
  ).length;

  const stats = [
    { label: "Today's Orders", value: todayOrders.length, icon: '🧾', color: '#ff6b35' },
    { label: 'Pending', value: pendingCount, icon: '⏳', color: '#ff9800' },
    { label: 'Active', value: activeCount, icon: '🍳', color: '#9C27B0' },
    { label: "Today's Revenue", value: `€${totalRevenue.toFixed(2)}`, icon: '💰', color: '#4CAF50' },
  ];

  return (
    <div style={styles.container}>
      <Sidebar />
      <div style={styles.main}>
        <h1 style={styles.title}>Dashboard</h1>
        <p style={styles.subtitle}>
          {new Date().toLocaleDateString('en-FI', {
            weekday: 'long', year: 'numeric',
            month: 'long', day: 'numeric'
          })}
        </p>

        {loading ? (
          <div style={styles.loading}>Loading...</div>
        ) : (
          <>
            <div style={styles.statsGrid}>
              {stats.map((stat) => (
                <div key={stat.label} style={styles.statCard}>
                  <div style={{ ...styles.iconBox, backgroundColor: stat.color }}>
                    {stat.icon}
                  </div>
                  <div>
                    <p style={styles.statValue}>{stat.value}</p>
                    <p style={styles.statLabel}>{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>

            <div style={styles.recentBox}>
              <h2 style={styles.sectionTitle}>🔔 Pending Orders</h2>
              {orders.filter(o => o.status === 'pending').length === 0 ? (
                <p style={{ color: '#888' }}>No pending orders right now.</p>
              ) : (
                orders.filter(o => o.status === 'pending').map(order => (
                  <div key={order.id} style={styles.orderCard}>
                    <div style={styles.orderTop}>
                      <span style={styles.orderId}>Order #{order.id}</span>
                      <span style={styles.orderTime}>
                        {new Date(order.createdAt).toLocaleTimeString()}
                      </span>
                    </div>
                    <p style={styles.orderCustomer}>
                      👤 {order.customerName} — {order.customerPhone}
                    </p>
                    <p style={styles.orderAddress}>
                      📍 {order.customerAddress}
                    </p>
                    <div style={styles.orderItems}>
                      {order.orderItems?.map(item => (
                        <span key={item.id} style={styles.itemTag}>
                          {item.quantity}x {item.menuItem?.name}
                        </span>
                      ))}
                    </div>
                    <p style={styles.orderTotal}>
                      Total: <strong>€{order.total?.toFixed(2)}</strong>
                    </p>
                  </div>
                ))
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: { display: 'flex', minHeight: '100vh', backgroundColor: '#f0f2f5' },
  main: { marginLeft: '240px', padding: '40px', flex: 1 },
  title: { fontSize: '28px', fontWeight: '700', color: '#1a1a1a', margin: 0 },
  subtitle: { color: '#888', marginTop: '4px', marginBottom: '30px' },
  loading: { textAlign: 'center', padding: '40px', color: '#888' },
  statsGrid: {
    display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '20px', marginBottom: '30px',
  },
  statCard: {
    backgroundColor: '#fff', borderRadius: '12px', padding: '20px',
    display: 'flex', alignItems: 'center', gap: '16px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  },
  iconBox: {
    width: '50px', height: '50px', borderRadius: '10px',
    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px',
  },
  statValue: { fontSize: '24px', fontWeight: '700', margin: 0, color: '#1a1a1a' },
  statLabel: { fontSize: '13px', color: '#888', margin: '2px 0 0' },
  recentBox: {
    backgroundColor: '#fff', borderRadius: '12px', padding: '24px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  },
  sectionTitle: { fontSize: '18px', fontWeight: '600', margin: '0 0 20px', color: '#1a1a1a' },
  orderCard: {
    border: '1px solid #eee', borderRadius: '10px', padding: '16px',
    marginBottom: '12px', backgroundColor: '#fff8f5',
  },
  orderTop: { display: 'flex', justifyContent: 'space-between', marginBottom: '8px' },
  orderId: { fontWeight: '700', color: '#ff6b35', fontSize: '15px' },
  orderTime: { color: '#888', fontSize: '13px' },
  orderCustomer: { margin: '4px 0', fontSize: '14px', color: '#333' },
  orderAddress: { margin: '4px 0', fontSize: '13px', color: '#666' },
  orderItems: { display: 'flex', flexWrap: 'wrap', gap: '6px', margin: '8px 0' },
  itemTag: {
    backgroundColor: '#f0f2f5', padding: '4px 10px',
    borderRadius: '20px', fontSize: '12px', color: '#333',
  },
  orderTotal: { margin: '8px 0 0', fontSize: '14px', color: '#333' },
};

export default Dashboard;