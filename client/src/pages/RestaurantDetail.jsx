/**
 * =====================================================
 * RESTAURANT DETAIL PAGE — src/pages/RestaurantDetail.jsx
 * =====================================================
 */

import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../config/api';
import { useCart } from '../context/CartContext';
import { FiStar, FiClock, FiMapPin, FiPlus, FiMinus } from 'react-icons/fi';

function RestaurantDetail() {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [grouped, setGrouped] = useState({});
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('');
  const { addToCart, cartItems, updateQuantity } = useCart();

  useEffect(() => { fetchRestaurant(); }, [id]);

  const fetchRestaurant = async () => {
    try {
      const res = await api.get(`/restaurants/${id}`);
      setRestaurant(res.data.data.restaurant);
      setMenuItems(res.data.data.menuItems);
      const groups = res.data.data.menuItems.reduce((acc, item) => {
        if (!acc[item.category]) acc[item.category] = [];
        acc[item.category].push(item);
        return acc;
      }, {});
      setGrouped(groups);
      const cats = Object.keys(groups);
      if (cats.length > 0) setActiveCategory(cats[0]);
    } catch (error) {
      console.error('Failed to fetch restaurant:', error);
    } finally {
      setLoading(false);
    }
  };

  const getCartQty = (itemId) => {
    const item = cartItems.find((i) => i._id === itemId);
    return item ? item.quantity : 0;
  };

  if (loading) {
    return (
      <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="pulse-glow" style={{ width: 50, height: 50, borderRadius: '50%', border: '4px solid var(--color-border)', borderTop: '4px solid var(--color-primary)', animation: 'spin 0.8s linear infinite' }} />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (!restaurant) {
    return <div style={{ textAlign: 'center', padding: '80px' }}><h2>Restaurant not found</h2></div>;
  }

  return (
    <div className="fade-in">
      {/* Banner */}
      <div style={{
        height: '250px',
        background: restaurant.image
          ? `linear-gradient(to bottom, transparent 30%, var(--color-bg-primary)), url(${restaurant.image}) center/cover`
          : 'linear-gradient(135deg, rgba(255,107,53,0.2), rgba(255,201,71,0.15))',
        display: 'flex', alignItems: 'flex-end', padding: '40px',
      }}>
        <div style={{ maxWidth: 1200, width: '100%', margin: '0 auto' }}>
          <h1 style={{ fontSize: '2.4rem', fontWeight: 900, marginBottom: 8 }}>{restaurant.name}</h1>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            {restaurant.rating > 0 && <span style={{ color: '#00c853', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4 }}><FiStar size={14} />{restaurant.rating.toFixed(1)}</span>}
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><FiClock size={14} />{restaurant.estimatedDeliveryTime} min</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><FiMapPin size={14} />{restaurant.address?.city || 'N/A'}</span>
            {restaurant.cuisine?.map((c, i) => (
              <span key={i} style={{ padding: '3px 12px', background: 'rgba(255,107,53,0.12)', color: '#ff8c5a', borderRadius: 999, fontSize: '0.8rem', fontWeight: 500 }}>{c}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Menu */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: 40 }}>
        {menuItems.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px', background: 'var(--color-bg-card)', borderRadius: 'var(--radius-lg)', border: '1px dashed var(--color-border)' }}>
            <div style={{ fontSize: '3rem', marginBottom: 16 }}>📋</div>
            <h3 style={{ fontWeight: 700, marginBottom: 8 }}>Menu is empty</h3>
            <p style={{ color: 'var(--color-text-secondary)' }}>No items yet.</p>
          </div>
        ) : (
          <>
            {/* Category Tabs */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 32, overflowX: 'auto', paddingBottom: 8 }}>
              {Object.keys(grouped).map((cat) => (
                <button key={cat} onClick={() => setActiveCategory(cat)} style={{
                  padding: '10px 20px', borderRadius: 999, border: activeCategory === cat ? 'none' : '1px solid var(--color-border)',
                  background: activeCategory === cat ? 'linear-gradient(135deg, #ff6b35, #e55a2b)' : 'var(--color-bg-card)',
                  color: activeCategory === cat ? 'white' : 'var(--color-text-secondary)',
                  fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap',
                }}>{cat} ({grouped[cat].length})</button>
              ))}
            </div>

            {/* Items Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
              {(grouped[activeCategory] || []).map((item) => {
                const qty = getCartQty(item._id);
                return (
                  <div key={item._id} style={{ background: 'var(--color-bg-card)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', overflow: 'hidden' }}>
                    {item.image && <div style={{ height: 150, background: `url(${item.image}) center/cover` }} />}
                    <div style={{ padding: 16 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                        <div style={{ width: 14, height: 14, borderRadius: 3, border: `2px solid ${item.isVeg ? '#00c853' : '#ff5252'}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <div style={{ width: 6, height: 6, borderRadius: '50%', background: item.isVeg ? '#00c853' : '#ff5252' }} />
                        </div>
                        <h4 style={{ fontSize: '1rem', fontWeight: 700 }}>{item.name}</h4>
                      </div>
                      {item.description && <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.82rem', lineHeight: 1.4, marginBottom: 8 }}>{item.description}</p>}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
                        <span style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--color-primary)' }}>${item.price.toFixed(2)}</span>
                        {qty > 0 ? (
                          <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'rgba(255,107,53,0.1)', padding: '6px 12px', borderRadius: 'var(--radius-md)' }}>
                            <button onClick={() => updateQuantity(item._id, qty - 1)} style={{ background: 'none', border: 'none', color: 'var(--color-primary)', cursor: 'pointer' }}><FiMinus size={16} /></button>
                            <span style={{ fontWeight: 700, color: 'var(--color-primary)' }}>{qty}</span>
                            <button onClick={() => addToCart(item, restaurant)} style={{ background: 'none', border: 'none', color: 'var(--color-primary)', cursor: 'pointer' }}><FiPlus size={16} /></button>
                          </div>
                        ) : (
                          <button onClick={() => addToCart(item, restaurant)} className="btn-primary" style={{ padding: '8px 18px', fontSize: '0.85rem' }}><FiPlus size={14} /> Add</button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default RestaurantDetail;
