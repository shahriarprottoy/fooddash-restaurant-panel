import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import API from '../services/api';

const getStatusColor = (status) => {
  switch (status) {
    case 'accepted': return '#2196F3';
    case 'preparing': return '#9C27B0';
    case 'ready': return '#4CAF50';
    default: return '#888';
  }
};

function ActiveOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await API.get('/orders');
      const active = response.data.filter(o =>
        ['accepted', 'preparing', 'ready'].includes(o.status)
      );
      setOrders(active);
    } catch (err) {
      console.error('Failed to fetch orders');
    }
    setLoading(false);
  };

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/orders/${id}/status`, { status });
      fetchOrders();
    } catch (err) {
      console.error('Failed to update status');
    }
  };

  const getNextStatus = (current) => {
    if (current === 'accepted') return { status: 'preparing', label: '👨‍🍳 Start Preparing' };
    if (current === 'preparing') return { status: 'ready', label: '✅ Mark Ready' };
    return null;
  };

  return (
    <div style={styles.container}>
      <Sidebar />
      <div style={styles.main}>
        <h1 style={styles.title}>🍳 Active Orders</h1>
        <p style={styles.subtitle}>
          {orders.length} active order{orders.length !== 1 ? 's' : ''}
        </p>

        {loading ? (
          <div style={styles.loading}>Loading...</div>
        ) : orders.length === 0 ? (
          <div style={styles.empty}>
            <p style={styles.emptyIcon}>🍽️</p>
            <p>No active orders right now.</p>
          </div>
        ) : (
          <div style={styles.grid}>
            {orders.map(order => {
              const next = getNextStatus(order.status);
              return (
                <div key={order.id} style={styles.card}>
                  <div style={styles.cardHeader}>
                    <span style={styles.orderId}>Order #{order.id}</span>
                    <span style={{
                      ...styles.statusBadge,
                      backgroundColor: getStatusColor(order.status)
                    }}>
                      {order.status}
                    </span>
                  </div>

                  <p style={styles.customer}>
                    👤 {order.customerName}
                  </p>
                  <p style={styles.address}>
                    📍 {order.customerAddress}
                  </p>

                  <div style={styles.items}>
                    {order.orderItems?.map(item => (
                      <div key={item.id} style={styles.itemRow}>
                        <span>{item.quantity}x {item.menuItem?.name}</span>
                        <span>€{(item.quantity * item.price).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>

                  <p style={styles.total}>
                    Total: <strong>€{order.total?.toFixed(2)}</strong>
                  </p>

                  {order.assignedRider && (
                    <p style={styles.rider}>
                      🛵 Rider: {order.assignedRider}
                    </p>
                  )}

                  {next && (
                    <button
                      style={styles.nextButton}
                      onClick={() => updateStatus(order.id, next.status)}
                    >
                      {next.label}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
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
  empty: {
    backgroundColor: '#fff', borderRadius: '12px', padding: '60px',
    textAlign: 'center', color: '#888', boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  },
  emptyIcon: { fontSize: '48px' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' },
  card: {
    backgroundColor: '#fff', borderRadius: '12px', padding: '24px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  },
  cardHeader: {
    display: 'flex', justifyContent: 'space-between',
    alignItems: 'center', marginBottom: '12px',
  },
  orderId: { fontWeight: '700', color: '#1a1a1a', fontSize: '16px' },
  statusBadge: {
    padding: '4px 12px', borderRadius: '20px', color: '#fff',
    fontSize: '12px', fontWeight: '600', textTransform: 'capitalize',
  },
  customer: { margin: '4px 0', fontSize: '14px', color: '#333' },
  address: { margin: '4px 0 12px', fontSize: '13px', color: '#666' },
  items: { borderTop: '1px solid #f0f0f0', borderBottom: '1px solid #f0f0f0', padding: '12px 0', marginBottom: '12px' },
  itemRow: { display: 'flex', justifyContent: 'space-between', padding: '3px 0', fontSize: '14px', color: '#333' },
  total: { fontSize: '15px', color: '#333', margin: '0 0 8px' },
  rider: { fontSize: '13px', color: '#666', margin: '0 0 12px' },
  nextButton: {
    width: '100%', padding: '12px', backgroundColor: '#ff6b35',
    color: '#fff', border: 'none', borderRadius: '8px',
    fontSize: '14px', fontWeight: '600', cursor: 'pointer',
  },
};

export default ActiveOrders;