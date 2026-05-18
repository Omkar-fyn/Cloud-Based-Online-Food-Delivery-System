/**
 * =====================================================
 * HOME PAGE — src/pages/Home.jsx
 * =====================================================
 * Landing page for Foodie Express.
 * Shows hero section, features, and a call-to-action.
 * =====================================================
 */

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FiTruck, 
  FiClock, 
  FiShield, 
  FiStar,
  FiArrowRight,
  FiMapPin,
  FiSmartphone
} from 'react-icons/fi';
import { 
  MdRestaurantMenu, 
  MdDeliveryDining,
  MdFastfood
} from 'react-icons/md';

function Home() {
  const [isVisible, setIsVisible] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div style={{ minHeight: '100vh' }}>

      {/* =====================================================
          HERO SECTION
          ===================================================== */}
      <section style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '120px 40px 80px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Background gradient orbs */}
        <div style={{
          position: 'absolute',
          top: '-200px',
          right: '-150px',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 107, 53, 0.12) 0%, transparent 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute',
          bottom: '-100px',
          left: '-200px',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 201, 71, 0.08) 0%, transparent 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none',
        }} />

        <div style={{
          maxWidth: '1200px',
          width: '100%',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '60px',
          alignItems: 'center',
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s ease-out',
        }}>
          {/* Left - Content */}
          <div>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 16px',
              background: 'rgba(255, 107, 53, 0.1)',
              border: '1px solid rgba(255, 107, 53, 0.2)',
              borderRadius: '999px',
              fontSize: '0.85rem',
              color: '#ff8c5a',
              fontWeight: '600',
              marginBottom: '24px',
            }}>
              <FiStar size={14} />
              #1 Food Delivery Platform
            </div>

            <h1 style={{
              fontSize: '3.8rem',
              fontWeight: '900',
              lineHeight: '1.1',
              marginBottom: '20px',
              letterSpacing: '-1.5px',
            }}>
              Delicious Food,
              <br />
              <span style={{
                background: 'linear-gradient(135deg, #ff6b35, #ffc947)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>
                Delivered Fast
              </span>
            </h1>

            <p style={{
              fontSize: '1.15rem',
              color: '#a0a0b8',
              marginBottom: '36px',
              maxWidth: '500px',
              lineHeight: '1.7',
            }}>
              Order from your favorite local restaurants. Fresh meals prepared 
              with love, delivered straight to your doorstep in minutes.
            </p>

            <div style={{ display: 'flex', gap: '16px', marginBottom: '48px' }}>
              <button className="btn-primary" onClick={() => navigate('/restaurants')} style={{
                padding: '14px 32px',
                fontSize: '1rem',
              }}>
                Order Now <FiArrowRight />
              </button>
              <button className="btn-secondary" onClick={() => navigate('/restaurants')} style={{
                padding: '12px 28px',
                fontSize: '1rem',
              }}>
                View Restaurants
              </button>
            </div>

            {/* Stats */}
            <div style={{
              display: 'flex',
              gap: '40px',
            }}>
              {[
                { value: '500+', label: 'Restaurants' },
                { value: '10K+', label: 'Happy Customers' },
                { value: '30min', label: 'Avg Delivery' },
              ].map((stat, index) => (
                <div key={index}>
                  <div style={{
                    fontSize: '1.8rem',
                    fontWeight: '800',
                    background: 'linear-gradient(135deg, #ff6b35, #ffc947)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}>
                    {stat.value}
                  </div>
                  <div style={{
                    fontSize: '0.85rem',
                    color: '#6b6b80',
                    fontWeight: '500',
                  }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Hero Visual */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'relative',
          }}>
            {/* Large food emoji circle */}
            <div style={{
              width: '420px',
              height: '420px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, rgba(255, 107, 53, 0.15), rgba(255, 201, 71, 0.1))',
              border: '2px solid rgba(255, 107, 53, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '8rem',
              animation: 'float 6s ease-in-out infinite',
            }}>
              🍕
            </div>

            {/* Floating food cards */}
            {[
              { emoji: '🍔', top: '20px', right: '10px', delay: '0s' },
              { emoji: '🌮', bottom: '40px', right: '0px', delay: '1s' },
              { emoji: '🍜', top: '60px', left: '0px', delay: '2s' },
              { emoji: '🍰', bottom: '20px', left: '20px', delay: '0.5s' },
            ].map((item, index) => (
              <div key={index} style={{
                position: 'absolute',
                top: item.top,
                bottom: item.bottom,
                left: item.left,
                right: item.right,
                width: '70px',
                height: '70px',
                borderRadius: '16px',
                background: 'rgba(26, 26, 46, 0.8)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2rem',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
                animation: `float 4s ease-in-out ${item.delay} infinite`,
              }}>
                {item.emoji}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          FEATURES SECTION
          ===================================================== */}
      <section id="features" style={{
        padding: '100px 40px',
        maxWidth: '1200px',
        margin: '0 auto',
      }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{
            fontSize: '2.5rem',
            fontWeight: '800',
            marginBottom: '16px',
            letterSpacing: '-1px',
          }}>
            Why Choose{' '}
            <span className="gradient-text">Foodie Express?</span>
          </h2>
          <p style={{
            color: '#a0a0b8',
            fontSize: '1.1rem',
            maxWidth: '600px',
            margin: '0 auto',
          }}>
            We make food delivery simple, fast, and delightful for everyone.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '24px',
        }}>
          {[
            {
              icon: <FiClock size={28} />,
              title: 'Lightning Fast',
              description: 'Average delivery time under 30 minutes. Fresh food, right on time.',
              color: '#ff6b35',
            },
            {
              icon: <MdRestaurantMenu size={28} />,
              title: '500+ Restaurants',
              description: 'Browse through hundreds of cuisines from the best local spots.',
              color: '#ffc947',
            },
            {
              icon: <FiShield size={28} />,
              title: 'Secure Payments',
              description: 'Your transactions are protected with industry-standard encryption.',
              color: '#00c853',
            },
            {
              icon: <FiMapPin size={28} />,
              title: 'Live Tracking',
              description: 'Track your order in real-time from the kitchen to your door.',
              color: '#448aff',
            },
            {
              icon: <FiSmartphone size={28} />,
              title: 'Easy to Use',
              description: 'Intuitive interface designed for a seamless ordering experience.',
              color: '#e040fb',
            },
            {
              icon: <FiStar size={28} />,
              title: 'Ratings & Reviews',
              description: 'Read genuine reviews and rate your favorite restaurants.',
              color: '#ff5252',
            },
          ].map((feature, index) => (
            <div key={index} className="card-hover" style={{
              padding: '32px',
              background: 'var(--color-bg-card)',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--color-border)',
              cursor: 'default',
            }}>
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '14px',
                background: `${feature.color}15`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: feature.color,
                marginBottom: '20px',
              }}>
                {feature.icon}
              </div>
              <h3 style={{
                fontSize: '1.15rem',
                fontWeight: '700',
                marginBottom: '10px',
              }}>
                {feature.title}
              </h3>
              <p style={{
                color: '#a0a0b8',
                fontSize: '0.9rem',
                lineHeight: '1.6',
              }}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================
          HOW IT WORKS SECTION
          ===================================================== */}
      <section id="how-it-works" style={{
        padding: '100px 40px',
        background: 'var(--color-bg-secondary)',
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{
              fontSize: '2.5rem',
              fontWeight: '800',
              marginBottom: '16px',
              letterSpacing: '-1px',
            }}>
              How It <span className="gradient-text">Works</span>
            </h2>
            <p style={{
              color: '#a0a0b8',
              fontSize: '1.1rem',
              maxWidth: '600px',
              margin: '0 auto',
            }}>
              Three simple steps to get your favorite meal delivered.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '40px',
          }}>
            {[
              {
                step: '01',
                icon: <MdRestaurantMenu size={40} />,
                title: 'Browse & Choose',
                description: 'Explore restaurants near you and pick your favorite dishes from their menu.',
              },
              {
                step: '02',
                icon: <MdFastfood size={40} />,
                title: 'Place Your Order',
                description: 'Add items to your cart, choose your payment method, and confirm your order.',
              },
              {
                step: '03',
                icon: <MdDeliveryDining size={40} />,
                title: 'Track & Enjoy',
                description: 'Watch your order being prepared and delivered in real-time. Enjoy your meal!',
              },
            ].map((item, index) => (
              <div key={index} style={{
                textAlign: 'center',
                padding: '40px 24px',
                position: 'relative',
              }}>
                {/* Step number */}
                <div style={{
                  position: 'absolute',
                  top: '10px',
                  right: '30px',
                  fontSize: '4rem',
                  fontWeight: '900',
                  color: 'rgba(255, 107, 53, 0.08)',
                  lineHeight: '1',
                }}>
                  {item.step}
                </div>

                {/* Icon circle */}
                <div style={{
                  width: '90px',
                  height: '90px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, rgba(255, 107, 53, 0.15), rgba(255, 201, 71, 0.1))',
                  border: '2px solid rgba(255, 107, 53, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ff6b35',
                  margin: '0 auto 24px',
                }}>
                  {item.icon}
                </div>

                <h3 style={{
                  fontSize: '1.3rem',
                  fontWeight: '700',
                  marginBottom: '12px',
                }}>
                  {item.title}
                </h3>
                <p style={{
                  color: '#a0a0b8',
                  fontSize: '0.95rem',
                  lineHeight: '1.6',
                }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          CTA SECTION
          ===================================================== */}
      <section style={{
        padding: '100px 40px',
        maxWidth: '800px',
        margin: '0 auto',
        textAlign: 'center',
      }}>
        <h2 style={{
          fontSize: '2.8rem',
          fontWeight: '800',
          marginBottom: '20px',
          letterSpacing: '-1px',
        }}>
          Ready to <span className="gradient-text">Order?</span>
        </h2>
        <p style={{
          color: '#a0a0b8',
          fontSize: '1.15rem',
          marginBottom: '40px',
          maxWidth: '500px',
          margin: '0 auto 40px',
          lineHeight: '1.7',
        }}>
          Join thousands of happy customers who trust Foodie Express 
          for their daily meals.
        </p>
        <button className="btn-primary pulse-glow" onClick={() => navigate('/register')} style={{
          padding: '16px 40px',
          fontSize: '1.1rem',
        }}>
          Get Started — It's Free <FiArrowRight />
        </button>
      </section>

      {/* =====================================================
          FOOTER
          ===================================================== */}
      <footer style={{
        padding: '40px',
        borderTop: '1px solid var(--color-border)',
        textAlign: 'center',
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '10px',
          marginBottom: '16px',
        }}>
          <span style={{ fontSize: '1.5rem' }}>🍔</span>
          <span style={{
            fontSize: '1.2rem',
            fontWeight: '700',
            background: 'linear-gradient(135deg, #ff6b35, #ffc947)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            Foodie Express
          </span>
        </div>
        <p style={{
          color: '#6b6b80',
          fontSize: '0.85rem',
        }}>
          © {new Date().getFullYear()} Foodie Express. All rights reserved. 
          Built as a Cloud Computing Project.
        </p>
      </footer>

      {/* =====================================================
          KEYFRAME ANIMATIONS (inline style tag)
          ===================================================== */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }

        @media (max-width: 768px) {
          section > div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
          section > div[style*="grid-template-columns: repeat(3"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}

export default Home;
