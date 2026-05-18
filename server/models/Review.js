/**
 * =====================================================
 * REVIEW MODEL — models/Review.js
 * =====================================================
 * Ratings and reviews for restaurants (Phase 8).
 * =====================================================
 */

const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
  {
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    restaurant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Restaurant',
      required: true,
    },
    order: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Order',
    },
    rating: {
      type: Number,
      required: [true, 'Rating is required'],
      min: 1,
      max: 5,
    },
    comment: {
      type: String,
      default: '',
      maxlength: 500,
    },
  },
  { timestamps: true }
);

// Prevent duplicate reviews per order
reviewSchema.index({ customer: 1, order: 1 }, { unique: true });

// Static method to calculate average rating for a restaurant
reviewSchema.statics.calcAverageRating = async function (restaurantId) {
  const result = await this.aggregate([
    { $match: { restaurant: restaurantId } },
    {
      $group: {
        _id: '$restaurant',
        avgRating: { $avg: '$rating' },
        count: { $sum: 1 },
      },
    },
  ]);

  const Restaurant = require('./Restaurant');
  if (result.length > 0) {
    await Restaurant.findByIdAndUpdate(restaurantId, {
      rating: Math.round(result[0].avgRating * 10) / 10,
      totalReviews: result[0].count,
    });
  }
};

// Recalculate after save
reviewSchema.post('save', function () {
  this.constructor.calcAverageRating(this.restaurant);
});

module.exports = mongoose.model('Review', reviewSchema);
