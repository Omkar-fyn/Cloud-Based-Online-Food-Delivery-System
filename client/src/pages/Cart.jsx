/**
 * =====================================================
 * CART PAGE — src/pages/Cart.jsx
 * =====================================================
 * Shows cart items with quantity controls and checkout.
 * =====================================================
 */

import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { FiPlus, FiMinus, FiTrash2, FiArrowRight, FiShoppingBag } from 'react-icons/fi';
import api from '../config/api';
import toast from 'react-hot-toast';
import { useState } from 'react';

function Cart() {
  const { cartItems, cartRestaurant, updateQuantity, removeFromCart, clearCart, subtotal, deliveryFee, total, itemCount } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    if (!isAuthenticated) {
      toast.error('Please login to place an order');
      navigate('/login');
      return;
    }

    setLoading(true);
    try {
      // Create order in backend
      const orderData = {
        restaurant: cartRestaurant._id,
        items: cartItems.map((item) => ({
          menuItem: item._id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
        })),
        subtotal,
        deliveryFee,
        total,
        deliveryAddress: 'Default Address', // Will be improved later
      };

      const res = await api.post('/orders', orderData);
      clearCart();
      toast.success('Order placed successfully! 🎉');
      navigate(`/order/${res.data.data._id}`);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 40 }}>
        <div className="fade-in" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '4rem', marginBottom: 16 }}>🛒</div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: 8 }}>Your cart is empty</h2>
          <p style={{ color: 'var(--color-text-secondary)', marginBottom: 24 }}>Add some delicious items from a restaurant!</p>
          <Link to="/restaurants" className="btn-primary" style={{ textDecoration: 'none' }}>
            <FiShoppingBag /> Browse Restaurants
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: 40, maxWidth: 900, margin: '0 auto' }}>
      <div className="fade-in">
        <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: 8 }}>Your Cart 🛒</h1>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: 32 }}>
          {itemCount} items from <span style={{ color: 'var(--color-primary)', fontWeight: 600 }}>{cartRestaurant?.name}</span>
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 32 }}>
          {/* Cart Items */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {cartItems.map((item) => (
              <div key={item._id} style={{
                display: 'flex', alignItems: 'center', gap: 16, padding: 16,
                background: 'var(--color-bg-card)', borderRadius: 'var(--radius-md)',
                border: '1px solid var(--color-border)',
              }}>
                {item.image && (
                  <div style={{ width: 70, height: 70, borderRadius: 10, background: `url(${item.image}) center/cover`, flexShrink: 0 }} />
                )}
                <div style={{ flex: 1 }}>
                  <h4 style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: 4 }}>{item.name}</h4>
                  <span style={{ color: 'var(--color-primary)', fontWeight: 700 }}>${item.price.toFixed(2)}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <button onClick={() => updateQuantity(item._id, item.quantity - 1)} style={{ background: 'var(--color-bg-secondary)', border: '1px solid var(--color-border)', color: 'var(--color-text-primary)', width: 32, height: 32, borderRadius: 8, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <FiMinus size={14} />
                  </button>
                  <span style={{ fontWeight: 700, minWidth: 20, textAlign: 'center' }}>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item._id, item.quantity + 1)} style={{ background: 'var(--color-bg-secondary)', border: '1px solid var(--color-border)', color: 'var(--color-text-primary)', width: 32, height: 32, borderRadius: 8, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <FiPlus size={14} />
                  </button>
                </div>
                <span style={{ fontWeight: 800, color: 'var(--color-primary)', minWidth: 60, textAlign: 'right' }}>
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
                <button onClick={() => removeFromCart(item._id)} style={{ background: 'none', border: 'none', color: '#ff5252', cursor: 'pointer', padding: 6 }}>
                  <FiTrash2 size={16} />
                </button>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div style={{
            background: 'var(--color-bg-card)', borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--color-border)', padding: 24, height: 'fit-content', position: 'sticky', top: 100,
          }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 20 }}>Order Summary</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
                <span>Subtotal ({itemCount} items)</span><span>${subtotal.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
                <span>Delivery Fee</span><span>${deliveryFee.toFixed(2)}</span>
              </div>
              <div style={{ height: 1, background: 'var(--color-border)' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: '1.15rem' }}>
                <span>Total</span><span style={{ color: 'var(--color-primary)' }}>${total.toFixed(2)}</span>
              </div>
            </div>
            <button onClick={handleCheckout} disabled={loading} className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px', fontSize: '1rem', opacity: loading ? 0.7 : 1 }}>
              {loading ? 'Placing Order...' : <><FiArrowRight /> Place Order — ${total.toFixed(2)}</>}
            </button>
            <button onClick={clearCart} style={{
              width: '100%', marginTop: 12, padding: '10px', background: 'transparent',
              border: '1px solid rgba(255,82,82,0.3)', color: '#ff5252', borderRadius: 'var(--radius-md)',
              cursor: 'pointer', fontSize: '0.85rem', fontWeight: 500,
            }}>Clear Cart</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
