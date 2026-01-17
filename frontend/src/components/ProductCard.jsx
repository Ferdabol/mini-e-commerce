import React from 'react';

const ProductCard = ({ product, onAddToCart, onEdit, onDelete, isAdmin }) => {
  const isOutOfStock = product.stock === 0;

  return (
    <div className="product-card bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
          <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
            {product.category}
          </span>
        </div>
        <p className="text-gray-600 text-sm mb-3">{product.description}</p>
        <div className="flex justify-between items-center mb-3">
          <span className="text-2xl font-bold text-green-600">
             ₱{product.price.toFixed(2)}
          </span>
          <span className={`text-sm ${isOutOfStock ? 'text-red-500' : 'text-gray-500'}`}>
            Stock: {product.stock}
          </span>
        </div>
        <div className="flex gap-2">
          {!isAdmin && (
            <button
              onClick={(e) => onAddToCart(product, e)}
              disabled={isOutOfStock}
              className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
                isOutOfStock
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
            </button>
          )}
          {isAdmin && (
            <>
              <button
                onClick={() => onEdit(product)}
                className="flex-1 bg-yellow-500 text-white py-2 px-4 rounded-md font-medium hover:bg-yellow-600 transition-colors"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(product.id)}
                className="flex-1 bg-red-500 text-white py-2 px-4 rounded-md font-medium hover:bg-red-600 transition-colors"
              >
                Delete
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
