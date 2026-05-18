/**
 * =====================================================
 * ORDER TRACKING PAGE — src/pages/OrderTracking.jsx
 * =====================================================
 * Real-time order status tracking with Socket.io.
 * =====================================================
 */

import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../config/api';
import { io } from 'socket.io-client';
import { FiCheck, FiClock, FiPackage, FiTruck, FiHome } from 'react-icons/fi';

const STATUSES = [
  { key: 'pending', label: 'Order Placed', icon: <FiClock size={20} />, color: '#ffc947' },
  { key: 'accepted', label: 'Accepted', icon: <FiCheck size={20} />, color: '#448aff' },
  { key: 'preparing', label: 'Preparing', icon: <FiPackage size={20} />, color: '#ff6b35' },
  { key: 'out_for_delivery', label: 'Out for Delivery', icon: <FiTruck size={20} />, color: '#e040fb' },
  { key: 'delivered', label: 'Delivered', icon: <FiHome size={20} />, color: '#00c853' },
];

function OrderTracking() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrder();

    // Connect to Socket.io for real-time updates
    const socket = io(import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000');

    socket.on('connect', () => {
      socket.emit('join-order', id);
    });

    socket.on('order-update', (updatedOrder) => {
      if (updatedOrder._id === id) {
        setOrder(updatedOrder);
      }
    });

    return () => socket.disconnect();
  }, [id]);

  const fetchOrder = async () => {
    try {
      const res = await api.get(`/orders/${id}`);
      setOrder(res.data.data);
    } catch (error) {
      console.error('Failed to fetch order:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: 50, height: 50, border: '4px solid var(--color-border)', borderTop: '4px solid var(--color-primary)', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (!order) {
    return <div style={{ textAlign: 'center', padding: 80 }}><h2>Order not found</h2></div>;
  }

  const currentIdx = order.status === 'cancelled' ? -1 : STATUSES.findIndex((s) => s.key === order.status);

  return (
    <div style={{ padding: 40, maxWidth: 800, margin: '0 auto' }}>
      <div className="fade-in">
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: 8 }}>Order Tracking 📦</h1>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: 32 }}>
          Order #{order._id.slice(-8).toUpperCase()} • From{' '}
          <span style={{ color: 'var(--color-primary)', fontWeight: 600 }}>{order.restaurant?.name}</span>
        </p>

        {/* Status Cancelled */}
        {order.status === 'cancelled' ? (
          <div style={{ padding: 40, background: 'rgba(255,82,82,0.08)', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(255,82,82,0.2)', textAlign: 'center', marginBottom: 32 }}>
            <div style={{ fontSize: '3rem', marginBottom: 12 }}>❌</div>
            <h3 style={{ fontWeight: 700, color: '#ff5252', marginBottom: 8 }}>Order Cancelled</h3>
            {order.cancelReason && <p style={{ color: 'var(--color-text-secondary)' }}>{order.cancelReason}</p>}
          </div>
        ) : (
          /* Status Timeline */
          <div style={{ background: 'var(--color-bg-card)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', padding: 32, marginBottom: 32 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative' }}>
              {/* Progress line */}
              <div style={{ position: 'absolute', top: 20, left: 20, right: 20, height: 3, background: 'var(--color-border)', zIndex: 0 }} />
              <div style={{ position: 'absolute', top: 20, left: 20, height: 3, background: 'linear-gradient(90deg, #ff6b35, #00c853)', zIndex: 1, width: `${Math.max(0, (currentIdx / (STATUSES.length - 1)) * 100)}%`, transition: 'width 0.8s ease' }} />

              {STATUSES.map((s, i) => {
                const isActive = i <= currentIdx;
                const isCurrent = i === currentIdx;
                return (
                  <div key={s.key} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 2, flex: 1 }}>
                    <div style={{
                      width: 44, height: 44, borderRadius: '50%',
                      background: isActive ? s.color : 'var(--color-bg-secondary)',
                      border: `3px solid ${isActive ? s.color : 'var(--color-border)'}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: isActive ? 'white' : 'var(--color-text-muted)',
                      transition: 'all 0.5s', transform: isCurrent ? 'scale(1.15)' : 'scale(1)',
                      boxShadow: isCurrent ? `0 0 20px ${s.color}40` : 'none',
                    }}>
                      {s.icon}
                    </div>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600, marginTop: 8, color: isActive ? 'var(--color-text-primary)' : 'var(--color-text-muted)', textAlign: 'center' }}>
                      {s.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Order Items */}
        <div style={{ background: 'var(--color-bg-card)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', padding: 24 }}>
          <h3 style={{ fontWeight: 700, marginBottom: 16 }}>Order Items</h3>
          {order.items.map((item, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: i < order.items.length - 1 ? '1px solid var(--color-border)' : 'none' }}>
              <span>{item.quantity}x {item.name}</span>
              <span style={{ fontWeight: 700 }}>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div style={{ height: 1, background: 'var(--color-border)', margin: '12px 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: '1.1rem' }}>
            <span>Total</span>
            <span style={{ color: 'var(--color-primary)' }}>${order.total.toFixed(2)}</span>
          </div>
        </div>

        <div style={{ marginTop: 24, textAlign: 'center' }}>
          <Link to="/orders" style={{ color: 'var(--color-primary)', textDecoration: 'none', fontWeight: 600, fontSize: '0.9rem' }}>
            ← View All Orders
          </Link>
        </div>
      </div>
    </div>
  );
}

export default OrderTracking;
