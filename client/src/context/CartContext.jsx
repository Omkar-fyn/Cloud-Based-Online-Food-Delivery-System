/**
 * =====================================================
 * CART CONTEXT — src/context/CartContext.jsx
 * =====================================================
 * Manages shopping cart state.
 * Stores cart items in React state (localStorage backup).
 * =====================================================
 */

import { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const CartContext = createContext(null);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  // Load cart from localStorage on initial render
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('foodie-cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Track which restaurant the cart belongs to
  const [cartRestaurant, setCartRestaurant] = useState(() => {
    try {
      const saved = localStorage.getItem('foodie-cart-restaurant');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Save to localStorage whenever cart changes
  useEffect(() => {
    localStorage.setItem('foodie-cart', JSON.stringify(cartItems));
    localStorage.setItem('foodie-cart-restaurant', JSON.stringify(cartRestaurant));
  }, [cartItems, cartRestaurant]);

  /**
   * Add item to cart
   * If item is from a different restaurant, clear the cart first
   */
  const addToCart = (item, restaurant) => {
    // Check if cart has items from a different restaurant
    if (cartRestaurant && cartRestaurant._id !== restaurant._id) {
      if (!window.confirm(
        'Your cart has items from a different restaurant. Clear cart and add this item?'
      )) {
        return;
      }
      // Clear cart and set new restaurant
      setCartItems([]);
      setCartRestaurant(restaurant);
    }

    if (!cartRestaurant) {
      setCartRestaurant(restaurant);
    }

    setCartItems((prev) => {
      const existing = prev.find((i) => i._id === item._id);
      if (existing) {
        // Increment quantity
        toast.success(`Added another ${item.name}`);
        return prev.map((i) =>
          i._id === item._id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      // Add new item
      toast.success(`${item.name} added to cart!`);
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  /**
   * Remove item from cart
   */
  const removeFromCart = (itemId) => {
    setCartItems((prev) => {
      const updated = prev.filter((i) => i._id !== itemId);
      if (updated.length === 0) {
        setCartRestaurant(null);
      }
      return updated;
    });
    toast.success('Item removed from cart');
  };

  /**
   * Update quantity
   */
  const updateQuantity = (itemId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCartItems((prev) =>
      prev.map((i) => (i._id === itemId ? { ...i, quantity } : i))
    );
  };

  /**
   * Clear entire cart
   */
  const clearCart = () => {
    setCartItems([]);
    setCartRestaurant(null);
  };

  /**
   * Calculate totals
   */
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const deliveryFee = cartRestaurant?.deliveryFee || 0;
  const total = subtotal + (cartItems.length > 0 ? deliveryFee : 0);
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const value = {
    cartItems,
    cartRestaurant,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    subtotal,
    deliveryFee,
    total,
    itemCount,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

export default CartContext;
