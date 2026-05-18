/**
 * =====================================================
 * APP COMPONENT — src/App.jsx
 * =====================================================
 * Root component with all routes for all phases.
 * =====================================================
 */

import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

// Public Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Unauthorized from './pages/Unauthorized';

// Customer Pages
import RestaurantList from './pages/RestaurantList';
import RestaurantDetail from './pages/RestaurantDetail';
import Cart from './pages/Cart';
import OrderTracking from './pages/OrderTracking';
import OrderHistory from './pages/OrderHistory';

// Dashboard Pages
import CustomerDashboard from './pages/dashboards/CustomerDashboard';
import RestaurantDashboard from './pages/dashboards/RestaurantDashboard';
import AdminDashboard from './pages/dashboards/AdminDashboard';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        {/* Toast notifications */}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#1a1a2e',
              color: '#f0f0f0',
              border: '1px solid #2a2a40',
              borderRadius: '12px',
              fontSize: '0.9rem',
            },
            success: { iconTheme: { primary: '#00c853', secondary: '#1a1a2e' } },
            error: { iconTheme: { primary: '#ff5252', secondary: '#1a1a2e' } },
          }}
        />

        {/* Global Navbar */}
        <Navbar />

        {/* Page content with top padding for fixed navbar */}
        <div style={{ paddingTop: '70px' }}>
          <Routes>
            {/* ===== PUBLIC ROUTES ===== */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/unauthorized" element={<Unauthorized />} />

            {/* ===== BROWSING (public) ===== */}
            <Route path="/restaurants" element={<RestaurantList />} />
            <Route path="/restaurant/:id" element={<RestaurantDetail />} />
            <Route path="/cart" element={<Cart />} />

            {/* ===== CUSTOMER ROUTES ===== */}
            <Route element={<ProtectedRoute roles={['customer']} />}>
              <Route path="/dashboard" element={<CustomerDashboard />} />
              <Route path="/orders" element={<OrderHistory />} />
              <Route path="/order/:id" element={<OrderTracking />} />
            </Route>

            {/* ===== RESTAURANT OWNER ROUTES ===== */}
            <Route element={<ProtectedRoute roles={['restaurant_owner']} />}>
              <Route path="/restaurant/dashboard" element={<RestaurantDashboard />} />
            </Route>

            {/* ===== ADMIN ROUTES ===== */}
            <Route element={<ProtectedRoute roles={['admin']} />}>
              <Route path="/admin" element={<AdminDashboard />} />
            </Route>
          </Routes>
        </div>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
