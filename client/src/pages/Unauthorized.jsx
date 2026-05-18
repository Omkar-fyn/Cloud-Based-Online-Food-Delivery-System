/**
 * =====================================================
 * UNAUTHORIZED PAGE — src/pages/Unauthorized.jsx
 * =====================================================
 * Shown when a user tries to access a route
 * they don't have permission for.
 * =====================================================
 */

import { Link } from 'react-router-dom';
import { FiAlertTriangle, FiArrowLeft } from 'react-icons/fi';

function Unauthorized() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px',
      textAlign: 'center',
    }}>
      <div className="fade-in">
        <div style={{
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          background: 'rgba(255, 82, 82, 0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 24px',
        }}>
          <FiAlertTriangle size={36} color="#ff5252" />
        </div>
        <h1 style={{
          fontSize: '2rem',
          fontWeight: '800',
          marginBottom: '12px',
        }}>
          Access Denied
        </h1>
        <p style={{
          color: 'var(--color-text-secondary)',
          fontSize: '1rem',
          marginBottom: '32px',
          maxWidth: '400px',
        }}>
          You don't have permission to access this page.
          Please contact an admin if you believe this is an error.
        </p>
        <Link to="/" className="btn-primary" style={{ textDecoration: 'none' }}>
          <FiArrowLeft /> Go Home
        </Link>
      </div>
    </div>
  );
}

export default Unauthorized;
