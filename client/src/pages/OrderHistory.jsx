/**
 * =====================================================
 * ORDER HISTORY PAGE — src/pages/OrderHistory.jsx
 * =====================================================
 */

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../config/api';
import { FiClock, FiCheck, FiTruck, FiPackage, FiX } from 'react-icons/fi';

const statusConfig = {
  pending: { color: '#ffc947', icon: <FiClock size={14} />, label: 'Pending' },
  accepted: { color: '#448aff', icon: <FiCheck size={14} />, label: 'Accepted' },
  preparing: { color: '#ff6b35', icon: <FiPackage size={14} />, label: 'Preparing' },
  out_for_delivery: { color: '#e040fb', icon: <FiTruck size={14} />, label: 'On the way' },
  delivered: { color: '#00c853', icon: <FiCheck size={14} />, label: 'Delivered' },
  cancelled: { color: '#ff5252', icon: <FiX size={14} />, label: 'Cancelled' },
};

function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await api.get('/orders/my-orders');
        setOrders(res.data.data);
      } catch (error) {
        console.error('Failed to fetch orders:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) {
    return (
      <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: 50, height: 50, border: '4px solid var(--color-border)', borderTop: '4px solid var(--color-primary)', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    <div style={{ padding: 40, maxWidth: 900, margin: '0 auto' }}>
      <div className="fade-in">
        <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: 32 }}>Order History 📋</h1>

        {orders.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 60, background: 'var(--color-bg-card)', borderRadius: 'var(--radius-lg)', border: '1px dashed var(--color-border)' }}>
            <div style={{ fontSize: '3rem', marginBottom: 16 }}>📦</div>
            <h3 style={{ fontWeight: 700, marginBottom: 8 }}>No orders yet</h3>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: 24 }}>Start ordering from your favorite restaurants!</p>
            <Link to="/restaurants" className="btn-primary" style={{ textDecoration: 'none' }}>Browse Restaurants</Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {orders.map((order) => {
              const sc = statusConfig[order.status] || statusConfig.pending;
              return (
                <Link key={order._id} to={`/order/${order._id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                  <div className="card-hover" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 20, background: 'var(--color-bg-card)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                      {order.restaurant?.image ? (
                        <div style={{ width: 50, height: 50, borderRadius: 10, background: `url(${order.restaurant.image}) center/cover` }} />
                      ) : (
                        <div style={{ width: 50, height: 50, borderRadius: 10, background: 'rgba(255,107,53,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>🍕</div>
                      )}
                      <div>
                        <h4 style={{ fontWeight: 700, marginBottom: 4 }}>{order.restaurant?.name || 'Restaurant'}</h4>
                        <p style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
                          {order.items.length} items • {new Date(order.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div style={{ textAlign: 'right', display: 'flex', alignItems: 'center', gap: 16 }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '5px 12px', background: `${sc.color}15`, color: sc.color, borderRadius: 999, fontSize: '0.8rem', fontWeight: 600 }}>
                        {sc.icon} {sc.label}
                      </span>
                      <span style={{ fontWeight: 800, color: 'var(--color-primary)' }}>${order.total.toFixed(2)}</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default OrderHistory;
