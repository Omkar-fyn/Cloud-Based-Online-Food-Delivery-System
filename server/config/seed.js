/**
 * =====================================================
 * SEED DATA — config/seed.js
 * =====================================================
 * Seeds demo data into MongoDB on first run.
 * Creates demo users, restaurants, and menu items.
 * =====================================================
 */

const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Restaurant = require('../models/Restaurant');
const MenuItem = require('../models/MenuItem');

const seedDatabase = async () => {
  try {
    // Check if data already exists
    const userCount = await User.countDocuments();
    if (userCount > 0) {
      console.log('📦 Database already has data, skipping seed.');
      return;
    }

    console.log('🌱 Seeding demo data...');

    const salt = await bcrypt.genSalt(10);

    // Create demo users
    const customer = await User.create({
      name: 'John Customer',
      email: 'customer@demo.com',
      password: await bcrypt.hash('password123', salt),
      role: 'customer',
    });

    const owner1 = await User.create({
      name: 'Chef Mario',
      email: 'owner@demo.com',
      password: await bcrypt.hash('password123', salt),
      role: 'restaurant_owner',
    });

    const owner2 = await User.create({
      name: 'Chef Sakura',
      email: 'owner2@demo.com',
      password: await bcrypt.hash('password123', salt),
      role: 'restaurant_owner',
    });

    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@demo.com',
      password: await bcrypt.hash('password123', salt),
      role: 'admin',
    });

    // Create restaurants
    const restaurant1 = await Restaurant.create({
      name: "Mario's Italian Kitchen",
      description: 'Authentic Italian cuisine with handmade pasta, wood-fired pizza, and classic desserts. A taste of Italy in every bite.',
      cuisine: ['Italian', 'Pizza', 'Pasta'],
      address: { street: '123 Main St', city: 'New York', state: 'NY', zipCode: '10001' },
      phone: '(555) 123-4567',
      owner: owner1._id,
      isActive: true,
      openingTime: '11:00',
      closingTime: '23:00',
      deliveryFee: 3.99,
      estimatedDeliveryTime: 30,
      rating: 4.5,
      totalReviews: 128,
    });

    const restaurant2 = await Restaurant.create({
      name: 'Sakura Sushi Bar',
      description: 'Premium Japanese sushi and ramen. Fresh fish daily, handcrafted rolls, and steaming bowls of authentic ramen.',
      cuisine: ['Japanese', 'Sushi', 'Ramen'],
      address: { street: '456 Oak Ave', city: 'New York', state: 'NY', zipCode: '10002' },
      phone: '(555) 987-6543',
      owner: owner2._id,
      isActive: true,
      openingTime: '12:00',
      closingTime: '22:00',
      deliveryFee: 4.99,
      estimatedDeliveryTime: 35,
      rating: 4.8,
      totalReviews: 95,
    });

    const restaurant3 = await Restaurant.create({
      name: 'Spice Route Indian',
      description: 'Rich curries, tandoori specialties, and aromatic biryanis. Traditional recipes with a modern twist.',
      cuisine: ['Indian', 'Curry', 'Tandoori'],
      address: { street: '789 Elm St', city: 'New York', state: 'NY', zipCode: '10003' },
      phone: '(555) 456-7890',
      owner: owner1._id,
      isActive: true,
      openingTime: '10:00',
      closingTime: '22:30',
      deliveryFee: 2.99,
      estimatedDeliveryTime: 25,
      rating: 4.3,
      totalReviews: 67,
    });

    // Menu items for Mario's Italian Kitchen
    const italianMenu = [
      { name: 'Margherita Pizza', description: 'Classic tomato sauce, fresh mozzarella, and basil on a crispy crust', price: 12.99, category: 'Pizza', isVeg: true, spiceLevel: 1, restaurant: restaurant1._id },
      { name: 'Pepperoni Pizza', description: 'Loaded with premium pepperoni and melted mozzarella', price: 14.99, category: 'Pizza', isVeg: false, spiceLevel: 1, restaurant: restaurant1._id },
      { name: 'Spaghetti Carbonara', description: 'Creamy egg sauce with crispy pancetta and parmesan', price: 15.99, category: 'Pasta', isVeg: false, spiceLevel: 1, restaurant: restaurant1._id },
      { name: 'Fettuccine Alfredo', description: 'Rich and creamy alfredo sauce with garlic bread', price: 13.99, category: 'Pasta', isVeg: true, spiceLevel: 1, restaurant: restaurant1._id },
      { name: 'Caesar Salad', description: 'Fresh romaine, croutons, parmesan with house-made dressing', price: 9.99, category: 'Starters', isVeg: true, spiceLevel: 1, restaurant: restaurant1._id },
      { name: 'Bruschetta', description: 'Toasted bread topped with fresh tomatoes, garlic, and basil', price: 8.99, category: 'Starters', isVeg: true, spiceLevel: 1, restaurant: restaurant1._id },
      { name: 'Tiramisu', description: 'Classic Italian coffee-flavored dessert with mascarpone', price: 7.99, category: 'Desserts', isVeg: true, spiceLevel: 1, restaurant: restaurant1._id },
      { name: 'Garlic Bread', description: 'Crispy bread with garlic butter and herbs', price: 5.99, category: 'Starters', isVeg: true, spiceLevel: 1, restaurant: restaurant1._id },
    ];

    // Menu items for Sakura Sushi Bar
    const japaneseMenu = [
      { name: 'California Roll', description: 'Crab, avocado, and cucumber wrapped in seaweed and rice', price: 11.99, category: 'Sushi Rolls', isVeg: false, spiceLevel: 1, restaurant: restaurant2._id },
      { name: 'Dragon Roll', description: 'Eel and cucumber inside, topped with avocado and eel sauce', price: 16.99, category: 'Sushi Rolls', isVeg: false, spiceLevel: 1, restaurant: restaurant2._id },
      { name: 'Spicy Tuna Roll', description: 'Fresh tuna with spicy mayo and cucumber', price: 13.99, category: 'Sushi Rolls', isVeg: false, spiceLevel: 3, restaurant: restaurant2._id },
      { name: 'Tonkotsu Ramen', description: 'Rich pork bone broth with chashu, soft egg, and noodles', price: 14.99, category: 'Ramen', isVeg: false, spiceLevel: 2, restaurant: restaurant2._id },
      { name: 'Miso Ramen', description: 'Fermented soybean broth with corn, butter, and bean sprouts', price: 13.99, category: 'Ramen', isVeg: true, spiceLevel: 1, restaurant: restaurant2._id },
      { name: 'Edamame', description: 'Steamed soybeans seasoned with sea salt', price: 5.99, category: 'Starters', isVeg: true, spiceLevel: 1, restaurant: restaurant2._id },
      { name: 'Gyoza (6pc)', description: 'Pan-fried pork dumplings with dipping sauce', price: 8.99, category: 'Starters', isVeg: false, spiceLevel: 1, restaurant: restaurant2._id },
      { name: 'Green Tea Ice Cream', description: 'Creamy matcha-flavored ice cream', price: 6.99, category: 'Desserts', isVeg: true, spiceLevel: 1, restaurant: restaurant2._id },
    ];

    // Menu items for Spice Route Indian
    const indianMenu = [
      { name: 'Butter Chicken', description: 'Tender chicken in rich tomato-cream sauce with aromatic spices', price: 14.99, category: 'Main Course', isVeg: false, spiceLevel: 2, restaurant: restaurant3._id },
      { name: 'Paneer Tikka Masala', description: 'Grilled cottage cheese in spiced tomato gravy', price: 13.99, category: 'Main Course', isVeg: true, spiceLevel: 2, restaurant: restaurant3._id },
      { name: 'Chicken Biryani', description: 'Fragrant basmati rice layered with spiced chicken', price: 15.99, category: 'Biryani', isVeg: false, spiceLevel: 3, restaurant: restaurant3._id },
      { name: 'Veg Biryani', description: 'Aromatic rice with seasonal vegetables and saffron', price: 12.99, category: 'Biryani', isVeg: true, spiceLevel: 2, restaurant: restaurant3._id },
      { name: 'Garlic Naan', description: 'Soft tandoor-baked bread with garlic and butter', price: 3.99, category: 'Breads', isVeg: true, spiceLevel: 1, restaurant: restaurant3._id },
      { name: 'Samosa (2pc)', description: 'Crispy pastry filled with spiced potatoes and peas', price: 5.99, category: 'Starters', isVeg: true, spiceLevel: 2, restaurant: restaurant3._id },
      { name: 'Tandoori Chicken', description: 'Yogurt-marinated chicken roasted in a clay oven', price: 13.99, category: 'Tandoori', isVeg: false, spiceLevel: 3, restaurant: restaurant3._id },
      { name: 'Gulab Jamun (3pc)', description: 'Sweet milk dumplings soaked in rose-flavored syrup', price: 5.99, category: 'Desserts', isVeg: true, spiceLevel: 1, restaurant: restaurant3._id },
    ];

    await MenuItem.insertMany([...italianMenu, ...japaneseMenu, ...indianMenu]);

    console.log('✅ Demo data seeded successfully!');
    console.log('');
    console.log('   📧 Demo Accounts (password: password123):');
    console.log('   ├─ Customer:         customer@demo.com');
    console.log('   ├─ Restaurant Owner: owner@demo.com');
    console.log('   └─ Admin:            admin@demo.com');
    console.log('');
  } catch (error) {
    console.error('❌ Seed error:', error.message);
  }
};

module.exports = seedDatabase;
