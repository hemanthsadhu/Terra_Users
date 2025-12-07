import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

function FeaturedProducts({ productsPerPage }) {
    const [products, setProducts] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchProducts(currentPage);
    }, [currentPage]);

    const fetchProducts = async (page) => {
        try {
            setLoading(true);
            setError(null);

            const url = `${BASE_URL}/api/products/featured?page=${page - 1}&size=${productsPerPage}`;
            console.log("Fetching products:", url);

            const response = await fetch(url);
            const result = await response.json();
            console.log("Products Response:", result);

            if (result.success) {
                setProducts(result.data.content || []);
                // Calculate total pages
                const totalItems = result.data.totalElements || 0;
                setTotalPages(Math.ceil(totalItems / productsPerPage));
            } else {
                throw new Error(result.message || "Failed to fetch products");
            }
        } catch (err) {
            console.error("Error:", err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handlePageChange = (page) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-center py-12">
                <p className="text-red-600 mb-4">Failed to load products: {error}</p>
            </div>
        );
    }

    if (products.length === 0) {
        return (
            <div className="text-center py-12">
                <p className="text-gray-600">No products available</p>
            </div>
        );
    }

    return (
        <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.map((product) => (
                    <Link
                        key={product.id}
                        to={`/products/${product.id}`}
                        className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
                    >
                        <div className="aspect-square bg-gray-200">
                            <img
                                src={product.primaryImage || '/placeholder-product.png'}
                                alt={product.name}
                                className="w-full h-full object-cover"
                                onError={(e) => { e.target.src = '/placeholder-product.png'; }}
                            />
                        </div>
                        <div className="p-4">
                            <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2">{product.name}</h3>
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-xl font-bold text-green-600">₹{product.effectivePrice || product.price}</span>
                                {product.discountPercentage > 0 && (
                                    <span className="bg-red-100 text-red-600 text-xs font-bold px-2 py-1 rounded">{product.discountPercentage}% OFF</span>
                                )}
                            </div>
                            {product.isInStock ? (
                                <span className="text-xs text-green-600 font-semibold">✓ In Stock</span>
                            ) : (
                                <span className="text-xs text-red-600 font-semibold">Out of Stock</span>
                            )}
                        </div>
                    </Link>
                ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center items-center gap-4 mt-6">
                <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="px-4 py-2 border rounded-md disabled:opacity-40"
                >
                    Previous
                </button>

                {[...Array(totalPages)].map((_, index) => (
                    <button
                        key={index + 1}
                        onClick={() => handlePageChange(index + 1)}
                        className={`px-4 py-2 border rounded-md ${currentPage === index + 1 ? "bg-green-500 text-white" : "hover:bg-gray-200"}`}
                    >
                        {index + 1}
                    </button>
                ))}

                <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="px-4 py-2 border rounded-md disabled:opacity-40"
                >
                    Next
                </button>
            </div>
        </>
    );
}

export default FeaturedProducts;
