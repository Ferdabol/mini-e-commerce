import React from 'react';

const OrderHistory = ({ orders, onClose }) => {
  const formatDate = (timestamp) => {
    if (!timestamp) return 'N/A';
    
    // Handle Firestore Timestamp object
    if (timestamp.toDate) {
      return timestamp.toDate().toLocaleString();
    }
    
    // Handle ISO string or Date
    if (typeof timestamp === 'string') {
      return new Date(timestamp).toLocaleString();
    }
    
    if (timestamp instanceof Date) {
      return timestamp.toLocaleString();
    }
    
    return 'N/A';
  };

  return (
    <div className="fixed inset-0 bg-white/30 backdrop-blur-md flex items-center justify-center z-50 p-2 sm:p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        <div className="p-4 sm:p-6 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Order History</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl sm:text-3xl font-bold"
          >
            ×
          </button>
        </div>

        <div className="p-4 sm:p-6 overflow-y-auto max-h-[75vh]">
          {orders.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No orders yet</p>
          ) : (
            <div className="space-y-6">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-semibold text-gray-800">
                        Order #{order.id.toString().slice(-8)}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {formatDate(order.createdAt)}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="inline-block px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded">
                        {order.status}
                      </span>
                      <p className="text-lg font-bold text-gray-800 mt-1">
                         ₱{order.total.toFixed(2)}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-gray-200 pt-3">
                    <h4 className="text-sm font-medium text-gray-700 mb-2">
                      Items:
                    </h4>
                    <div className="space-y-2">
                      {order.items && order.items.map((item, idx) => (
                        <div
                          key={item.id || idx}
                          className="flex justify-between text-sm"
                        >
                          <span className="text-gray-600">
                            {item.name} × {item.quantity}
                          </span>
                          <span className="font-medium">
                             ₱{(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-gray-200 mt-3 pt-3">
                    <h4 className="text-sm font-medium text-gray-700 mb-1">
                      Shipping Address:
                    </h4>
                    <p className="text-sm text-gray-600">
                      {order.shippingInfo?.name}
                    </p>
                    <p className="text-sm text-gray-600">
                      {order.shippingInfo?.address}, {order.shippingInfo?.city},{' '}
                      {order.shippingInfo?.zipCode}
                    </p>
                    <p className="text-sm text-gray-600">
                      {order.shippingInfo?.email}
                    </p>
                  </div>

                  <div className="border-t border-gray-200 mt-3 pt-3">
                    <h4 className="text-sm font-medium text-gray-700 mb-1">
                      Payment Method:
                    </h4>
                    <p className="text-sm text-gray-600">
                      {order.shippingInfo?.paymentMethod === 'cod' 
                        ? '💵 Cash on Delivery (COD)' 
                        : '💳 Credit/Debit Card'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderHistory;
