/**
 * =====================================================
 * ADMIN DASHBOARD (Full) — Phase 7 Implementation
 * =====================================================
 * View and manage all users, restaurants, and orders.
 * =====================================================
 */

import { useState, useEffect } from 'react';
import api from '../../config/api';
import toast from 'react-hot-toast';
import { FiUsers, FiShoppingBag, FiPackage, FiDollarSign, FiToggleLeft, FiToggleRight } from 'react-icons/fi';

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchAll(); }, []);

  const fetchAll = async () => {
    try {
      const [statsRes, usersRes, restRes, ordersRes] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/admin/users'),
        api.get('/admin/restaurants'),
        api.get('/admin/orders'),
      ]);
      setStats(statsRes.data.data);
      setUsers(usersRes.data.data);
      setRestaurants(restRes.data.data);
      setOrders(ordersRes.data.data);
    } catch (error) {
      console.error('Failed to fetch admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleUser = async (id) => {
    try {
      const res = await api.put(`/admin/users/${id}/toggle`);
      setUsers(users.map(u => u._id === id ? res.data.data : u));
      toast.success(res.data.message);
    } catch (error) {
      toast.error('Failed to toggle user');
    }
  };

  const toggleRestaurant = async (id) => {
    try {
      const res = await api.put(`/admin/restaurants/${id}/toggle`);
      setRestaurants(restaurants.map(r => r._id === id ? res.data.data : r));
      toast.success(res.data.message);
    } catch (error) {
      toast.error('Failed to toggle restaurant');
    }
  };

  if (loading) {
    return <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ width: 50, height: 50, border: '4px solid var(--color-border)', borderTop: '4px solid var(--color-primary)', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>;
  }

  const tabs = [
    { key: 'overview', label: '📊 Overview' },
    { key: 'users', label: `👥 Users (${users.length})` },
    { key: 'restaurants', label: `🏪 Restaurants (${restaurants.length})` },
    { key: 'orders', label: `📦 Orders (${orders.length})` },
  ];

  return (
    <div style={{ padding: 40, maxWidth: 1200, margin: '0 auto' }}>
      <div className="fade-in">
        <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: 32 }}>Admin Panel 🛡️</h1>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 32, flexWrap: 'wrap' }}>
          {tabs.map(t => (
            <button key={t.key} onClick={() => setActiveTab(t.key)} style={{
              padding: '10px 20px', borderRadius: 999, border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem',
              background: activeTab === t.key ? 'linear-gradient(135deg, #ff6b35, #e55a2b)' : 'var(--color-bg-card)',
              color: activeTab === t.key ? 'white' : 'var(--color-text-secondary)',
              borderWidth: 1, borderStyle: 'solid', borderColor: activeTab === t.key ? 'transparent' : 'var(--color-border)',
            }}>{t.label}</button>
          ))}
        </div>

        {/* OVERVIEW */}
        {activeTab === 'overview' && stats && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
            {[
              { icon: <FiUsers size={24} />, label: 'Total Users', value: stats.totalUsers, color: '#448aff' },
              { icon: <FiShoppingBag size={24} />, label: 'Restaurants', value: stats.totalRestaurants, color: '#ff6b35' },
              { icon: <FiPackage size={24} />, label: 'Total Orders', value: stats.totalOrders, color: '#e040fb' },
              { icon: <FiDollarSign size={24} />, label: 'Revenue', value: `$${stats.totalRevenue.toFixed(2)}`, color: '#00c853' },
            ].map((s, i) => (
              <div key={i} style={{ padding: 24, background: 'var(--color-bg-card)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)' }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: `${s.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: s.color, marginBottom: 16 }}>{s.icon}</div>
                <div style={{ fontSize: '1.8rem', fontWeight: 800, color: s.color }}>{s.value}</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', fontWeight: 500 }}>{s.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* USERS */}
        {activeTab === 'users' && (
          <div style={{ background: 'var(--color-bg-card)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                  {['Name', 'Email', 'Role', 'Status', 'Action'].map(h => (
                    <th key={h} style={{ padding: '14px 16px', textAlign: 'left', fontSize: '0.82rem', fontWeight: 600, color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u._id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                    <td style={{ padding: '12px 16px', fontWeight: 600 }}>{u.name}</td>
                    <td style={{ padding: '12px 16px', color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>{u.email}</td>
                    <td style={{ padding: '12px 16px' }}>
                      <span style={{ padding: '3px 10px', borderRadius: 999, fontSize: '0.75rem', fontWeight: 600, background: 'rgba(255,107,53,0.1)', color: '#ff8c5a', textTransform: 'capitalize' }}>{u.role.replace('_', ' ')}</span>
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      <span style={{ color: u.isActive ? '#00c853' : '#ff5252', fontWeight: 600, fontSize: '0.85rem' }}>{u.isActive ? 'Active' : 'Inactive'}</span>
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      <button onClick={() => toggleUser(u._id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: u.isActive ? '#ff5252' : '#00c853', fontSize: '0.85rem', fontWeight: 500, display: 'flex', alignItems: 'center', gap: 4 }}>
                        {u.isActive ? <><FiToggleRight size={18} /> Deactivate</> : <><FiToggleLeft size={18} /> Activate</>}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* RESTAURANTS */}
        {activeTab === 'restaurants' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
            {restaurants.map(r => (
              <div key={r._id} style={{ background: 'var(--color-bg-card)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                  <h4 style={{ fontWeight: 700 }}>{r.name}</h4>
                  <span style={{ fontSize: '0.75rem', padding: '3px 10px', borderRadius: 999, fontWeight: 600, background: r.isActive ? 'rgba(0,200,83,0.12)' : 'rgba(255,82,82,0.12)', color: r.isActive ? '#00c853' : '#ff5252' }}>
                    {r.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <p style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)', marginBottom: 8 }}>Owner: {r.owner?.name || 'N/A'}</p>
                <p style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)', marginBottom: 12 }}>{r.cuisine?.join(', ')}</p>
                <button onClick={() => toggleRestaurant(r._id)} style={{ padding: '6px 14px', borderRadius: 8, border: 'none', cursor: 'pointer', fontWeight: 500, fontSize: '0.82rem', background: r.isActive ? 'rgba(255,82,82,0.12)' : 'rgba(0,200,83,0.12)', color: r.isActive ? '#ff5252' : '#00c853' }}>
                  {r.isActive ? 'Deactivate' : 'Activate'}
                </button>
              </div>
            ))}
          </div>
        )}

        {/* ORDERS */}
        {activeTab === 'orders' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {orders.map(o => (
              <div key={o._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 16, background: 'var(--color-bg-card)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
                <div>
                  <span style={{ fontWeight: 700 }}>#{o._id.slice(-6).toUpperCase()}</span>
                  <span style={{ color: 'var(--color-text-muted)', fontSize: '0.82rem', marginLeft: 12 }}>
                    {o.customer?.name} → {o.restaurant?.name}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ padding: '4px 10px', borderRadius: 999, fontSize: '0.75rem', fontWeight: 600, background: 'rgba(255,107,53,0.12)', color: '#ff8c5a', textTransform: 'capitalize' }}>
                    {o.status.replace('_', ' ')}
                  </span>
                  <span style={{ fontWeight: 800, color: 'var(--color-primary)' }}>${o.total.toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
