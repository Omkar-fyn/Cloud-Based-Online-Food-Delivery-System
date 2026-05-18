/**
 * =====================================================
 * MENU ITEM ROUTES — routes/menuRoutes.js
 * =====================================================
 * CRUD operations for menu items within a restaurant.
 * =====================================================
 */

const express = require('express');
const router = express.Router();
const MenuItem = require('../models/MenuItem');
const Restaurant = require('../models/Restaurant');
const { verifyToken, authorizeRoles } = require('../middleware/auth');
const { upload } = require('../config/cloudinary');

/**
 * GET /api/menu/:restaurantId
 * Public — Get all menu items for a restaurant
 */
router.get('/:restaurantId', async (req, res, next) => {
  try {
    const menuItems = await MenuItem.find({
      restaurant: req.params.restaurantId,
    }).sort({ category: 1, name: 1 });

    // Group by category
    const grouped = menuItems.reduce((acc, item) => {
      if (!acc[item.category]) acc[item.category] = [];
      acc[item.category].push(item);
      return acc;
    }, {});

    res.status(200).json({
      success: true,
      count: menuItems.length,
      data: menuItems,
      grouped,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/menu
 * Private — Add a menu item (restaurant_owner only)
 */
router.post(
  '/',
  verifyToken,
  authorizeRoles('restaurant_owner'),
  upload.single('image'),
  async (req, res, next) => {
    try {
      // Find the owner's restaurant
      const restaurant = await Restaurant.findOne({ owner: req.user._id });

      if (!restaurant) {
        return res.status(404).json({
          success: false,
          message: 'Create a restaurant first before adding menu items.',
        });
      }

      const menuItemData = {
        ...req.body,
        restaurant: restaurant._id,
        image: req.file ? req.file.path : '',
        price: parseFloat(req.body.price),
      };

      const menuItem = await MenuItem.create(menuItemData);

      res.status(201).json({
        success: true,
        message: 'Menu item added!',
        data: menuItem,
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * PUT /api/menu/:id
 * Private — Update a menu item (owner only)
 */
router.put(
  '/:id',
  verifyToken,
  authorizeRoles('restaurant_owner'),
  upload.single('image'),
  async (req, res, next) => {
    try {
      let menuItem = await MenuItem.findById(req.params.id);

      if (!menuItem) {
        return res.status(404).json({
          success: false,
          message: 'Menu item not found.',
        });
      }

      // Verify ownership
      const restaurant = await Restaurant.findOne({ owner: req.user._id });
      if (!restaurant || menuItem.restaurant.toString() !== restaurant._id.toString()) {
        return res.status(403).json({
          success: false,
          message: 'You can only edit your own menu items.',
        });
      }

      const updateData = { ...req.body };
      if (req.file) updateData.image = req.file.path;
      if (updateData.price) updateData.price = parseFloat(updateData.price);

      menuItem = await MenuItem.findByIdAndUpdate(
        req.params.id,
        updateData,
        { new: true, runValidators: true }
      );

      res.status(200).json({
        success: true,
        message: 'Menu item updated!',
        data: menuItem,
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * DELETE /api/menu/:id
 * Private — Delete a menu item (owner only)
 */
router.delete(
  '/:id',
  verifyToken,
  authorizeRoles('restaurant_owner'),
  async (req, res, next) => {
    try {
      const menuItem = await MenuItem.findById(req.params.id);

      if (!menuItem) {
        return res.status(404).json({
          success: false,
          message: 'Menu item not found.',
        });
      }

      // Verify ownership
      const restaurant = await Restaurant.findOne({ owner: req.user._id });
      if (!restaurant || menuItem.restaurant.toString() !== restaurant._id.toString()) {
        return res.status(403).json({
          success: false,
          message: 'You can only delete your own menu items.',
        });
      }

      await MenuItem.findByIdAndDelete(req.params.id);

      res.status(200).json({
        success: true,
        message: 'Menu item deleted.',
      });
    } catch (error) {
      next(error);
    }
  }
);

module.exports = router;
