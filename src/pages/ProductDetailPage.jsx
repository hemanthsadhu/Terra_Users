// src/pages/ProductDetailPage.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { FaHeart, FaShippingFast, FaTruck, FaStar } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import RelatedProducts from '../components/RelatedProducts';
import reviewService from '../services/reviewService';
import wishlistService from '../services/wishlistService';
import recentlyViewedService from '../services/recentlyViewedService';
import Popup from './Popup';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

function StarInput({ value, onChange }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => onChange(n)}
          className={n <= value ? 'text-yellow-400' : 'text-gray-300'}
        >
          <FaStar />
        </button>
      ))}
    </div>
  );
}

function ProductDetailPage() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();

  const params = new URLSearchParams(location.search);
  const orderIdFromQuery = params.get('orderId');

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [addingToCart, setAddingToCart] = useState(false);
  const [productInCart, setProductInCart] = useState(false);

  // reviews/rating state
  const [reviews, setReviews] = useState([]);
  const [avgRating, setAvgRating] = useState(0);
  const [myReview, setMyReview] = useState(null);
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(0);
  const [submittingReview, setSubmittingReview] = useState(false);

  // wishlist state
  const [inWishlist, setInWishlist] = useState(false);
  const [updatingWishlist, setUpdatingWishlist] = useState(false);

  //Popups
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [popupType, setPopupType] = useState("success");
  const [confirmAction, setConfirmAction] = useState(null);



  useEffect(() => {
    if (productId) {
      fetchProductDetail();
      fetchRatingAndReviews();
    }
  }, [productId, isAuthenticated]);

  // Track recently viewed when product loads and user is logged in
  useEffect(() => {
    const trackView = async () => {
      if (!isAuthenticated || !productId) return;
      try {
        await recentlyViewedService.trackView(productId);
      } catch (e) {
        // non-blocking
        console.error('Failed to track view', e);
      }
    };
    trackView();
  }, [productId, isAuthenticated]);

  const fetchProductDetail = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(`${BASE_URL}/api/search/products/${productId}`);
      const result = await response.json();

      if (result.success && result.data) {
        setProduct(result.data);
        setSelectedImage(result.data.primaryImage);
        setInWishlist(!!result.data.inWishlist); // if backend sends this flag
      } else {
        throw new Error(result.message || 'Product not found');
      }
    } catch (err) {
      console.error('Error:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchRatingAndReviews = async () => {
    try {
      const [ratingRes, reviewsRes] = await Promise.all([
        reviewService.getProductRating(productId),
        reviewService.getProductReviews(productId)
      ]);

      if (ratingRes.success) {
        setAvgRating(parseFloat(ratingRes.data || 0));
      }

      if (reviewsRes.success) {
        const list = reviewsRes.data || [];
        setReviews(list);

        if (isAuthenticated) {
          const mine = list.find((r) => r.canEdit === true);
          if (mine) {
            setMyReview(mine);
            setReviewRating(mine.rating);
            setReviewText(mine.reviewText || '');
          } else {
            setMyReview(null);
            setReviewRating(0);
            setReviewText('');
          }
        } else {
          setMyReview(null);
          setReviewRating(0);
          setReviewText('');
        }
      }
    } catch (e) {
      console.error('Error loading rating/reviews', e);
    }
  };

  const handleQuantityChange = (type) => {
    if (type === 'increase') {
      setQuantity((prev) => prev + 1);
    } else if (type === 'decrease' && quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const calculateDiscountPercentage = () => {
    if (!product?.discountPrice || !product?.price) return 0;
    const discount = ((product.price - product.discountPrice) / product.price) * 100;
    return Math.round(discount);
  };

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      setPopupMessage("Please login to add items to cart.");
      setPopupType("confirm");
      setConfirmAction(() => async () => {
        await navigate("/login");
      })
      setShowPopup(true);
      // navigate("/login");
      return;
    }

    try {
      setAddingToCart(true);
      await addToCart(product.id, quantity);
      
      // setProductInCart(true);
      // Success Popup
      setPopupMessage("Product added to cart!");
      setPopupType("success");
      setShowPopup(true);

    } catch (error) {
      console.error("Error adding to cart:", error);

      // Error Popup
      setPopupMessage("Failed to add to cart. Please try again.");
      setPopupType("error");
      setShowPopup(true);

    } finally {
      setAddingToCart(false);
    }
  };


  const handleBuyNow = async () => {
    if (!isAuthenticated) {
      // alert('Please login to proceed');
      setPopupMessage("Please login to proceed");
      setPopupType("confirm");
      setConfirmAction(() => async () => {
        console.log("Navgating to login..")
        await navigate('/login');
      })
      setShowPopup(true);
      return;
    }

    try {
      // console.log("add - to -cart")
      // console.log(productInCart)
      // if (productInCart) {
        // navigate('/cart');
      // } else {
        setAddingToCart(true);
        await addToCart(product.id, quantity);
        // setProductInCart(true);
        navigate('/cart');
      // }
    } catch (error) {
      console.error('Error:', error);
      setPopupMessage("Failed to proceed. Please try again.");
      setPopupType("error");
      setShowPopup(true);
    } finally {
      setAddingToCart(false);
    }
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      // alert('Please login to review');
      // navigate('/login');
      setPopupMessage("Please login to review.");
      setPopupType("confirm");
      setConfirmAction(() => async () => {
        await navigate("/login");
      })
      setShowPopup(true);
      return;
    }
    if (!reviewRating) {
      // alert('Please select a rating');
      setPopupMessage("Please select a rating.");
      setPopupType("error");
      setShowPopup(true);
      return;
    }

    const orderId = orderIdFromQuery;
    if (!orderId && !myReview) {
      // alert('You can only review after purchasing this product (open it from your order).');
      setPopupMessage("You can only review after purchasing this product (open it from your order).");
      setPopupType("error");
      setShowPopup(true);
      return;
    }

    try {
      setSubmittingReview(true);

      if (myReview) {
        const res = await reviewService.updateReview(myReview.id, {
          rating: reviewRating,
          reviewText
        });
        if (res.success) {
          // alert('Review updated');
          setPopupMessage("Review updated");
          setPopupType("success");
          setShowPopup(true);
        }
      } else {
        const res = await reviewService.createReview({
          productId: product.id,
          orderId: Number(orderId),
          rating: reviewRating,
          reviewText
        });
        if (res.success) {
          // alert('Review created');
          setPopupMessage("Review created");
          setPopupType("success");
          setShowPopup(true);
        }
      }

      await fetchRatingAndReviews();
    } catch (err) {
      console.error(err);
      // alert(err.message || 'Failed to submit review');
      setPopupMessage(err.message || 'Failed to submit review');
      setPopupType("error");
      setShowPopup(true);
    } finally {
      setSubmittingReview(false);
    }
  };

  const handleToggleWishlist = async () => {
    if (!isAuthenticated) {
      // alert('Please login to use wishlist');
      setPopupMessage("Please login to use wishlist");
      setPopupType("confirm");
      setConfirmAction(() => async () => {
        await navigate("/login");
      })
      setShowPopup(true);
      return;
    }
    if (!product) return;

    try {
      setUpdatingWishlist(true);
      if (inWishlist) {
        await wishlistService.removeFromWishlist(product.id);
        setInWishlist(false);
      } else {
        await wishlistService.addToWishlist(product.id);
        setInWishlist(true);
      }
    } catch (err) {
      console.error('Wishlist error:', err);
      // error Popup
      setPopupMessage(err.message);
      setPopupType("error");
      setShowPopup(true);
    } finally {
      setUpdatingWishlist(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-600"></div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Product Not Found</h2>
        <button
          onClick={() => navigate('/products')}
          className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
        >
          Browse Products
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Product Detail Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Left: Image Gallery */}
          <div className="space-y-4">
            <div className="bg-gray-100 rounded-lg overflow-hidden aspect-square">
              <img
                src={selectedImage || product.primaryImage || '/placeholder-product.png'}
                alt={product.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = '/placeholder-product.png';
                }}
              />
            </div>

            {product.images && product.images.length > 0 && (
              <div className="flex gap-2 overflow-x-auto">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(image)}
                    className={`shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 ${selectedImage === image ? 'border-green-600' : 'border-gray-200'
                      }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = '/placeholder-product.png';
                      }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product Info */}
          <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>

            <div className="text-gray-600">
              <p className="font-semibold mb-2">Description:</p>
              <p className="leading-relaxed">{product.description}</p>
              {product.detailedDescription && (
                <button className="text-green-600 hover:underline mt-2">
                  ...read more
                </button>
              )}
            </div>

            <div className="border-t border-b border-gray-200 py-4">
              <div className="flex items-center gap-4 mb-2">
                <span className="text-3xl font-bold text-green-600">
                  ₹{product.effectivePrice || product.price}
                </span>
                {product.discountPrice && (
                  <>
                    <span className="text-xl text-gray-400 line-through">
                      ₹{product.price}
                    </span>
                    <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full font-bold text-sm">
                      {calculateDiscountPercentage()}% Off
                    </span>
                  </>
                )}
              </div>
              {product.discountPrice && (
                <p className="text-sm text-gray-500">
                  Original price:{' '}
                  <span className="line-through">₹{product.price}</span>
                </p>
              )}
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-700">
                <FaShippingFast className="text-green-600 text-xl" />
                <span className="font-semibold">You have got FREE SHIPPING</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <FaTruck className="text-green-600 text-xl" />
                <span>
                  Estimated Delivery:{' '}
                  <span className="font-semibold">
                    Monday 17 November - Tuesday 25 November
                  </span>
                </span>
              </div>
            </div>

            {/* Wishlist toggle */}
            <button
              onClick={handleToggleWishlist}
              disabled={updatingWishlist}
              className="flex items-center gap-2 text-gray-700 hover:text-red-500 transition-colors disabled:opacity-50"
            >
              <FaHeart
                className={`text-xl ${inWishlist ? 'text-red-500 fill-red-500' : 'text-gray-700'
                  }`}
              />
              <span className="font-semibold">
                {inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
              </span>
            </button>
            <Popup
              show={showPopup}
              onClose={() => setShowPopup(false)}
              message={popupMessage}
              type={popupType}
              onConfirm={confirmAction}
            />


            <div className="flex items-center gap-4">
              <span className="font-semibold text-gray-700">Quantity</span>
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button
                  onClick={() => handleQuantityChange('decrease')}
                  className="px-4 py-2 hover:bg-gray-100 text-xl font-bold"
                  disabled={quantity <= 1}
                >
                  -
                </button>
                <span className="px-6 py-2 border-x border-gray-300 font-semibold">
                  {quantity}
                </span>
                <button
                  onClick={() => handleQuantityChange('increase')}
                  className="px-4 py-2 hover:bg-gray-100 text-xl font-bold"
                >
                  +
                </button>
              </div>
              <span
                className={`font-semibold ${product.isInStock ? 'text-green-600' : 'text-red-600'
                  }`}
              >
                {product.availabilityStatus ||
                  (product.isInStock ? 'In Stock' : 'Out of Stock')}
              </span>
            </div>

            <div className="space-y-3">
              <button
                onClick={handleAddToCart}
                disabled={!product.isInStock || addingToCart}
                className="w-full bg-white border-2 border-green-600 text-green-600 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {addingToCart ? 'Adding...' : 'Add to cart'}
              </button>
              <button
                onClick={handleBuyNow}
                disabled={!product.isInStock || addingToCart}
                className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {addingToCart ? 'Processing...' : 'Buy now'}
              </button>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mb-12">
          <div className="flex border-b border-gray-200 mb-6">
            <button
              onClick={() => setActiveTab('description')}
              className={`px-6 py-3 font-semibold ${activeTab === 'description'
                ? 'text-green-600 border-b-2 border-green-600'
                : 'text-gray-600 hover:text-gray-800'
                }`}
            >
              Description
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`px-6 py-3 font-semibold flex items-center gap-2 ${activeTab === 'reviews'
                ? 'text-green-600 border-b-2 border-green-600'
                : 'text-gray-600 hover:text-gray-800'
                }`}
            >
              Reviews
              <div className="flex items-center">
                <FaStar className="text-yellow-400 text-sm" />
                <FaStar className="text-yellow-400 text-sm" />
                <FaStar className="text-yellow-400 text-sm" />
                <FaStar className="text-gray-300 text-sm" />
                <FaStar className="text-gray-300 text-sm" />
                <span className="ml-1 text-sm">Avg</span>
              </div>
            </button>
          </div>

          <div className="bg-gray-50 rounded-lg p-6">
            {activeTab === 'description' ? (
              <div className="space-y-4">
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">
                    Key Features and Benefits
                  </h3>
                  {product.specifications ? (
                    <pre className="whitespace-pre-wrap text-gray-700">
                      {product.specifications}
                    </pre>
                  ) : (
                    <p className="text-gray-700">
                      {product.detailedDescription || product.description}
                    </p>
                  )}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">
                    How to care for your plant?
                  </h3>
                  <p className="text-gray-700">
                    {product.detailedDescription ||
                      'Care instructions not available.'}
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <span className="text-3xl font-bold text-gray-900">
                    {avgRating.toFixed(1)}
                  </span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <FaStar
                        key={n}
                        className={
                          n <= Math.round(avgRating)
                            ? 'text-yellow-400'
                            : 'text-gray-300'
                        }
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">
                    ({reviews.length} review{reviews.length !== 1 ? 's' : ''})
                  </span>
                </div>

                {isAuthenticated ? (
                  myReview || orderIdFromQuery ? (
                    <form
                      className="border rounded-lg p-4 space-y-3"
                      onSubmit={handleSubmitReview}
                    >
                      <h3 className="font-semibold text-gray-900">
                        {myReview ? 'Update your review' : 'Write a review'}
                      </h3>
                      <StarInput value={reviewRating} onChange={setReviewRating} />
                      <textarea
                        className="w-full border rounded p-2 text-sm"
                        rows={3}
                        placeholder="Share your experience..."
                        value={reviewText}
                        onChange={(e) => setReviewText(e.target.value)}
                      />
                      <button
                        type="submit"
                        disabled={submittingReview}
                        className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700 disabled:opacity-50"
                      >
                        {submittingReview
                          ? 'Submitting...'
                          : myReview
                            ? 'Update review'
                            : 'Submit review'}
                      </button>
                    </form>
                  ) : (
                    <p className="text-sm text-gray-600">
                      Open this product from your order to leave a review.
                    </p>
                  )
                ) : (
                  <p className="text-sm text-gray-600">
                    Please log in and purchase this product to leave a review.
                  </p>
                )}

                <div className="space-y-4">
                  {reviews.length === 0 && (
                    <p className="text-gray-600">No reviews yet.</p>
                  )}
                  {reviews.map((r) => (
                    <div
                      key={r.id}
                      className="border-b pb-3 last:border-b-0"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold text-gray-900">
                          {r.userName}
                        </span>
                        <div className="flex items-center gap-1 text-sm">
                          {[1, 2, 3, 4, 5].map((n) => (
                            <FaStar
                              key={n}
                              className={
                                n <= r.rating
                                  ? 'text-yellow-400'
                                  : 'text-gray-300'
                              }
                            />
                          ))}
                        </div>
                      </div>
                      {r.isVerifiedPurchase && (
                        <span className="inline-block text-xs text-green-700 bg-green-100 px-2 py-0.5 rounded-full mb-1">
                          Verified purchase
                        </span>
                      )}
                      {r.reviewText && (
                        <p className="text-sm text-gray-700">
                          {r.reviewText}
                        </p>
                      )}
                      <p className="text-xs text-gray-400 mt-1">
                        {r.createdAt
                          ? new Date(r.createdAt).toLocaleDateString('en-IN')
                          : ''}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <RelatedProducts
          currentProductId={product.id}
          category={product.category}
        />
      </div>
    </div>
  );
}

export default ProductDetailPage;
