/**
 * =====================================================
 * RESTAURANT MODEL — models/Restaurant.js
 * =====================================================
 * Schema for restaurants. Each restaurant belongs to
 * one restaurant_owner user.
 * =====================================================
 */

const mongoose = require('mongoose');

const restaurantSchema = new mongoose.Schema(
  {
    // Restaurant name
    name: {
      type: String,
      required: [true, 'Restaurant name is required'],
      trim: true,
    },

    // Description
    description: {
      type: String,
      default: '',
      maxlength: 500,
    },

    // Cuisine type (e.g., Indian, Chinese, Italian)
    cuisine: {
      type: [String],
      default: [],
    },

    // Address
    address: {
      street: { type: String, default: '' },
      city: { type: String, default: '' },
      state: { type: String, default: '' },
      zipCode: { type: String, default: '' },
    },

    // Phone number
    phone: {
      type: String,
      default: '',
    },

    // Restaurant image URL (from Cloudinary)
    image: {
      type: String,
      default: '',
    },

    // Owner — reference to User model
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    // Is the restaurant currently accepting orders?
    isActive: {
      type: Boolean,
      default: true,
    },

    // Operating hours
    openingTime: {
      type: String,
      default: '09:00',
    },
    closingTime: {
      type: String,
      default: '22:00',
    },

    // Delivery fee
    deliveryFee: {
      type: Number,
      default: 2.99,
    },

    // Estimated delivery time in minutes
    estimatedDeliveryTime: {
      type: Number,
      default: 30,
    },

    // Average rating (calculated from reviews)
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },

    // Total number of reviews
    totalReviews: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Restaurant', restaurantSchema);
