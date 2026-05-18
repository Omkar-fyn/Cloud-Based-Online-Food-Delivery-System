/**
 * =====================================================
 * ADMIN ROUTES — routes/adminRoutes.js
 * =====================================================
 * Admin-only endpoints for managing the platform.
 * =====================================================
 */

const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Restaurant = require('../models/Restaurant');
const Order = require('../models/Order');
const { verifyToken, authorizeRoles } = require('../middleware/auth');

// All admin routes require admin role
router.use(verifyToken, authorizeRoles('admin'));

/**
 * GET /api/admin/stats — Platform overview stats
 */
router.get('/stats', async (req, res, next) => {
  try {
    const [totalUsers, totalRestaurants, totalOrders, activeRestaurants] = await Promise.all([
      User.countDocuments(),
      Restaurant.countDocuments(),
      Order.countDocuments(),
      Restaurant.countDocuments({ isActive: true }),
    ]);

    const revenue = await Order.aggregate([
      { $match: { status: 'delivered' } },
      { $group: { _id: null, total: { $sum: '$total' } } },
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalUsers,
        totalRestaurants,
        activeRestaurants,
        totalOrders,
        totalRevenue: revenue[0]?.total || 0,
      },
    });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/admin/users — Get all users
 */
router.get('/users', async (req, res, next) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: users.length, data: users });
  } catch (error) {
    next(error);
  }
});

/**
 * PUT /api/admin/users/:id/toggle — Toggle user active/inactive
 */
router.put('/users/:id/toggle', async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found.' });

    user.isActive = !user.isActive;
    await user.save();

    res.status(200).json({
      success: true,
      message: `User ${user.isActive ? 'activated' : 'deactivated'}.`,
      data: user,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/admin/restaurants — Get all restaurants
 */
router.get('/restaurants', async (req, res, next) => {
  try {
    const restaurants = await Restaurant.find()
      .populate('owner', 'name email')
      .sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: restaurants.length, data: restaurants });
  } catch (error) {
    next(error);
  }
});

/**
 * PUT /api/admin/restaurants/:id/toggle — Toggle restaurant active/inactive
 */
router.put('/restaurants/:id/toggle', async (req, res, next) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id);
    if (!restaurant) return res.status(404).json({ success: false, message: 'Restaurant not found.' });

    restaurant.isActive = !restaurant.isActive;
    await restaurant.save();

    res.status(200).json({
      success: true,
      message: `Restaurant ${restaurant.isActive ? 'activated' : 'deactivated'}.`,
      data: restaurant,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/admin/orders — Get all orders
 */
router.get('/orders', async (req, res, next) => {
  try {
    const orders = await Order.find()
      .populate('customer', 'name email')
      .populate('restaurant', 'name')
      .sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: orders.length, data: orders });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
