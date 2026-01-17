import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
  query,
  onSnapshot,
} from "firebase/firestore";
import { db } from "../firebase";
import ProductCard from './components/ProductCard';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import ProductForm from './components/ProductForm';
import OrderHistory from './components/OrderHistory';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showOrders, setShowOrders] = useState(false);
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [notification, setNotification] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [flyingImage, setFlyingImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const productsRef = collection(db, "products");
  const ordersRef = collection(db, "orders");

  // FETCH PRODUCTS FROM FIRESTORE IN REAL-TIME
  useEffect(() => {
    setLoading(true);
    setError(null);
    
    try {
      const unsubscribe = onSnapshot(productsRef, (snapshot) => {
        const productsList = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setProducts(productsList);
        setLoading(false);
      });

      return () => unsubscribe();
    } catch (err) {
      console.error("Error fetching products:", err);
      setError("Failed to load products");
      setLoading(false);
    }
  }, []);

  // FETCH ORDERS FROM FIRESTORE IN REAL-TIME
  useEffect(() => {
    try {
      const unsubscribe = onSnapshot(ordersRef, (snapshot) => {
        const ordersList = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setOrders(ordersList);
      });

      return () => unsubscribe();
    } catch (err) {
      console.error("Error fetching orders:", err);
    }
  }, []);

  // SEED INITIAL PRODUCTS IF DATABASE IS EMPTY
  useEffect(() => {
    const seedProducts = async () => {
      try {
        const snapshot = await getDocs(productsRef);
        
        // Only seed if database is empty
        if (snapshot.empty) {
          const initialProducts = [
            {
              name: "Wireless Headphones",
              description: "High-quality wireless headphones with noise cancellation",
              price: 99.99,
              stock: 15,
              image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
              category: "Electronics"
            },
            {
              name: "Smart Watch",
              description: "Fitness tracker with heart rate monitor",
              price: 149.99,
              stock: 8,
              image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
              category: "Electronics"
            },
            {
              name: "Coffee Maker",
              description: "Programmable coffee maker with thermal carafe",
              price: 79.99,
              stock: 20,
              image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400&h=400&fit=crop",
              category: "Home & Kitchen"
            },
            {
              name: "Yoga Mat",
              description: "Non-slip yoga mat with carrying strap",
              price: 29.99,
              stock: 30,
              image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop",
              category: "Sports"
            },
            {
              name: "Laptop Backpack",
              description: "Water-resistant backpack with laptop compartment",
              price: 49.99,
              stock: 12,
              image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
              category: "Accessories"
            },
            {
              name: "LED Desk Lamp",
              description: "Adjustable LED lamp with USB charging port",
              price: 34.99,
              stock: 25,
              image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop",
              category: "Home & Kitchen"
            },
            {
              name: "Running Shoes",
              description: "Lightweight running shoes with cushioned sole",
              price: 89.99,
              stock: 5,
              image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
              category: "Sports"
            },
            {
              name: "Bluetooth Speaker",
              description: "Portable waterproof Bluetooth speaker",
              price: 59.99,
              stock: 18,
              image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop",
              category: "Electronics"
            }
          ];

          for (const product of initialProducts) {
            await addDoc(productsRef, {
              ...product,
              createdAt: serverTimestamp(),
            });
          }

          console.log("✓ Database seeded with initial products");
        }
      } catch (err) {
        console.warn("Could not seed products:", err);
      }
    };

    seedProducts();
  }, []);

  const categories = ['All', ...new Set(products.map(p => p.category))];

  // Show notification helper
  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  // Add to cart with stock validation and flying animation
  const handleAddToCart = (product, event) => {
    if (product.stock === 0) {
      showNotification('Product is out of stock!', 'error');
      return;
    }

    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
      if (existingItem.quantity >= product.stock) {
        showNotification('Cannot add more items than available stock!', 'error');
        return;
      }
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1, maxStock: product.stock }]);
    }

    // Trigger flying animation
    if (event && event.target) {
      const imgElement = event.target.closest('.product-card')?.querySelector('img');
      if (imgElement) {
        const rect = imgElement.getBoundingClientRect();
        setFlyingImage({
          src: product.image,
          startX: rect.left + rect.width / 2,
          startY: rect.top + rect.height / 2,
        });
        setTimeout(() => setFlyingImage(null), 1000);
      }
    }

    showNotification(`${product.name} added to cart!`);
  };

  // Update cart quantity with stock validation
  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveFromCart(productId);
      return;
    }

    const cartItem = cart.find(item => item.id === productId);
    if (newQuantity > cartItem.maxStock) {
      showNotification('Cannot exceed available stock!', 'error');
      return;
    }

    setCart(cart.map(item =>
      item.id === productId
        ? { ...item, quantity: newQuantity }
        : item
    ));
  };

  // Remove from cart
  const handleRemoveFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
    showNotification('Item removed from cart');
  };

  // Proceed to checkout
  const handleProceedToCheckout = () => {
    setShowCart(false);
    setShowCheckout(true);
  };

  // Place order - save to Firebase and update product stock
  const handlePlaceOrder = async (shippingInfo) => {
    try {
      // Validate stock availability
      for (const item of cart) {
        const product = products.find(p => p.id === item.id);
        if (!product || product.stock < item.quantity) {
          showNotification(`Insufficient stock for ${product?.name || 'product'}!`, 'error');
          return;
        }
      }

      // Calculate total
      const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

      // Create order in Firebase
      const newOrder = {
        items: cart,
        total,
        shippingInfo,
        status: 'Confirmed',
        createdAt: serverTimestamp(),
      };

      await addDoc(ordersRef, newOrder);

      // Update product stock in Firebase
      let stockUpdatesSuccessful = true;
      for (const item of cart) {
        try {
          const productRef = doc(db, "products", item.id);
          const product = products.find(p => p.id === item.id);
          if (product) {
            await updateDoc(productRef, {
              stock: Math.max(0, product.stock - item.quantity),
            });
          }
        } catch (updateErr) {
          console.warn(`Warning: Could not update stock for product ${item.id}`, updateErr);
          stockUpdatesSuccessful = false;
          // Continue with other products even if one fails
        }
      }

      setCart([]);
      setShowCheckout(false);
      showNotification('Order placed successfully! Stock updated.');
      
      if (!stockUpdatesSuccessful) {
        showNotification('Some stock updates failed to sync. Please refresh the page.', 'warning');
      }
    } catch (err) {
      console.error("Error placing order:", err);
      showNotification('Failed to place order', 'error');
    }
  };

  // Admin: Add product
  const handleAddProduct = () => {
    setEditingProduct(null);
    setShowProductForm(true);
  };

  // Admin: Edit product
  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setShowProductForm(true);
  };

  // Admin: Save product (create or update) in Firebase
  const handleSaveProduct = async (productData) => {
    try {
      if (editingProduct) {
        // Update existing product
        const productRef = doc(db, "products", editingProduct.id);
        await updateDoc(productRef, {
          ...productData,
          updatedAt: serverTimestamp(),
        });
        showNotification('Product updated successfully!');
      } else {
        // Create new product
        await addDoc(productsRef, {
          ...productData,
          createdAt: serverTimestamp(),
        });
        showNotification('Product added successfully!');
      }
      setShowProductForm(false);
      setEditingProduct(null);
    } catch (err) {
      console.error("Error saving product:", err);
      showNotification('Failed to save product', 'error');
    }
  };

  // Admin: Delete product from Firebase
  const handleDeleteProduct = async (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        // Check if product is in cart
        const inCart = cart.some(item => item.id === productId);
        if (inCart) {
          showNotification('Cannot delete product that is in cart!', 'error');
          return;
        }
        
        const productRef = doc(db, "products", productId);
        await deleteDoc(productRef);
        showNotification('Product deleted successfully!');
      } catch (err) {
        console.error("Error deleting product:", err);
        showNotification('Failed to delete product', 'error');
      }
    }
  };

  // Filter products
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600 font-medium">Loading products...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 font-medium text-lg">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Notification */}
      {notification && (
        <div className={`fixed bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:max-w-md z-50 px-4 sm:px-6 py-2 sm:py-3 rounded-lg shadow-lg ${
          notification.type === 'success' ? 'bg-green-500' : 'bg-red-500'
        } text-white font-medium text-sm sm:text-base`}>
          {notification.message}
        </div>
      )}

      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-40">
        <div className="container mx-auto px-2 sm:px-4 py-3 sm:py-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800">
              🛒 Mini E-Commerce
            </h1>
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 md:gap-4 w-full sm:w-auto">
              <button
                onClick={() => setIsAdminMode(!isAdminMode)}
                className={`px-3 sm:px-4 py-1.5 sm:py-2 text-sm sm:text-base rounded-md font-medium transition-colors ${
                  isAdminMode
                    ? 'bg-purple-600 text-white hover:bg-purple-700'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                <span className="hidden sm:inline">{isAdminMode ? '👤 Admin Mode' : '🛍️ Customer Mode'}</span>
                <span className="sm:hidden">{isAdminMode ? '👤 Admin' : '🛍️ Shop'}</span>
              </button>
              
              {!isAdminMode && (
                <>
                  <button
                    onClick={() => setShowOrders(true)}
                    className="px-3 sm:px-4 py-1.5 sm:py-2 text-sm sm:text-base bg-blue-100 text-blue-700 rounded-md font-medium hover:bg-blue-200 transition-colors"
                  >
                    <span className="hidden sm:inline">📦 Orders ({orders.length})</span>
                    <span className="sm:hidden">📦 ({orders.length})</span>
                  </button>
                  <button
                    onClick={() => setShowCart(true)}
                    className="relative px-3 sm:px-4 py-1.5 sm:py-2 text-sm sm:text-base bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition-colors"
                  >
                    <span className="hidden sm:inline">🛒 Cart</span>
                    <span className="sm:hidden">🛒</span>
                    {cartItemCount > 0 && (
                      <span className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center">
                        {cartItemCount}
                      </span>
                    )}
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Search and Filter */}
          <div className="mt-3 sm:mt-4 flex flex-col sm:flex-row gap-2 sm:gap-4">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full sm:w-auto px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-2 sm:px-4 py-4 sm:py-8">
        {/* Admin Add Product Button */}
        {isAdminMode && (
          <div className="mb-4 sm:mb-6">
            <button
              onClick={handleAddProduct}
              className="w-full sm:w-auto bg-green-600 text-white px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base rounded-lg font-semibold hover:bg-green-700 transition-colors"
            >
              ➕ Add New Product
            </button>
          </div>
        )}

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <p className="text-center text-gray-500 text-lg py-12">
            No products found
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={(prod, e) => handleAddToCart(prod, e)}
                onEdit={handleEditProduct}
                onDelete={handleDeleteProduct}
                isAdmin={isAdminMode}
              />
            ))}
          </div>
        )}
      </main>

      {/* Flying Image Animation */}
      {flyingImage && (
        <img
          src={flyingImage.src}
          alt="Flying to cart"
          className="flying-to-cart"
          style={{
            position: 'fixed',
            left: `${flyingImage.startX}px`,
            top: `${flyingImage.startY}px`,
            width: '60px',
            height: '60px',
            objectFit: 'cover',
            borderRadius: '8px',
            zIndex: 9999,
            pointerEvents: 'none',
          }}
        />
      )}

      {/* Cart Sidebar */}
      <Cart
        cart={cart}
        isOpen={showCart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onCheckout={handleProceedToCheckout}
        onClose={() => setShowCart(false)}
      />

      {showCheckout && (
        <Checkout
          cart={cart}
          total={cart.reduce((sum, item) => sum + item.price * item.quantity, 0)}
          onPlaceOrder={handlePlaceOrder}
          onCancel={() => {
            setShowCheckout(false);
            setShowCart(true);
          }}
        />
      )}

      {showOrders && (
        <OrderHistory
          orders={orders}
          onClose={() => setShowOrders(false)}
        />
      )}

      {showProductForm && (
        <ProductForm
          product={editingProduct}
          onSave={handleSaveProduct}
          onCancel={() => {
            setShowProductForm(false);
            setEditingProduct(null);
          }}
        />
      )}

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="container mx-auto px-4 py-6 text-center text-gray-600">
          <p>Activity 9: Mini E-Commerce</p>
        </div>
      </footer>
    </div>
  );
}

export default App;

