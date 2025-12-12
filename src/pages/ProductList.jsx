import React, { useState, useEffect } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import { FaFilter, FaStar } from "react-icons/fa";

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

function ProductList() {
  // ------------------ STATE ------------------
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [originalProducts, setOriginalProducts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);

  // Filters
  const [priceRange, setPriceRange] = useState({ min: "", max: "" });
  const [sortBy, setSortBy] = useState("");

  const category = searchParams.get("category");
  const searchQuery = searchParams.get("search");
  const pageSize = 12;

  useEffect(() => {
    if (priceRange.min && priceRange.max) {
      fetchProductsByPrice();
    } else {
      fetchProducts();
    }
  }, [category, searchQuery, currentPage]);

  useEffect(() => {
    if (priceRange.min === "" && priceRange.max === "") {
      fetchProducts(); // reload default data
    }
  }, [priceRange]);


  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);

      let url = "";

      if (searchQuery) {
        url = `${BASE_URL}/api/search/products?query=${encodeURIComponent(
          searchQuery
        )}&page=${currentPage}&size=${pageSize}`;
      } else if (category) {
        url = `${BASE_URL}/api/search/category?category=${category}&page=${currentPage}&size=${pageSize}`;
      } else {
        url = `${BASE_URL}/api/products/featured?page=${currentPage}&size=${pageSize}`;
      }

      const response = await fetch(url);
      const result = await response.json();

      if (result.success) {
        const data = result.data;

        setProducts(data.content || []);
        setOriginalProducts(data.content || []);
        setTotalPages(data.totalPages || 0);
        setTotalElements(data.totalElements || 0);
      } else {
        throw new Error(result.message || "Failed to fetch products");
      }
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handlePriceFilter = () => {
    if (priceRange.min && priceRange.max) {
      setCurrentPage(0);
      fetchProductsByPrice();
    }
  };

  const fetchProductsByPrice = async () => {
    try {
      setLoading(true);
      setError(null);

      const url = `${BASE_URL}/api/search/price-range?minPrice=${priceRange.min
        }&maxPrice=${priceRange.max}&page=${currentPage}&size=${pageSize}`;

      const response = await fetch(url);
      const result = await response.json();

      if (result.success) {
        const data = result.data;

        setProducts(data.content || []);
        setOriginalProducts(data.content || []);
        setTotalPages(data.totalPages || 0);
        setTotalElements(data.totalElements || 0);
      }
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!sortBy) {
      setProducts(originalProducts);
      return;
    }

    let sorted = [...products];

    if (sortBy === "price_low") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price_high") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === "name") {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "rating") {
      sorted.sort((a, b) => b.rating - a.rating);
    }

    setProducts(sorted);
  }, [sortBy, sortBy, priceRange]);

  const handlePageChange = (newPage) => {
    if (newPage >= 0 && newPage < totalPages) {
      setCurrentPage(newPage);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };
  
  const clearFilters = () => {
    setPriceRange({ min: "", max: "" });
    setSortBy("");
    setCurrentPage(0);
    navigate("/products");
    console.log("cleared..")
  };

  const getPageTitle = () => {
    if (searchQuery) return `Search Results for "${searchQuery}"`;
    if (category) return `${category.charAt(0) + category.slice(1).toLowerCase()} Products`;
    return 'All Products';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Something went wrong</h2>
        <p className="text-gray-600 mb-4">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{getPageTitle()}</h1>
          <p className="text-gray-600">
            {totalElements} {totalElements === 1 ? 'product' : 'products'} found
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar Filters */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <FaFilter className="text-green-600" />
                  Filters
                </h2>
                {(category || searchQuery || priceRange.min || priceRange.max) && (
                  <button
                    onClick={clearFilters}
                    className="text-sm text-red-600 hover:underline"
                  >
                    Clear All
                  </button>
                )}
              </div>

              {/* Price Range Filter */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-800 mb-3">Price Range</h3>
                <div className="space-y-3">
                  <input
                    type="number"
                    placeholder="Min Price"
                    value={priceRange.min}
                    onChange={(e) => setPriceRange({ ...priceRange, min: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                  <input
                    type="number"
                    placeholder="Max Price"
                    value={priceRange.max}
                    onChange={(e) => setPriceRange({ ...priceRange, max: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                  <button
                    onClick={handlePriceFilter}
                    disabled={!priceRange.min || !priceRange.max}
                    className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Apply
                  </button>
                </div>
              </div>

              {/* Sort By */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-800 mb-3">Sort By</h3>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="">Default</option>
                  <option value="price_low">Price: Low to High</option>
                  <option value="price_high">Price: High to Low</option>
                  <option value="name">Name: A to Z</option>
                  <option value="rating">Rating</option>
                </select>
              </div>

              {/* Category Info */}
              {category && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <p className="text-sm text-gray-700">
                    <span className="font-semibold">Category:</span>{' '}
                    {category.charAt(0) + category.slice(1).toLowerCase()}
                  </p>
                </div>
              )}
            </div>
          </aside>

          {/* Product Grid */}
          <main className="flex-1">
            {products.length === 0 ? (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <div className="text-6xl mb-4">🔍</div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">No Products Found</h2>
                <p className="text-gray-600 mb-6">
                  Try adjusting your filters or search query
                </p>
                <button
                  onClick={clearFilters}
                  className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <>
                {/* Product Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                  {products.map((product) => (
                    <Link
                      key={product.id}
                      to={`/products/${product.id}`}
                      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all transform hover:-translate-y-1 group"
                    >
                      {/* Product Image */}
                      <div className="aspect-square bg-gray-100 relative overflow-hidden">
                        <img
                          src={product.primaryImage || '/placeholder-product.png'}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          onError={(e) => {
                            e.target.src = '/placeholder-product.png';
                          }}
                        />
                        {/* Discount Badge */}
                        {product.discountPercentage > 0 && (
                          <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                            {product.discountPercentage}% OFF
                          </div>
                        )}
                        {/* Stock Badge */}
                        {!product.isInStock && (
                          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                            <span className="bg-red-600 text-white px-4 py-2 rounded-lg font-bold">
                              Out of Stock
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Product Info */}
                      <div className="p-4">
                        {/* Product Name */}
                        <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2 group-hover:text-green-600 transition-colors">
                          {product.name}
                        </h3>

                        {/* Rating */}
                        {product.rating > 0 && (
                          <div className="flex items-center gap-2 mb-2">
                            <div className="flex items-center">
                              {[...Array(5)].map((_, i) => (
                                <FaStar
                                  key={i}
                                  className={`text-sm ${i < Math.floor(product.rating)
                                    ? 'text-yellow-400'
                                    : 'text-gray-300'
                                    }`}
                                />
                              ))}
                            </div>
                            <span className="text-xs text-gray-500">
                              ({product.reviewCount || 0})
                            </span>
                          </div>
                        )}

                        {/* Store Name */}
                        <p className="text-xs text-gray-500 mb-2">
                          by {product.retailerStoreName}
                        </p>

                        {/* Price Section */}
                        <div className="flex flex-col gap-1 mb-2">
                          <div className="flex items-center gap-2">
                            <span className="text-green-600 font-bold text-xl">
                              ₹{product.effectivePrice || product.price}
                            </span>
                            {product.discountPrice && (
                              <span className="text-gray-400 line-through text-sm">
                                ₹{product.price}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Stock Status */}
                        {product.isInStock ? (
                          <span className="inline-block text-xs text-green-600 font-semibold bg-green-50 px-2 py-1 rounded">
                            ✓ In Stock
                          </span>
                        ) : (
                          <span className="inline-block text-xs text-red-600 font-semibold bg-red-50 px-2 py-1 rounded">
                            Out of Stock
                          </span>
                        )}
                      </div>
                    </Link>
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2 mb-8">
                    <button
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 0}
                      className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Previous
                    </button>

                    <div className="flex gap-2">
                      {[...Array(totalPages)].map((_, index) => (
                        <button
                          key={index}
                          onClick={() => handlePageChange(index)}
                          className={`px-4 py-2 rounded-lg ${currentPage === index
                            ? 'bg-green-600 text-white'
                            : 'border border-gray-300 hover:bg-gray-50'
                            }`}
                        >
                          {index + 1}
                        </button>
                      ))}
                    </div>

                    <button
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages - 1}
                      className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Next
                    </button>
                  </div>
                )}

                {/* Results Info */}
                <div className="text-center text-gray-600 mb-8">
                  Showing {currentPage * pageSize + 1} - {Math.min((currentPage + 1) * pageSize, totalElements)} of {totalElements} products
                </div>
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

export default ProductList;
