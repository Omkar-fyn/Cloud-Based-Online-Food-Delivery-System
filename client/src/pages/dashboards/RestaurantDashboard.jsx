/**
 * =====================================================
 * RESTAURANT DASHBOARD (Full) — Phase 3/5 Implementation
 * =====================================================
 * Restaurant owner can: create restaurant, manage menu,
 * and handle incoming orders with status updates.
 * =====================================================
 */

import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../config/api';
import toast from 'react-hot-toast';
import { FiPlus, FiEdit2, FiTrash2, FiPackage, FiCheck, FiX } from 'react-icons/fi';

const ORDER_STATUSES = ['accepted', 'preparing', 'out_for_delivery', 'delivered'];

function RestaurantDashboard() {
  const { user } = useAuth();
  const [restaurant, setRestaurant] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState('orders');
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [showMenuForm, setShowMenuForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', description: '', cuisine: '', phone: '', 'address.city': '', deliveryFee: '2.99', estimatedDeliveryTime: '30' });
  const [menuForm, setMenuForm] = useState({ name: '', description: '', price: '', category: '', isVeg: false, spiceLevel: '1' });

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      const res = await api.get('/restaurants/owner/my-restaurant');
      setRestaurant(res.data.data);
      // Fetch menu items
      const menuRes = await api.get(`/menu/${res.data.data._id}`);
      setMenuItems(menuRes.data.data);
      // Fetch orders
      const orderRes = await api.get('/orders/restaurant-orders');
      setOrders(orderRes.data.data);
    } catch (error) {
      if (error.response?.status === 404) {
        setShowForm(true); // No restaurant yet
      }
    } finally {
      setLoading(false);
    }
  };

  const createRestaurant = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      Object.entries(formData).forEach(([k, v]) => data.append(k, v));
      const res = await api.post('/restaurants', data, { headers: { 'Content-Type': 'multipart/form-data' } });
      setRestaurant(res.data.data);
      setShowForm(false);
      toast.success('Restaurant created! 🎉');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create restaurant');
    }
  };

  const addMenuItem = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      Object.entries(menuForm).forEach(([k, v]) => data.append(k, v));
      const res = await api.post('/menu', data, { headers: { 'Content-Type': 'multipart/form-data' } });
      setMenuItems([...menuItems, res.data.data]);
      setMenuForm({ name: '', description: '', price: '', category: '', isVeg: false, spiceLevel: '1' });
      setShowMenuForm(false);
      toast.success('Menu item added!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add menu item');
    }
  };

  const deleteMenuItem = async (id) => {
    if (!window.confirm('Delete this item?')) return;
    try {
      await api.delete(`/menu/${id}`);
      setMenuItems(menuItems.filter(m => m._id !== id));
      toast.success('Item deleted');
    } catch (error) {
      toast.error('Failed to delete');
    }
  };

  const updateOrderStatus = async (orderId, status) => {
    try {
      await api.put(`/orders/${orderId}/status`, { status });
      setOrders(orders.map(o => o._id === orderId ? { ...o, status } : o));
      toast.success(`Order ${status.replace('_', ' ')}`);
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const inputStyle = { width: '100%', padding: '10px 14px', background: 'var(--color-bg-secondary)', border: '1px solid var(--color-border)', borderRadius: 10, color: 'var(--color-text-primary)', fontSize: '0.9rem', fontFamily: 'Inter, sans-serif' };

  if (loading) {
    return <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ width: 50, height: 50, border: '4px solid var(--color-border)', borderTop: '4px solid var(--color-primary)', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>;
  }

  // CREATE RESTAURANT FORM
  if (showForm || !restaurant) {
    return (
      <div style={{ padding: 40, maxWidth: 600, margin: '0 auto' }}>
        <div className="fade-in">
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: 8 }}>Create Your Restaurant 🏪</h1>
          <p style={{ color: 'var(--color-text-secondary)', marginBottom: 32 }}>Set up your restaurant to start receiving orders.</p>
          <form onSubmit={createRestaurant} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <input style={inputStyle} placeholder="Restaurant Name *" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
            <textarea style={{...inputStyle, minHeight: 80, resize: 'vertical'}} placeholder="Description" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
            <input style={inputStyle} placeholder="Cuisine (comma separated: Indian, Chinese)" value={formData.cuisine} onChange={e => setFormData({...formData, cuisine: e.target.value})} />
            <input style={inputStyle} placeholder="Phone" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
            <input style={inputStyle} placeholder="City" value={formData['address.city']} onChange={e => setFormData({...formData, 'address.city': e.target.value})} />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <input style={inputStyle} type="number" step="0.01" placeholder="Delivery Fee ($)" value={formData.deliveryFee} onChange={e => setFormData({...formData, deliveryFee: e.target.value})} />
              <input style={inputStyle} type="number" placeholder="Delivery Time (min)" value={formData.estimatedDeliveryTime} onChange={e => setFormData({...formData, estimatedDeliveryTime: e.target.value})} />
            </div>
            <button type="submit" className="btn-primary" style={{ justifyContent: 'center', padding: 14 }}>Create Restaurant</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: 40, maxWidth: 1200, margin: '0 auto' }}>
      <div className="fade-in">
        <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: 8 }}>{restaurant.name} 🍳</h1>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: 32 }}>Manage your menu and orders</p>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 32 }}>
          {['orders', 'menu'].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{
              padding: '10px 24px', borderRadius: 999, border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: '0.9rem',
              background: activeTab === tab ? 'linear-gradient(135deg, #ff6b35, #e55a2b)' : 'var(--color-bg-card)',
              color: activeTab === tab ? 'white' : 'var(--color-text-secondary)',
              borderWidth: 1, borderStyle: 'solid', borderColor: activeTab === tab ? 'transparent' : 'var(--color-border)',
            }}>{tab === 'orders' ? `📦 Orders (${orders.length})` : `📋 Menu (${menuItems.length})`}</button>
          ))}
        </div>

        {/* ORDERS TAB */}
        {activeTab === 'orders' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {orders.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 60, background: 'var(--color-bg-card)', borderRadius: 'var(--radius-lg)', border: '1px dashed var(--color-border)' }}>
                <div style={{ fontSize: '3rem', marginBottom: 16 }}>📭</div>
                <h3 style={{ fontWeight: 700 }}>No orders yet</h3>
              </div>
            ) : orders.map(order => (
              <div key={order._id} style={{ background: 'var(--color-bg-card)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <div>
                    <span style={{ fontWeight: 700 }}>#{order._id.slice(-6).toUpperCase()}</span>
                    <span style={{ color: 'var(--color-text-muted)', fontSize: '0.82rem', marginLeft: 12 }}>
                      {order.customer?.name} • {new Date(order.createdAt).toLocaleString()}
                    </span>
                  </div>
                  <span style={{ padding: '4px 12px', borderRadius: 999, fontSize: '0.78rem', fontWeight: 600, background: order.status === 'delivered' ? 'rgba(0,200,83,0.12)' : order.status === 'cancelled' ? 'rgba(255,82,82,0.12)' : 'rgba(255,107,53,0.12)', color: order.status === 'delivered' ? '#00c853' : order.status === 'cancelled' ? '#ff5252' : '#ff6b35' }}>
                    {order.status.replace('_', ' ')}
                  </span>
                </div>
                <div style={{ marginBottom: 12, fontSize: '0.88rem', color: 'var(--color-text-secondary)' }}>
                  {order.items.map(i => `${i.quantity}x ${i.name}`).join(', ')} — <strong style={{ color: 'var(--color-primary)' }}>${order.total.toFixed(2)}</strong>
                </div>
                {!['delivered', 'cancelled'].includes(order.status) && (
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {ORDER_STATUSES.filter(s => {
                      const idx = ORDER_STATUSES.indexOf(order.status);
                      return ORDER_STATUSES.indexOf(s) > idx || (order.status === 'pending' && s === 'accepted');
                    }).slice(0, 1).map(s => (
                      <button key={s} onClick={() => updateOrderStatus(order._id, s)} className="btn-primary" style={{ padding: '8px 16px', fontSize: '0.82rem' }}>
                        <FiCheck size={14} /> Mark as {s.replace('_', ' ')}
                      </button>
                    ))}
                    {order.status === 'pending' && (
                      <button onClick={() => updateOrderStatus(order._id, 'cancelled')} style={{ padding: '8px 16px', fontSize: '0.82rem', background: 'transparent', border: '1px solid rgba(255,82,82,0.3)', color: '#ff5252', borderRadius: 10, cursor: 'pointer', fontWeight: 500, display: 'flex', alignItems: 'center', gap: 6 }}>
                        <FiX size={14} /> Reject
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* MENU TAB */}
        {activeTab === 'menu' && (
          <div>
            <button onClick={() => setShowMenuForm(!showMenuForm)} className="btn-primary" style={{ marginBottom: 24 }}>
              <FiPlus size={16} /> {showMenuForm ? 'Cancel' : 'Add Menu Item'}
            </button>

            {showMenuForm && (
              <form onSubmit={addMenuItem} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 32, padding: 24, background: 'var(--color-bg-card)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
                <input style={inputStyle} placeholder="Item Name *" required value={menuForm.name} onChange={e => setMenuForm({...menuForm, name: e.target.value})} />
                <input style={inputStyle} type="number" step="0.01" placeholder="Price *" required value={menuForm.price} onChange={e => setMenuForm({...menuForm, price: e.target.value})} />
                <input style={inputStyle} placeholder="Category (e.g. Starters)" required value={menuForm.category} onChange={e => setMenuForm({...menuForm, category: e.target.value})} />
                <select style={inputStyle} value={menuForm.spiceLevel} onChange={e => setMenuForm({...menuForm, spiceLevel: e.target.value})}>
                  <option value="1">Mild 🌶️</option><option value="2">Medium 🌶️🌶️</option><option value="3">Hot 🌶️🌶️🌶️</option><option value="4">Very Hot 🌶️🌶️🌶️🌶️</option><option value="5">Extreme 🔥</option>
                </select>
                <textarea style={{...inputStyle, gridColumn: '1 / -1', minHeight: 60}} placeholder="Description" value={menuForm.description} onChange={e => setMenuForm({...menuForm, description: e.target.value})} />
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.9rem', color: 'var(--color-text-secondary)', cursor: 'pointer' }}>
                  <input type="checkbox" checked={menuForm.isVeg} onChange={e => setMenuForm({...menuForm, isVeg: e.target.checked})} /> Vegetarian
                </label>
                <button type="submit" className="btn-primary" style={{ justifyContent: 'center' }}>Add Item</button>
              </form>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
              {menuItems.map(item => (
                <div key={item._id} style={{ background: 'var(--color-bg-card)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', padding: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <div style={{ width: 12, height: 12, borderRadius: 2, border: `2px solid ${item.isVeg ? '#00c853' : '#ff5252'}` }}><div style={{ width: 5, height: 5, borderRadius: '50%', background: item.isVeg ? '#00c853' : '#ff5252', margin: '1.5px auto' }} /></div>
                      <h4 style={{ fontWeight: 700 }}>{item.name}</h4>
                    </div>
                    <button onClick={() => deleteMenuItem(item._id)} style={{ background: 'none', border: 'none', color: '#ff5252', cursor: 'pointer' }}><FiTrash2 size={16} /></button>
                  </div>
                  <p style={{ fontSize: '0.82rem', color: 'var(--color-text-secondary)', marginBottom: 8 }}>{item.category}</p>
                  <span style={{ fontWeight: 800, color: 'var(--color-primary)' }}>${item.price.toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default RestaurantDashboard;
