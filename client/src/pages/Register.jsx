/**
 * REGISTER PAGE — src/pages/Register.jsx
 * JWT-based registration. No Firebase.
 */

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiMail, FiLock, FiUser, FiArrowRight, FiEye, FiEyeOff } from 'react-icons/fi';
import { MdRestaurant, MdPerson, MdAdminPanelSettings } from 'react-icons/md';
import toast from 'react-hot-toast';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('customer');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const roles = [
    { value: 'customer', label: 'Customer', icon: <MdPerson size={20} /> },
    { value: 'restaurant_owner', label: 'Restaurant Owner', icon: <MdRestaurant size={20} /> },
    { value: 'admin', label: 'Admin', icon: <MdAdminPanelSettings size={20} /> },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) { toast.error('Passwords do not match!'); return; }
    setIsLoading(true);
    try {
      const user = await register(name, email, password, role);
      switch (user.role) {
        case 'admin': navigate('/admin'); break;
        case 'restaurant_owner': navigate('/restaurant/dashboard'); break;
        default: navigate('/restaurants');
      }
    } catch (error) {
      // handled by AuthContext
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '-150px', left: '-100px', width: '500px', height: '500px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,107,53,0.1) 0%, transparent 70%)', filter: 'blur(60px)', pointerEvents: 'none' }} />

      <div className="fade-in" style={{ width: '100%', maxWidth: '500px', padding: '40px', background: 'var(--color-bg-card)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-card)' }}>
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>🚀</div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '8px' }}>Create Account</h1>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem' }}>Join Foodie Express today</p>
        </div>

        {/* Role Selection */}
        <div style={{ marginBottom: '24px' }}>
          <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: 'var(--color-text-secondary)', marginBottom: '10px' }}>I am a...</label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
            {roles.map((r) => (
              <button key={r.value} type="button" onClick={() => setRole(r.value)} style={{
                padding: '14px 8px', borderRadius: 'var(--radius-md)',
                border: `2px solid ${role === r.value ? 'var(--color-primary)' : 'var(--color-border)'}`,
                background: role === r.value ? 'rgba(255,107,53,0.08)' : 'transparent',
                cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px',
                color: role === r.value ? 'var(--color-primary)' : 'var(--color-text-secondary)', transition: 'all 0.3s',
              }}>
                {r.icon}
                <span style={{ fontSize: '0.75rem', fontWeight: '600', textAlign: 'center' }}>{r.label}</span>
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: 'var(--color-text-secondary)', marginBottom: '8px' }}>Full Name</label>
            <div style={{ position: 'relative' }}>
              <FiUser size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
              <input type="text" className="input-field" placeholder="John Doe" value={name} onChange={(e) => setName(e.target.value)} required style={{ paddingLeft: '44px' }} />
            </div>
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: 'var(--color-text-secondary)', marginBottom: '8px' }}>Email</label>
            <div style={{ position: 'relative' }}>
              <FiMail size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
              <input type="email" className="input-field" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ paddingLeft: '44px' }} />
            </div>
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: 'var(--color-text-secondary)', marginBottom: '8px' }}>Password</label>
            <div style={{ position: 'relative' }}>
              <FiLock size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
              <input type={showPassword ? 'text' : 'password'} className="input-field" placeholder="Min 6 characters" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} style={{ paddingLeft: '44px', paddingRight: '44px' }} />
              <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--color-text-muted)', cursor: 'pointer' }}>
                {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
              </button>
            </div>
          </div>

          <div style={{ marginBottom: '28px' }}>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: 'var(--color-text-secondary)', marginBottom: '8px' }}>Confirm Password</label>
            <div style={{ position: 'relative' }}>
              <FiLock size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
              <input type={showPassword ? 'text' : 'password'} className="input-field" placeholder="Re-enter password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required minLength={6} style={{ paddingLeft: '44px' }} />
            </div>
            {confirmPassword && password !== confirmPassword && (
              <p style={{ color: 'var(--color-error)', fontSize: '0.8rem', marginTop: '6px' }}>Passwords do not match</p>
            )}
          </div>

          <button type="submit" className="btn-primary" disabled={isLoading || (confirmPassword && password !== confirmPassword)} style={{ width: '100%', justifyContent: 'center', padding: '14px', fontSize: '1rem', opacity: isLoading ? 0.7 : 1 }}>
            {isLoading ? 'Creating Account...' : <>Create Account <FiArrowRight /></>}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '24px', fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: 'var(--color-primary)', textDecoration: 'none', fontWeight: '600' }}>Sign In</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
