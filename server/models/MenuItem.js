/**
 * =====================================================
 * MENU ITEM MODEL — models/MenuItem.js
 * =====================================================
 * Schema for individual menu items within a restaurant.
 * =====================================================
 */

const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema(
  {
    // Item name
    name: {
      type: String,
      required: [true, 'Menu item name is required'],
      trim: true,
    },

    // Description
    description: {
      type: String,
      default: '',
      maxlength: 300,
    },

    // Price in dollars
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: 0,
    },

    // Category (e.g., Starters, Main Course, Desserts, Drinks)
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true,
    },

    // Image URL (from Cloudinary)
    image: {
      type: String,
      default: '',
    },

    // Which restaurant this item belongs to
    restaurant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Restaurant',
      required: true,
    },

    // Is the item currently available?
    isAvailable: {
      type: Boolean,
      default: true,
    },

    // Is it vegetarian?
    isVeg: {
      type: Boolean,
      default: false,
    },

    // Spice level (1-5)
    spiceLevel: {
      type: Number,
      default: 1,
      min: 1,
      max: 5,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('MenuItem', menuItemSchema);
