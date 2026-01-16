// Mock Products Data
export const INITIAL_PRODUCTS = [
  {
    id: 1,
    name: "Wireless Headphones",
    description: "High-quality wireless headphones with noise cancellation",
    price: 99.99,
    stock: 15,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    category: "Electronics"
  },
  {
    id: 2,
    name: "Smart Watch",
    description: "Fitness tracker with heart rate monitor",
    price: 149.99,
    stock: 8,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
    category: "Electronics"
  },
  {
    id: 3,
    name: "Coffee Maker",
    description: "Programmable coffee maker with thermal carafe",
    price: 79.99,
    stock: 20,
    image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400&h=400&fit=crop",
    category: "Home & Kitchen"
  },
  {
    id: 4,
    name: "Yoga Mat",
    description: "Non-slip yoga mat with carrying strap",
    price: 29.99,
    stock: 30,
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop",
    category: "Sports"
  },
  {
    id: 5,
    name: "Laptop Backpack",
    description: "Water-resistant backpack with laptop compartment",
    price: 49.99,
    stock: 12,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
    category: "Accessories"
  },
  {
    id: 6,
    name: "LED Desk Lamp",
    description: "Adjustable LED lamp with USB charging port",
    price: 34.99,
    stock: 25,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop",
    category: "Home & Kitchen"
  },
  {
    id: 7,
    name: "Running Shoes",
    description: "Lightweight running shoes with cushioned sole",
    price: 89.99,
    stock: 5,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    category: "Sports"
  },
  {
    id: 8,
    name: "Bluetooth Speaker",
    description: "Portable waterproof Bluetooth speaker",
    price: 59.99,
    stock: 18,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop",
    category: "Electronics"
  }
];

// Mock Orders Data
export const INITIAL_ORDERS = [];

// Helper function to generate unique IDs
export const generateId = () => {
  return Date.now() + Math.random();
};
