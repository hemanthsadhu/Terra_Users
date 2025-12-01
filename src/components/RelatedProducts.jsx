import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

function RelatedProducts({ currentProductId, category }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (category) {
      fetchRelatedProducts();
    }
  }, [category, currentProductId]);

  const fetchRelatedProducts = async () => {
    try {
      setLoading(true);

      // Fetch products from the same category
      const response = await fetch(
        `${BASE_URL}/api/search/category?category=${category}&page=0&size=8`
      );
      const result = await response.json();

      console.log('🔗 Related Products Response:', result);

      if (result.success && result.data.content) {
        // Filter out the current product
        const filtered = result.data.content.filter(p => p.id !== currentProductId);
        setProducts(filtered.slice(0, 8)); // Show max 8 related products
      }
    } catch (err) {
      console.error('❌ Error fetching related products:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="py-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Products</h2>
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
        </div>
      </div>
    );
  }

  if (products.length === 0) {
    return null;
  }

  return (
    <div className="py-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Products</h2>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {products.map((product) => (
          <Link
            key={product.id}
            to={`/products/${product.id}`}
            className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow group"
          >
            {/* Product Image */}
            <div className="aspect-square bg-gray-100 relative overflow-hidden">
              <img
                src={product.primaryImage || '/placeholder-product.png'}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                onError={(e) => {
                  e.target.src = '/placeholder-product.png';
                }}
              />
              {product.discountPercentage > 0 && (
                <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                  -{product.discountPercentage}%
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="p-3">
              <h3 className="font-semibold text-gray-800 text-sm mb-2 line-clamp-2 group-hover:text-green-600">
                {product.name}
              </h3>
              
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <span className="text-green-600 font-bold text-lg">
                    ₹{product.effectivePrice || product.price}
                  </span>
                  {product.discountPrice && (
                    <span className="text-gray-400 line-through text-sm">
                      ₹{product.price}
                    </span>
                  )}
                </div>
                
                {product.isInStock ? (
                  <span className="text-xs text-green-600 font-semibold">
                    ✓ In Stock
                  </span>
                ) : (
                  <span className="text-xs text-red-600 font-semibold">
                    Out of Stock
                  </span>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Help Banner */}
      <div className="mt-8 bg-gradient-to-r from-green-100 to-green-200 rounded-lg p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img 
            src="/expert-icon.png" 
            alt="Expert" 
            className="w-16 h-16 rounded-full"
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
          <div>
            <h3 className="text-xl font-bold text-gray-900">
              Need Help? Book a Pet or Plant or Aquarium Care Expert
            </h3>
            <p className="text-gray-600">Get professional advice for your pets and plants</p>
          </div>
        </div>
        <button className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 whitespace-nowrap">
          Book Now
        </button>
      </div>
    </div>
  );
}

export default RelatedProducts;
