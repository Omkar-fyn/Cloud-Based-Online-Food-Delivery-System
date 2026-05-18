/**
 * =====================================================
 * ORDER ROUTES — routes/orderRoutes.js
 * =====================================================
 * Handles order creation, retrieval, status updates.
 * =====================================================
 */

const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Restaurant = require('../models/Restaurant');
const { verifyToken, authorizeRoles } = require('../middleware/auth');

/**
 * POST /api/orders — Create new order (customer)
 */
router.post('/', verifyToken, authorizeRoles('customer'), async (req, res, next) => {
  try {
    const { restaurant, items, subtotal, deliveryFee, total, deliveryAddress } = req.body;

    const order = await Order.create({
      customer: req.user._id,
      restaurant,
      items,
      subtotal,
      deliveryFee,
      total,
      deliveryAddress,
      paymentStatus: 'paid', // Simplified for prototype
    });

    const populated = await Order.findById(order._id)
      .populate('restaurant', 'name')
      .populate('customer', 'name email');

    // Emit socket event for real-time (Phase 6)
    if (req.app.get('io')) {
      req.app.get('io').emit('new-order', populated);
    }

    res.status(201).json({
      success: true,
      message: 'Order placed successfully!',
      data: populated,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/orders/my-orders — Get customer's orders
 */
router.get('/my-orders', verifyToken, async (req, res, next) => {
  try {
    const orders = await Order.find({ customer: req.user._id })
      .populate('restaurant', 'name image')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, count: orders.length, data: orders });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/orders/restaurant-orders — Get orders for owner's restaurant
 */
router.get(
  '/restaurant-orders',
  verifyToken,
  authorizeRoles('restaurant_owner'),
  async (req, res, next) => {
    try {
      const restaurant = await Restaurant.findOne({ owner: req.user._id });
      if (!restaurant) {
        return res.status(404).json({ success: false, message: 'No restaurant found.' });
      }

      const { status } = req.query;
      const filter = { restaurant: restaurant._id };
      if (status) filter.status = status;

      const orders = await Order.find(filter)
        .populate('customer', 'name email phone')
        .sort({ createdAt: -1 });

      res.status(200).json({ success: true, count: orders.length, data: orders });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * GET /api/orders/all — Admin: get all orders
 */
router.get(
  '/all',
  verifyToken,
  authorizeRoles('admin'),
  async (req, res, next) => {
    try {
      const orders = await Order.find()
        .populate('customer', 'name email')
        .populate('restaurant', 'name')
        .sort({ createdAt: -1 });

      res.status(200).json({ success: true, count: orders.length, data: orders });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * GET /api/orders/:id — Get single order
 */
router.get('/:id', verifyToken, async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('restaurant', 'name image phone address')
      .populate('customer', 'name email phone');

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found.' });
    }

    res.status(200).json({ success: true, data: order });
  } catch (error) {
    next(error);
  }
});

/**
 * PUT /api/orders/:id/status — Update order status (restaurant_owner / admin)
 */
router.put(
  '/:id/status',
  verifyToken,
  authorizeRoles('restaurant_owner', 'admin'),
  async (req, res, next) => {
    try {
      const { status } = req.body;
      const validStatuses = ['accepted', 'preparing', 'out_for_delivery', 'delivered', 'cancelled'];

      if (!validStatuses.includes(status)) {
        return res.status(400).json({ success: false, message: 'Invalid status.' });
      }

      const order = await Order.findById(req.params.id);
      if (!order) {
        return res.status(404).json({ success: false, message: 'Order not found.' });
      }

      // Set timestamp for the status change
      const now = new Date();
      if (status === 'accepted') order.acceptedAt = now;
      if (status === 'preparing') order.preparingAt = now;
      if (status === 'out_for_delivery') order.outForDeliveryAt = now;
      if (status === 'delivered') order.deliveredAt = now;
      if (status === 'cancelled') {
        order.cancelledAt = now;
        order.cancelReason = req.body.reason || '';
      }

      order.status = status;
      await order.save();

      const populated = await Order.findById(order._id)
        .populate('restaurant', 'name')
        .populate('customer', 'name email');

      // Emit socket event for real-time updates (Phase 6)
      if (req.app.get('io')) {
        req.app.get('io').emit('order-update', populated);
      }

      res.status(200).json({
        success: true,
        message: `Order status updated to ${status}`,
        data: populated,
      });
    } catch (error) {
      next(error);
    }
  }
);

module.exports = router;
