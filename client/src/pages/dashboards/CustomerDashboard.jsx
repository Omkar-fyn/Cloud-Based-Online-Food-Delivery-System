/**
 * =====================================================
 * CUSTOMER DASHBOARD
 * =====================================================
 */

import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../config/api';
import { Link } from 'react-router-dom';
import { FiShoppingBag, FiClock, FiHeart, FiArrowRight } from 'react-icons/fi';

function CustomerDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ total: 0, pending: 0, favorites: 0 });
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get('/orders/my-orders');
        const orders = res.data.data;
        const pendingOrders = orders.filter(o => ['pending', 'accepted', 'preparing', 'out_for_delivery'].includes(o.status));
        setStats({
          total: orders.length,
          pending: pendingOrders.length,
          favorites: 0 // favorites not implemented yet
        });
        setRecentOrders(orders.slice(0, 3)); // show top 3
      } catch (error) {
        console.error('Failed to fetch dashboard data', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ width: 50, height: 50, border: '4px solid var(--color-border)', borderTop: '4px solid var(--color-primary)', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
    </div>;
  }

  return (
    <div style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto' }}>
      <div className="fade-in">
        <h1 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '8px' }}>
          Hey, {user?.name?.split(' ')[0]}! 👋
        </h1>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.05rem', marginBottom: '40px' }}>
          What would you like to eat today?
        </p>

        {/* Quick Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '40px' }}>
          {[
            { icon: <FiShoppingBag size={24} />, label: 'Total Orders', value: stats.total, color: '#ff6b35' },
            { icon: <FiClock size={24} />, label: 'Active Orders', value: stats.pending, color: '#ffc947' },
            { icon: <FiHeart size={24} />, label: 'Favorites', value: stats.favorites, color: '#ff5252' },
          ].map((stat, i) => (
            <div key={i} style={{ padding: '24px', background: 'var(--color-bg-card)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: `${stat.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: stat.color, marginBottom: '16px' }}>{stat.icon}</div>
              <div style={{ fontSize: '1.8rem', fontWeight: '800', color: stat.color }}>{stat.value}</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', fontWeight: '500' }}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Explore Restaurants */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '800' }}>Hungry?</h2>
          <Link to="/restaurants" style={{ color: 'var(--color-primary)', textDecoration: 'none', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '4px' }}>
            Browse Restaurants <FiArrowRight />
          </Link>
        </div>

        {/* Recent Orders */}
        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', marginTop: '40px', marginBottom: '20px' }}>Recent Orders</h2>
        {recentOrders.length === 0 ? (
          <div style={{ padding: '40px', background: 'var(--color-bg-card)', borderRadius: 'var(--radius-lg)', border: '1px dashed var(--color-border)', textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🍽️</div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '8px' }}>No orders yet!</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: '16px' }}>Explore our restaurants to find your first meal.</p>
            <Link to="/restaurants" className="btn-primary" style={{ textDecoration: 'none', display: 'inline-flex', padding: '10px 20px' }}>Browse Menus</Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {recentOrders.map(order => (
              <div key={order._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px', background: 'var(--color-bg-card)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ width: 50, height: 50, borderRadius: 10, background: 'rgba(255,107,53,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>🍕</div>
                  <div>
                    <h4 style={{ fontWeight: 700, marginBottom: 4 }}>{order.restaurant?.name || 'Restaurant'}</h4>
                    <p style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>{order.items.length} items • {new Date(order.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: 800, color: 'var(--color-primary)', marginBottom: 8 }}>${order.total.toFixed(2)}</div>
                  <Link to={`/order/${order._id}`} className="btn-secondary" style={{ padding: '6px 12px', fontSize: '0.8rem', textDecoration: 'none' }}>Track Order</Link>
                </div>
              </div>
            ))}
            <Link to="/orders" style={{ color: 'var(--color-text-secondary)', textAlign: 'center', display: 'block', marginTop: '10px', textDecoration: 'none', fontSize: '0.9rem' }}>View all order history →</Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default CustomerDashboard;
