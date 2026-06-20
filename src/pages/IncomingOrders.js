import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import API from '../services/api';

function IncomingOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
    // Auto refresh every 30 seconds
    const interval = setInterval(fetchOrders, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await API.get('/orders');
      const pending = response.data.filter(o => o.status === 'pending');
      setOrders(pending);
    } catch (err) {
      console.error('Failed to fetch orders');
    }
    setLoading(false);
  };

  const handleAccept = async (id) => {
    try {
      await API.put(`/orders/${id}/status`, { status: 'accepted' });
      fetchOrders();
    } catch (err) {
      console.error('Failed to accept order');
    }
  };

  const handleReject = async (id) => {
    if (window.confirm('Are you sure you want to reject this order?')) {
      try {
        await API.put(`/orders/${id}/status`, { status: 'cancelled' });
        fetchOrders();
      } catch (err) {
        console.error('Failed to reject order');
      }
    }
  };

  return (
    <div style={styles.container}>
      <Sidebar />
      <div style={styles.main}>
        <div style={styles.header}>
          <div>
            <h1 style={styles.title}>🔔 Incoming Orders</h1>
            <p style={styles.subtitle}>
              {orders.length} pending order{orders.length !== 1 ? 's' : ''} waiting
            </p>
          </div>
          <button style={styles.refreshButton} onClick={fetchOrders}>
            🔄 Refresh
          </button>
        </div>

        {loading ? (
          <div style={styles.loading}>Loading orders...</div>
        ) : orders.length === 0 ? (
          <div style={styles.empty}>
            <p style={styles.emptyIcon}>✅</p>
            <p>No pending orders right now.</p>
            <p style={styles.emptySubtext}>New orders will appear here automatically.</p>
          </div>
        ) : (
          <div style={styles.grid}>
            {orders.map(order => (
              <div key={order.id} style={styles.card}>
                <div style={styles.cardHeader}>
                  <span style={styles.orderId}>Order #{order.id}</span>
                  <span style={styles.orderTime}>
                    {new Date(order.createdAt).toLocaleTimeString()}
                  </span>
                </div>

                <div style={styles.section}>
                  <p style={styles.sectionLabel}>Customer</p>
                  <p style={styles.sectionValue}>{order.customerName}</p>
                  <p style={styles.sectionSub}>{order.customerPhone}</p>
                  <p style={styles.sectionSub}>📍 {order.customerAddress}</p>
                </div>

                <div style={styles.section}>
                  <p style={styles.sectionLabel}>Order Items</p>
                  {order.orderItems?.map(item => (
                    <div key={item.id} style={styles.itemRow}>
                      <span>{item.quantity}x {item.menuItem?.name}</span>
                      <span>€{(item.quantity * item.price).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div style={styles.totalBox}>
                  <div style={styles.totalRow}>
                    <span>Subtotal</span>
                    <span>€{order.subtotal?.toFixed(2)}</span>
                  </div>
                  <div style={styles.totalRow}>
                    <span>Delivery fee</span>
                    <span>€{order.deliveryFee?.toFixed(2)}</span>
                  </div>
                  <div style={{ ...styles.totalRow, fontWeight: '700', fontSize: '16px' }}>
                    <span>Total</span>
                    <span>€{order.total?.toFixed(2)}</span>
                  </div>
                </div>

                <div style={styles.buttons}>
                  <button
                    style={styles.acceptButton}
                    onClick={() => handleAccept(order.id)}
                  >
                    ✅ Accept Order
                  </button>
                  <button
                    style={styles.rejectButton}
                    onClick={() => handleReject(order.id)}
                  >
                    ❌ Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: { display: 'flex', minHeight: '100vh', backgroundColor: '#f0f2f5' },
  main: { marginLeft: '240px', padding: '40px', flex: 1 },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' },
  title: { fontSize: '28px', fontWeight: '700', color: '#1a1a1a', margin: 0 },
  subtitle: { color: '#888', marginTop: '4px', margin: 0 },
  refreshButton: {
    backgroundColor: '#fff', border: '1px solid #ddd', borderRadius: '8px',
    padding: '10px 16px', cursor: 'pointer', fontSize: '14px', fontWeight: '600',
  },
  loading: { textAlign: 'center', padding: '40px', color: '#888' },
  empty: {
    backgroundColor: '#fff', borderRadius: '12px', padding: '60px',
    textAlign: 'center', color: '#888', boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  },
  emptyIcon: { fontSize: '48px', marginBottom: '16px' },
  emptySubtext: { fontSize: '13px', color: '#aaa' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' },
  card: {
    backgroundColor: '#fff', borderRadius: '12px', padding: '24px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)', border: '2px solid #ff6b35',
  },
  cardHeader: {
    display: 'flex', justifyContent: 'space-between',
    alignItems: 'center', marginBottom: '16px',
  },
  orderId: { fontWeight: '700', color: '#ff6b35', fontSize: '18px' },
  orderTime: { color: '#888', fontSize: '13px' },
  section: { marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid #f0f0f0' },
  sectionLabel: { fontSize: '11px', color: '#aaa', textTransform: 'uppercase', letterSpacing: '1px', margin: '0 0 6px' },
  sectionValue: { fontSize: '15px', fontWeight: '600', color: '#1a1a1a', margin: '0 0 2px' },
  sectionSub: { fontSize: '13px', color: '#666', margin: '2px 0' },
  itemRow: { display: 'flex', justifyContent: 'space-between', padding: '4px 0', fontSize: '14px', color: '#333' },
  totalBox: { backgroundColor: '#f8f9fa', borderRadius: '8px', padding: '12px', marginBottom: '16px' },
  totalRow: { display: 'flex', justifyContent: 'space-between', padding: '4px 0', fontSize: '14px', color: '#333' },
  buttons: { display: 'flex', gap: '10px' },
  acceptButton: {
    flex: 1, padding: '12px', backgroundColor: '#4CAF50', color: '#fff',
    border: 'none', borderRadius: '8px', fontSize: '14px',
    fontWeight: '600', cursor: 'pointer',
  },
  rejectButton: {
    padding: '12px 16px', backgroundColor: '#ffe0e0', color: '#cc0000',
    border: 'none', borderRadius: '8px', fontSize: '14px',
    fontWeight: '600', cursor: 'pointer',
  },
};

export default IncomingOrders;