export const businessTypes = [
  {
    id: 'fashion',
    name: 'Fashion & Boutique',
    description: 'Clothing, jewelry, footwear, and cosmetics storefronts.',
    tagline: 'Elevate Your Everyday Style',
    theme: {
      primaryColor: '#ec4899', // Pink
      secondaryColor: '#f43f5e',
      fontFamily: "'Outfit', sans-serif",
      borderRadius: '8px'
    },
    products: [
      { id: 'f1', name: 'Classic Leather Jacket', category: 'Outerwear', price: 4999, stock: 45, image: '🧥', description: 'Premium top-grain leather jacket with vintage finish.' },
      { id: 'f2', name: 'Minimalist Gold Necklace', category: 'Jewelry', price: 2499, stock: 120, image: '📿', description: '18k gold-plated dainty necklace for everyday elegance.' },
      { id: 'f3', name: 'Summer Linen Dress', category: 'Dresses', price: 1899, stock: 12, image: '👗', description: 'Lightweight, breathable linen dress perfect for warm days.' },
      { id: 'f4', name: 'Retro Canvas Sneakers', category: 'Footwear', price: 1599, stock: 85, image: '👟', description: 'Comfortable casual sneakers with vulcanized rubber sole.' }
    ]
  },
  {
    id: 'grocery',
    name: 'Grocery & Mart',
    description: 'Fresh produce, daily essentials, bakery, and pantry items.',
    tagline: 'Freshness Delivered to Your Doorstep',
    theme: {
      primaryColor: '#10b981', // Emerald Green
      secondaryColor: '#059669',
      fontFamily: "'Inter', sans-serif",
      borderRadius: '4px'
    },
    products: [
      { id: 'g1', name: 'Organic Avocados (Pack of 3)', category: 'Fresh Produce', price: 180, stock: 200, image: '🥑', description: 'Creamy, rich avocados sourced directly from local organic farms.' },
      { id: 'g2', name: 'Whole Wheat Sourdough Bread', category: 'Bakery', price: 90, stock: 35, image: '🍞', description: 'Freshly baked daily with natural wild yeast starter.' },
      { id: 'g3', name: 'Extra Virgin Olive Oil (1L)', category: 'Pantry', price: 850, stock: 60, image: '🫒', description: 'Cold-pressed extra virgin olive oil from Spain.' },
      { id: 'g4', name: 'Greek Yogurt (Plain, 500g)', category: 'Dairy', price: 140, stock: 8, image: '🥛', description: 'Thick, creamy traditional Greek yogurt high in protein.' }
    ]
  },
  {
    id: 'restaurant',
    name: 'Cafe & Restaurant',
    description: 'Fine dining, cafes, bakeries, cloud kitchens, and juice bars.',
    tagline: 'Delicious Food, Crafted with Love',
    theme: {
      primaryColor: '#f97316', // Orange
      secondaryColor: '#ea580c',
      fontFamily: "'Space Grotesk', sans-serif",
      borderRadius: '16px'
    },
    products: [
      { id: 'r1', name: 'Signature Double Cheeseburger', category: 'Mains', price: 299, stock: 150, image: '🍔', description: 'Two flame-grilled beef patties, cheddar, house special sauce, brioche bun.' },
      { id: 'r2', name: 'Truffle Parmesan Fries', category: 'Appetizers', price: 189, stock: 180, image: '🍟', description: 'Crispy golden fries tossed in white truffle oil and fresh parmesan.' },
      { id: 'r3', name: 'Iced Vanilla Latte', category: 'Beverages', price: 149, stock: 250, image: '☕', description: 'Double shot of espresso, chilled milk, and premium Madagascar vanilla syrup.' },
      { id: 'r4', name: 'New York Style Cheesecake', category: 'Desserts', price: 220, stock: 20, image: '🍰', description: 'Rich, creamy baked cheesecake with a buttery graham cracker crust.' }
    ]
  },
  {
    id: 'electronics',
    name: 'Electronics & Gadgets',
    description: 'Smartphones, audio gear, smart home devices, and accessories.',
    tagline: 'Powering Your Digital Life',
    theme: {
      primaryColor: '#3b82f6', // Blue
      secondaryColor: '#2563eb',
      fontFamily: "'Outfit', sans-serif",
      borderRadius: '12px'
    },
    products: [
      { id: 'e1', name: 'Active Noise Cancelling Headphones', category: 'Audio', price: 8999, stock: 30, image: '🎧', description: 'Premium headphones with hybrid ANC and 40-hour battery life.' },
      { id: 'e2', name: 'Smart Fitness Band Pro', category: 'Wearables', price: 2499, stock: 95, image: '⌚', description: 'AMOLED display, 24/7 heart rate monitoring, and built-in GPS.' },
      { id: 'e3', name: 'Dual Device Wireless Charger', category: 'Accessories', price: 1299, stock: 15, image: '🔋', description: '15W fast wireless charging pad for smartphone and earbuds simultaneously.' },
      { id: 'e4', name: 'Smart Home Hub & Assistant', category: 'Smart Home', price: 4499, stock: 40, image: '🔊', description: 'Voice-controlled assistant with smart home bridge integrations.' }
    ]
  }
];

export const mockOrders = [
  { id: 'Q-1004', customer: 'Aarav Sharma', date: 'Just now', amount: 5398, status: 'Pending', items: '1x Classic Leather Jacket, 1x Truffle Parmesan Fries' },
  { id: 'Q-1003', customer: 'Priya Patel', date: '10 mins ago', amount: 3798, status: 'Processing', items: '1x Active Noise Cancelling Headphones' },
  { id: 'Q-1002', customer: 'Rahul Verma', date: '1 hour ago', amount: 360, status: 'Shipped', items: '2x Organic Avocados (Pack of 3)' },
  { id: 'Q-1001', customer: 'Sneha Reddy', date: '3 hours ago', amount: 2499, status: 'Delivered', items: '1x Minimalist Gold Necklace' }
];

export const mockAutomationRules = [
  { id: 'auto-1', trigger: 'Order Placed', action: 'Send WhatsApp Confirmation', active: true },
  { id: 'auto-2', trigger: 'Stock Level < 10', action: 'Create Purchase Order draft & Alert Manager', active: true },
  { id: 'auto-3', trigger: 'Cart Abandoned for 1 hour', action: 'Send 10% Discount Code via SMS', active: false },
  { id: 'auto-4', trigger: 'Customer Birthday', action: 'Email custom BOGO coupon', active: true }
];
