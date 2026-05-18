/**
 * =====================================================
 * RESTAURANT ROUTES — routes/restaurantRoutes.js
 * =====================================================
 * CRUD operations for restaurants.
 * - GET / — List all active restaurants (public)
 * - GET /:id — Get restaurant details (public)
 * - POST / — Create restaurant (restaurant_owner only)
 * - PUT /:id — Update restaurant (owner only)
 * - DELETE /:id — Delete restaurant (owner/admin)
 * - GET /owner/my-restaurant — Get owner's restaurant
 * =====================================================
 */

const express = require('express');
const router = express.Router();
const Restaurant = require('../models/Restaurant');
const MenuItem = require('../models/MenuItem');
const { verifyToken, authorizeRoles } = require('../middleware/auth');
const { upload } = require('../config/cloudinary');

/**
 * GET /api/restaurants
 * Public — list all active restaurants
 */
router.get('/', async (req, res, next) => {
  try {
    const { search, cuisine, sort } = req.query;

    // Build filter
    const filter = { isActive: true };

    // Search by name
    if (search) {
      filter.name = { $regex: search, $options: 'i' };
    }

    // Filter by cuisine
    if (cuisine) {
      filter.cuisine = { $in: cuisine.split(',') };
    }

    // Sort options
    let sortOption = { createdAt: -1 }; // default: newest first
    if (sort === 'rating') sortOption = { rating: -1 };
    if (sort === 'delivery') sortOption = { estimatedDeliveryTime: 1 };
    if (sort === 'name') sortOption = { name: 1 };

    const restaurants = await Restaurant.find(filter)
      .sort(sortOption)
      .populate('owner', 'name email');

    res.status(200).json({
      success: true,
      count: restaurants.length,
      data: restaurants,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/restaurants/owner/my-restaurant
 * Private — Get the restaurant owned by the logged-in user
 */
router.get(
  '/owner/my-restaurant',
  verifyToken,
  authorizeRoles('restaurant_owner'),
  async (req, res, next) => {
    try {
      const restaurant = await Restaurant.findOne({ owner: req.user._id });

      if (!restaurant) {
        return res.status(404).json({
          success: false,
          message: 'You have not created a restaurant yet.',
        });
      }

      res.status(200).json({ success: true, data: restaurant });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * GET /api/restaurants/:id
 * Public — Get single restaurant with its menu
 */
router.get('/:id', async (req, res, next) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id)
      .populate('owner', 'name email');

    if (!restaurant) {
      return res.status(404).json({
        success: false,
        message: 'Restaurant not found.',
      });
    }

    // Also fetch menu items for this restaurant
    const menuItems = await MenuItem.find({
      restaurant: restaurant._id,
      isAvailable: true,
    }).sort({ category: 1, name: 1 });

    res.status(200).json({
      success: true,
      data: { restaurant, menuItems },
    });
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/restaurants
 * Private — Create a new restaurant (restaurant_owner only)
 */
router.post(
  '/',
  verifyToken,
  authorizeRoles('restaurant_owner'),
  upload.single('image'),
  async (req, res, next) => {
    try {
      // Check if owner already has a restaurant
      const existing = await Restaurant.findOne({ owner: req.user._id });
      if (existing) {
        return res.status(400).json({
          success: false,
          message: 'You already have a restaurant. Update it instead.',
        });
      }

      const restaurantData = {
        ...req.body,
        owner: req.user._id,
        image: req.file ? req.file.path : '',
      };

      // Parse cuisine if it comes as a comma-separated string
      if (typeof restaurantData.cuisine === 'string') {
        restaurantData.cuisine = restaurantData.cuisine.split(',').map(c => c.trim());
      }

      const restaurant = await Restaurant.create(restaurantData);

      res.status(201).json({
        success: true,
        message: 'Restaurant created successfully!',
        data: restaurant,
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * PUT /api/restaurants/:id
 * Private — Update restaurant (owner only)
 */
router.put(
  '/:id',
  verifyToken,
  authorizeRoles('restaurant_owner', 'admin'),
  upload.single('image'),
  async (req, res, next) => {
    try {
      let restaurant = await Restaurant.findById(req.params.id);

      if (!restaurant) {
        return res.status(404).json({
          success: false,
          message: 'Restaurant not found.',
        });
      }

      // Ensure the user is the owner (unless admin)
      if (
        restaurant.owner.toString() !== req.user._id.toString() &&
        req.user.role !== 'admin'
      ) {
        return res.status(403).json({
          success: false,
          message: 'You can only update your own restaurant.',
        });
      }

      const updateData = { ...req.body };
      if (req.file) {
        updateData.image = req.file.path;
      }

      // Parse cuisine
      if (typeof updateData.cuisine === 'string') {
        updateData.cuisine = updateData.cuisine.split(',').map(c => c.trim());
      }

      restaurant = await Restaurant.findByIdAndUpdate(
        req.params.id,
        updateData,
        { new: true, runValidators: true }
      );

      res.status(200).json({
        success: true,
        message: 'Restaurant updated successfully!',
        data: restaurant,
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * DELETE /api/restaurants/:id
 * Private — Delete restaurant (owner or admin)
 */
router.delete(
  '/:id',
  verifyToken,
  authorizeRoles('restaurant_owner', 'admin'),
  async (req, res, next) => {
    try {
      const restaurant = await Restaurant.findById(req.params.id);

      if (!restaurant) {
        return res.status(404).json({
          success: false,
          message: 'Restaurant not found.',
        });
      }

      // Check ownership
      if (
        restaurant.owner.toString() !== req.user._id.toString() &&
        req.user.role !== 'admin'
      ) {
        return res.status(403).json({
          success: false,
          message: 'You can only delete your own restaurant.',
        });
      }

      // Delete all menu items for this restaurant
      await MenuItem.deleteMany({ restaurant: restaurant._id });

      // Delete the restaurant
      await Restaurant.findByIdAndDelete(req.params.id);

      res.status(200).json({
        success: true,
        message: 'Restaurant and all menu items deleted.',
      });
    } catch (error) {
      next(error);
    }
  }
);

module.exports = router;
