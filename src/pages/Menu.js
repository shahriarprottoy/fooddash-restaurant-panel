import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import API from '../services/api';

function Menu() {
  const [restaurants, setRestaurants] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    restaurantId: '',
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await API.get('/restaurants');
      setRestaurants(response.data);
      const allItems = response.data.flatMap(r =>
        r.menuItems.map(item => ({ ...item, restaurantName: r.name }))
      );
      setMenuItems(allItems);
    } catch (err) {
      setError('Failed to load menu');
    }
    setLoading(false);
  };

  const handleAdd = async () => {
    try {
      await API.post('/menu', {
        ...formData,
        price: parseFloat(formData.price),
        restaurantId: parseInt(formData.restaurantId),
      });
      setShowForm(false);
      setFormData({ name: '', description: '', price: '', restaurantId: '' });
      fetchData();
    } catch (err) {
      setError('Failed to add menu item');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this menu item?')) {
      try {
        await API.delete(`/menu/${id}`);
        fetchData();
      } catch (err) {
        setError('Failed to delete item');
      }
    }
  };

  return (
    <div style={styles.container}>
      <Sidebar />
      <div style={styles.main}>
        <div style={styles.header}>
          <div>
            <h1 style={styles.title}>🍔 Menu Management</h1>
            <p style={styles.subtitle}>{menuItems.length} items total</p>
          </div>
          <button style={styles.addButton} onClick={() => setShowForm(!showForm)}>
            + Add Item
          </button>
        </div>

        {error && <div style={styles.error}>{error}</div>}

        {showForm && (
          <div style={styles.form}>
            <h3 style={styles.formTitle}>Add New Menu Item</h3>
            <div style={styles.formGrid}>
              <input
                style={styles.input}
                placeholder="Item name (e.g. Burger)"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
              <input
                style={styles.input}
                placeholder="Price (e.g. 9.99)"
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              />
              <input
                style={styles.input}
                placeholder="Description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
              <select
                style={styles.input}
                value={formData.restaurantId}
                onChange={(e) => setFormData({ ...formData, restaurantId: e.target.value })}
              >
                <option value="">Select Restaurant</option>
                {restaurants.map(r => (
                  <option key={r.id} value={r.id}>{r.name}</option>
                ))}
              </select>
            </div>
            <div style={styles.formButtons}>
              <button style={styles.saveButton} onClick={handleAdd}>Save Item</button>
              <button style={styles.cancelButton} onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </div>
        )}

        {loading ? (
          <div style={styles.loading}>Loading menu...</div>
        ) : (
          <div style={styles.grid}>
            {menuItems.map(item => (
              <div key={item.id} style={styles.card}>
                <div style={styles.cardHeader}>
                  <span style={styles.itemName}>{item.name}</span>
                  <span style={styles.itemPrice}>€{item.price?.toFixed(2)}</span>
                </div>
                <p style={styles.itemDesc}>
                  {item.description || 'No description'}
                </p>
                <p style={styles.itemRestaurant}>
                  🍽️ {item.restaurantName}
                </p>
                <div style={styles.cardFooter}>
                  <span style={{
                    ...styles.availableBadge,
                    backgroundColor: item.available ? '#e8f5e9' : '#fce4ec',
                    color: item.available ? '#2e7d32' : '#c62828',
                  }}>
                    {item.available ? '✅ Available' : '❌ Unavailable'}
                  </span>
                  <button
                    style={styles.deleteButton}
                    onClick={() => handleDelete(item.id)}
                  >
                    Delete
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
  addButton: {
    backgroundColor: '#ff6b35', color: '#fff', border: 'none',
    borderRadius: '8px', padding: '12px 20px', fontSize: '14px',
    fontWeight: '600', cursor: 'pointer',
  },
  error: {
    backgroundColor: '#ffe0e0', color: '#cc0000', padding: '12px',
    borderRadius: '8px', marginBottom: '20px', fontSize: '14px',
  },
  form: {
    backgroundColor: '#fff', borderRadius: '12px', padding: '24px',
    marginBottom: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  },
  formTitle: { margin: '0 0 16px', fontSize: '16px', color: '#1a1a1a' },
  formGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' },
  input: {
    padding: '10px 14px', borderRadius: '8px',
    border: '1px solid #ddd', fontSize: '14px', outline: 'none',
  },
  formButtons: { display: 'flex', gap: '10px', marginTop: '16px' },
  saveButton: {
    backgroundColor: '#ff6b35', color: '#fff', border: 'none',
    borderRadius: '8px', padding: '10px 20px', fontSize: '14px',
    fontWeight: '600', cursor: 'pointer',
  },
  cancelButton: {
    backgroundColor: '#f0f2f5', color: '#333', border: 'none',
    borderRadius: '8px', padding: '10px 20px', fontSize: '14px', cursor: 'pointer',
  },
  loading: { textAlign: 'center', padding: '40px', color: '#888' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' },
  card: {
    backgroundColor: '#fff', borderRadius: '12px', padding: '20px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' },
  itemName: { fontWeight: '700', fontSize: '16px', color: '#1a1a1a' },
  itemPrice: { fontWeight: '700', fontSize: '16px', color: '#ff6b35' },
  itemDesc: { fontSize: '13px', color: '#666', margin: '0 0 8px' },
  itemRestaurant: { fontSize: '12px', color: '#888', margin: '0 0 12px' },
  cardFooter: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  availableBadge: {
    padding: '4px 10px', borderRadius: '20px',
    fontSize: '12px', fontWeight: '600',
  },
  deleteButton: {
    backgroundColor: '#ffe0e0', color: '#cc0000', border: 'none',
    borderRadius: '6px', padding: '6px 12px', fontSize: '12px',
    cursor: 'pointer', fontWeight: '600',
  },
};

export default Menu;