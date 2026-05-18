/**
 * =====================================================
 * REVIEW ROUTES — routes/reviewRoutes.js
 * =====================================================
 */

const express = require('express');
const router = express.Router();
const Review = require('../models/Review');
const { verifyToken, authorizeRoles } = require('../middleware/auth');

/**
 * POST /api/reviews — Create a review (customer only)
 */
router.post('/', verifyToken, authorizeRoles('customer'), async (req, res, next) => {
  try {
    const { restaurant, order, rating, comment } = req.body;

    const review = await Review.create({
      customer: req.user._id,
      restaurant,
      order,
      rating,
      comment,
    });

    const populated = await Review.findById(review._id)
      .populate('customer', 'name');

    res.status(201).json({
      success: true,
      message: 'Review submitted!',
      data: populated,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'You have already reviewed this order.',
      });
    }
    next(error);
  }
});

/**
 * GET /api/reviews/:restaurantId — Get reviews for a restaurant
 */
router.get('/:restaurantId', async (req, res, next) => {
  try {
    const reviews = await Review.find({ restaurant: req.params.restaurantId })
      .populate('customer', 'name avatar')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: reviews.length,
      data: reviews,
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
