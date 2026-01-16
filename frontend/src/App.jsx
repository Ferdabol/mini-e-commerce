import React, { useState } from 'react';
import { INITIAL_PRODUCTS, generateId } from './data/mockData';
import ProductCard from './components/ProductCard';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import ProductForm from './components/ProductForm';
import OrderHistory from './components/OrderHistory';
import './App.css';

function App() {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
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

  // Place order with stock validation and price calculation
  const handlePlaceOrder = (shippingInfo) => {
    // Validate stock availability
    for (const item of cart) {
      const product = products.find(p => p.id === item.id);
      if (product.stock < item.quantity) {
        showNotification(`Insufficient stock for ${product.name}!`, 'error');
        return;
      }
    }

    // Calculate total
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    // Create order
    const newOrder = {
      id: generateId(),
      items: cart,
      total,
      shippingInfo,
      status: 'Confirmed',
      date: new Date().toISOString(),
    };

    // Update product stock
    const updatedProducts = products.map(product => {
      const cartItem = cart.find(item => item.id === product.id);
      if (cartItem) {
        return { ...product, stock: product.stock - cartItem.quantity };
      }
      return product;
    });

    setProducts(updatedProducts);
    setOrders([...orders, newOrder]);
    setCart([]);
    setShowCheckout(false);
    showNotification('Order placed successfully!');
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

  // Admin: Save product (create or update)
  const handleSaveProduct = (productData) => {
    if (editingProduct) {
      // Update existing product
      setProducts(products.map(p =>
        p.id === editingProduct.id
          ? { ...editingProduct, ...productData }
          : p
      ));
      showNotification('Product updated successfully!');
    } else {
      // Create new product
      const newProduct = {
        ...productData,
        id: generateId(),
      };
      setProducts([...products, newProduct]);
      showNotification('Product added successfully!');
    }
    setShowProductForm(false);
    setEditingProduct(null);
  };

  // Admin: Delete product with validation
  const handleDeleteProduct = (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      // Check if product is in any cart
      const inCart = cart.some(item => item.id === productId);
      if (inCart) {
        showNotification('Cannot delete product that is in cart!', 'error');
        return;
      }
      
      setProducts(products.filter(p => p.id !== productId));
      showNotification('Product deleted successfully!');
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

