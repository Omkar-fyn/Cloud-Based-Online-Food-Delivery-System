/**
 * =====================================================
 * NAVBAR — src/components/Navbar.jsx
 * =====================================================
 * Global navigation bar with auth-aware buttons.
 * Shows different options based on login state and role.
 * =====================================================
 */

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import {
  FiMenu,
  FiX,
  FiLogOut,
  FiUser,
  FiShoppingBag,
  FiShoppingCart,
  FiGrid,
  FiClock,
} from 'react-icons/fi';

function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  // Determine dashboard link based on role
  const getDashboardLink = () => {
    if (!user) return '/';
    switch (user.role) {
      case 'admin':
        return '/admin';
      case 'restaurant_owner':
        return '/restaurant/dashboard';
      default:
        return '/restaurants';
    }
  };

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      padding: '14px 40px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      background: 'rgba(15, 15, 26, 0.88)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
    }}>
      {/* Logo */}
      <Link to="/" style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        textDecoration: 'none',
      }}>
        <div style={{
          width: '40px',
          height: '40px',
          borderRadius: '12px',
          background: 'linear-gradient(135deg, #ff6b35, #ffc947)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.2rem',
        }}>
          🍔
        </div>
        <span style={{
          fontSize: '1.3rem',
          fontWeight: '800',
          background: 'linear-gradient(135deg, #ff6b35, #ffc947)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          letterSpacing: '-0.5px',
        }}>
          Foodie Express
        </span>
      </Link>

      {/* Desktop Nav */}
      <div style={{
        display: 'flex',
        gap: '24px',
        alignItems: 'center',
      }}>
        {isAuthenticated ? (
          <>
            {/* Browse Restaurants (customers) */}
            {user?.role === 'customer' && (
              <Link to="/restaurants" style={{
                color: '#a0a0b8',
                textDecoration: 'none',
                fontSize: '0.9rem',
                fontWeight: '500',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                transition: 'color 0.3s',
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#ff6b35'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#a0a0b8'}
              >
                <FiShoppingBag size={16} />
                Restaurants
              </Link>
            )}

            {/* Cart */}
            <Link to="/cart" style={{
              position: 'relative',
              color: '#a0a0b8',
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              transition: 'color 0.3s',
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = '#ff6b35'}
            onMouseLeave={(e) => e.currentTarget.style.color = '#a0a0b8'}
            >
              <FiShoppingCart size={20} />
              {itemCount > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '-8px',
                  right: '-10px',
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  background: '#ff6b35',
                  color: 'white',
                  fontSize: '0.65rem',
                  fontWeight: '700',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  {itemCount}
                </span>
              )}
            </Link>

            {/* Orders (customer) */}
            {user?.role === 'customer' && (
              <Link to="/orders" style={{
                color: '#a0a0b8',
                textDecoration: 'none',
                fontSize: '0.9rem',
                fontWeight: '500',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                transition: 'color 0.3s',
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#ff6b35'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#a0a0b8'}
              >
                <FiClock size={16} />
                Orders
              </Link>
            )}

            {/* Dashboard */}
            <Link to={getDashboardLink()} style={{
              color: '#a0a0b8',
              textDecoration: 'none',
              fontSize: '0.9rem',
              fontWeight: '500',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'color 0.3s',
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = '#ff6b35'}
            onMouseLeave={(e) => e.currentTarget.style.color = '#a0a0b8'}
            >
              <FiGrid size={16} />
              Dashboard
            </Link>

            {/* User info + Logout */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 14px',
                background: 'rgba(255, 107, 53, 0.1)',
                border: '1px solid rgba(255, 107, 53, 0.2)',
                borderRadius: '999px',
              }}>
                <FiUser size={14} color="#ff6b35" />
                <span style={{
                  fontSize: '0.85rem',
                  color: '#ff8c5a',
                  fontWeight: '600',
                }}>
                  {user?.name?.split(' ')[0]}
                </span>
                <span style={{
                  fontSize: '0.7rem',
                  padding: '2px 8px',
                  background: 'rgba(255, 201, 71, 0.15)',
                  color: '#ffc947',
                  borderRadius: '999px',
                  fontWeight: '600',
                  textTransform: 'capitalize',
                }}>
                  {user?.role?.replace('_', ' ')}
                </span>
              </div>

              <button
                onClick={handleLogout}
                style={{
                  background: 'transparent',
                  border: '1px solid rgba(255, 82, 82, 0.3)',
                  color: '#ff5252',
                  padding: '8px 16px',
                  borderRadius: '10px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '0.85rem',
                  fontWeight: '500',
                  transition: 'all 0.3s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 82, 82, 0.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                }}
              >
                <FiLogOut size={14} />
                Logout
              </button>
            </div>
          </>
        ) : (
          <>
            <Link to="/login" style={{
              color: '#a0a0b8',
              textDecoration: 'none',
              fontSize: '0.9rem',
              fontWeight: '500',
              transition: 'color 0.3s',
            }}
            onMouseEnter={(e) => e.target.style.color = '#ff6b35'}
            onMouseLeave={(e) => e.target.style.color = '#a0a0b8'}
            >
              Login
            </Link>
            <Link to="/register" className="btn-primary" style={{
              padding: '10px 24px',
              fontSize: '0.9rem',
              textDecoration: 'none',
            }}>
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
