import React from 'react';

const Cart = ({ cart, isOpen, onUpdateQuantity, onRemoveItem, onCheckout, onClose }) => {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-white/30 backdrop-blur-md transition-opacity duration-300 z-40"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <div className={`fixed right-0 top-0 h-full w-full sm:w-[480px] bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="p-4 sm:p-6 border-b border-gray-200 flex justify-between items-center shrink-0">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
            🛒 Shopping Cart ({cart.reduce((sum, item) => sum + item.quantity, 0)})
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-3xl font-bold leading-none"
          >
            ×
          </button>
        </div>
        
        <div className="p-4 sm:p-6 overflow-y-auto flex-1">
          {cart.length === 0 ? (
            <p className="text-gray-500 text-center py-8">Your cart is empty</p>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <div key={item.id} className="flex flex-col sm:flex-row gap-3 sm:gap-4 border-b border-gray-200 pb-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full sm:w-20 h-32 sm:h-20 object-cover rounded"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800 text-sm sm:text-base">{item.name}</h3>
                    <p className="text-green-600 font-medium text-sm sm:text-base"> ₱{item.price.toFixed(2)}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        className="bg-gray-200 px-2 sm:px-3 py-1 text-sm sm:text-base rounded hover:bg-gray-300"
                      >
                        -
                      </button>
                      <span className="px-3 sm:px-4 py-1 bg-gray-100 text-sm sm:text-base rounded">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        disabled={item.quantity >= item.maxStock}
                        className={`px-2 sm:px-3 py-1 text-sm sm:text-base rounded ${
                          item.quantity >= item.maxStock
                            ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                            : 'bg-gray-200 hover:bg-gray-300'
                        }`}
                      >
                        +
                      </button>
                      <span className="text-xs sm:text-sm text-gray-500 ml-2">
                        (Max: {item.maxStock})
                      </span>
                    </div>
                  </div>
                  <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-between">
                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="text-red-500 hover:text-red-700 font-medium text-sm sm:text-base"
                    >
                      Remove
                    </button>
                    <p className="text-base sm:text-lg font-bold text-gray-800">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-4 sm:p-6 border-t border-gray-200 bg-gray-50 shrink-0">
            <div className="flex justify-between items-center mb-4">
              <span className="text-lg sm:text-xl font-bold text-gray-800">Total:</span>
              <span className="text-xl sm:text-2xl font-bold text-green-600">
                ${total.toFixed(2)}
              </span>
            </div>
            <button
              onClick={onCheckout}
              className="w-full bg-green-600 text-white py-2 sm:py-3 text-sm sm:text-base rounded-lg font-semibold hover:bg-green-700 transition-colors"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;
