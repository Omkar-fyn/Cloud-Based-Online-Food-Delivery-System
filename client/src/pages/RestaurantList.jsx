/**
 * =====================================================
 * RESTAURANT LIST PAGE — src/pages/RestaurantList.jsx
 * =====================================================
 * Browse all active restaurants with search and filter.
 * =====================================================
 */

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../config/api';
import {
  FiSearch,
  FiClock,
  FiStar,
  FiMapPin,
  FiTruck,
} from 'react-icons/fi';

function RestaurantList() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('');

  useEffect(() => {
    fetchRestaurants();
  }, [search, sortBy]);

  const fetchRestaurants = async () => {
    try {
      const params = {};
      if (search) params.search = search;
      if (sortBy) params.sort = sortBy;

      const res = await api.get('/restaurants', { params });
      setRestaurants(res.data.data);
    } catch (error) {
      console.error('Failed to fetch restaurants:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto' }}>
      <div className="fade-in">
        {/* Header */}
        <div style={{ marginBottom: '40px' }}>
          <h1 style={{
            fontSize: '2.2rem',
            fontWeight: '800',
            marginBottom: '8px',
            letterSpacing: '-0.5px',
          }}>
            Discover Restaurants 🍽️
          </h1>
          <p style={{
            color: 'var(--color-text-secondary)',
            fontSize: '1.05rem',
          }}>
            Find your next favorite meal from {restaurants.length} restaurants
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div style={{
          display: 'flex',
          gap: '16px',
          marginBottom: '32px',
          flexWrap: 'wrap',
        }}>
          {/* Search */}
          <div style={{ position: 'relative', flex: 1, minWidth: '280px' }}>
            <FiSearch size={18} style={{
              position: 'absolute',
              left: '14px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--color-text-muted)',
            }} />
            <input
              type="text"
              className="input-field"
              placeholder="Search restaurants..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ paddingLeft: '44px' }}
            />
          </div>

          {/* Sort */}
          <select
            className="input-field"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{
              width: '200px',
              cursor: 'pointer',
              appearance: 'none',
            }}
          >
            <option value="">Sort by: Default</option>
            <option value="rating">Top Rated</option>
            <option value="delivery">Fastest Delivery</option>
            <option value="name">Name (A-Z)</option>
          </select>
        </div>

        {/* Restaurant Grid */}
        {loading ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
            gap: '24px',
          }}>
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} style={{
                height: '300px',
                background: 'var(--color-bg-card)',
                borderRadius: 'var(--radius-lg)',
                animation: 'pulse 1.5s ease-in-out infinite',
              }} />
            ))}
            <style>{`
              @keyframes pulse {
                0%, 100% { opacity: 0.5; }
                50% { opacity: 0.8; }
              }
            `}</style>
          </div>
        ) : restaurants.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '80px 20px',
            background: 'var(--color-bg-card)',
            borderRadius: 'var(--radius-lg)',
            border: '1px dashed var(--color-border)',
          }}>
            <div style={{ fontSize: '4rem', marginBottom: '16px' }}>🔍</div>
            <h3 style={{ fontSize: '1.3rem', fontWeight: '700', marginBottom: '8px' }}>
              No restaurants found
            </h3>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              {search ? 'Try a different search term' : 'No restaurants available yet'}
            </p>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
            gap: '24px',
          }}>
            {restaurants.map((restaurant) => (
              <Link
                key={restaurant._id}
                to={`/restaurant/${restaurant._id}`}
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <div className="card-hover" style={{
                  background: 'var(--color-bg-card)',
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid var(--color-border)',
                  overflow: 'hidden',
                  cursor: 'pointer',
                }}>
                  {/* Image */}
                  <div style={{
                    height: '180px',
                    background: restaurant.image
                      ? `url(${restaurant.image}) center/cover`
                      : 'linear-gradient(135deg, rgba(255,107,53,0.2), rgba(255,201,71,0.15))',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                  }}>
                    {!restaurant.image && (
                      <span style={{ fontSize: '4rem' }}>🍕</span>
                    )}
                    {/* Delivery time badge */}
                    <div style={{
                      position: 'absolute',
                      bottom: '12px',
                      right: '12px',
                      padding: '6px 12px',
                      background: 'rgba(15, 15, 26, 0.85)',
                      backdropFilter: 'blur(8px)',
                      borderRadius: '999px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      fontSize: '0.8rem',
                      fontWeight: '600',
                      color: 'var(--color-text-primary)',
                    }}>
                      <FiClock size={12} />
                      {restaurant.estimatedDeliveryTime} min
                    </div>
                  </div>

                  {/* Info */}
                  <div style={{ padding: '20px' }}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      marginBottom: '8px',
                    }}>
                      <h3 style={{
                        fontSize: '1.15rem',
                        fontWeight: '700',
                        flex: 1,
                      }}>
                        {restaurant.name}
                      </h3>
                      {restaurant.rating > 0 && (
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                          padding: '4px 10px',
                          background: 'rgba(0, 200, 83, 0.12)',
                          borderRadius: '999px',
                          fontSize: '0.8rem',
                          fontWeight: '700',
                          color: '#00c853',
                        }}>
                          <FiStar size={12} />
                          {restaurant.rating.toFixed(1)}
                        </div>
                      )}
                    </div>

                    {/* Cuisine tags */}
                    <div style={{
                      display: 'flex',
                      gap: '6px',
                      flexWrap: 'wrap',
                      marginBottom: '12px',
                    }}>
                      {restaurant.cuisine?.slice(0, 3).map((c, i) => (
                        <span key={i} style={{
                          fontSize: '0.75rem',
                          padding: '3px 10px',
                          background: 'rgba(255, 107, 53, 0.1)',
                          color: '#ff8c5a',
                          borderRadius: '999px',
                          fontWeight: '500',
                        }}>
                          {c}
                        </span>
                      ))}
                    </div>

                    {/* Bottom row */}
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      color: 'var(--color-text-secondary)',
                      fontSize: '0.82rem',
                    }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <FiMapPin size={12} />
                        {restaurant.address?.city || 'Location'}
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <FiTruck size={12} />
                        ${restaurant.deliveryFee?.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default RestaurantList;
