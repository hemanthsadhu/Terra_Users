// src/router/index.jsx (or wherever your router is)
import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import AuthLayout from "../layouts/AuthLayout";
import ErrorBoundary from "../components/ErrorBoundary";
import LandingPage from "../pages/LandingPage";
import ProductList from "../pages/ProductList";
import ProductDetailPage from "../pages/ProductDetailPage";
import CartPage from "../pages/CartPage";
import CheckoutPage from "../pages/CheckoutPage";
import OrderConfirmationPage from "../pages/OrderConfirmationPage";
import OrderDetailsPage from "../pages/OrderDetailsPage";
import Login from "../auth/Login";
import Register from "../auth/Register";
import ForgetPassword from "../auth/ForgetPassword";
import Verification from "../auth/Verification";
import NewPassword from "../auth/NewPassword";
import ProtectedRoute from "../auth/ProtectedRoute";
import Userdashboard from "../modules/UserDashboard";
import MyOrder from "../components/MyOrder";
import MyPlant from "../components/MyPlant";
import Address from "../components/Address";
import AccountSettings from "../modules/AccountSettings";
import UserLayout from "../layouts/UserLayout";

// ✅ NEW imports
import WishlistPage from "../pages/WishlistPage";
import RecentlyViewedPage from "../pages/RecentlyViewedPage";
import ContactPopup from "../components/ContactPopup";
import Faq from "../components/Faq";
import PrivacyPolicy from "../components/PrivacyPolicy";
import ReturnPolicy from "../components/ReturnPolicy";
import WishlistNoLogin from "../components/WishlistNoLogin";
import CartNoLogin from "../components/CartNoLogin";

import BookingPage from "../bookings/BookingPage";
import MyProfile from "../modules/MyProfile";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorBoundary />,
    children: [
      {
        index: true,
        element: <LandingPage />
      },
      {
        path: "products",
        element: <ProductList />
      },
      {
        path: "products/:productId",
        element: <ProductDetailPage />
      },
      {
        path: "cart",
        element: (
          <ProtectedRoute requiredRole="CUSTOMER">
            <CartPage />
          </ProtectedRoute>
        )
      },
      {
        path: "checkout",
        element: (
          <ProtectedRoute requiredRole="CUSTOMER">
            <CheckoutPage />
          </ProtectedRoute>
        )
      },
      {
        path: "order-confirmation/:orderId",
        element: (
          <ProtectedRoute requiredRole="CUSTOMER">
            <OrderConfirmationPage />
          </ProtectedRoute>
        )
      },
      {
        path: "orders/:orderId",
        element: (
          <ProtectedRoute requiredRole="CUSTOMER">
            <OrderDetailsPage />
          </ProtectedRoute>
        )
      },

      // ✅ NEW: Wishlist route
      {
        path: "wishlist",
        element: (
          <ProtectedRoute requiredRole="CUSTOMER">
            <WishlistPage />
          </ProtectedRoute>
        )
      },

      // ✅ NEW: Recently viewed route
      {
        path: "recently-viewed",
        element: (
          <ProtectedRoute requiredRole="CUSTOMER">
            <RecentlyViewedPage />
          </ProtectedRoute>
        )
      },

      {
        path: "usersdashboard",
        element: (
          <ProtectedRoute requiredRole="CUSTOMER">
            <UserLayout />
          </ProtectedRoute>
        ),
        children: [
          {
            index: true,
            element: <Userdashboard />,
          },
          {
            path: "myorders",
            element: <MyOrder />,
          },
          {
            path: "myplants",
            element: <MyPlant />,
          },
          {
            path: "mybookings",
            element: (
             <BookingPage/>
            ),
          },
          {
            path: "address",
            element: <Address />,
          },
          {
            path: "accountsettings",
            element: <AccountSettings />,
          },
        ]
      },
    ]
  },
  {
    path: "/auth",
    element: <AuthLayout />,
    errorElement: <ErrorBoundary />,
    children: [
      {
        path: "login",
        element: <Login />
      },
      {
        path: "register",
        element: <Register />
      },
      {
        path: "forgotpassword",
        element: <ForgetPassword />
      },
      {
        path: "verification",
        element: <Verification />
      },
      {
        path: "newpassword",
        element: <NewPassword />
      },
    ]
  },
  {
    path: "/login",
    element: <AuthLayout />,
    errorElement: <ErrorBoundary />,
    children: [
      {
        index: true,
        element: <Login />
      }
    ]
  },
  {
    path: "/register",
    element: <AuthLayout />,
    errorElement: <ErrorBoundary />,
    children: [
      {
        index: true,
        element: <Register />
      }
    ]
  },
  {
    path: "/contact",
    element: <ContactPopup onClose={() => window.history.back()} />
  },
  {
    path: "/faq",
    element: <Faq/>
  },
  {
    path: "/privacy",
    element: <PrivacyPolicy/>
  },
  {
    path: "/return",
    element: <ReturnPolicy/>

  },
  
  {
    path: "*",
    element: <ErrorBoundary />
  },
  {
    path: "/wishlistNoLogin",
    element: <WishlistNoLogin/>
  },
  {
    path: "/cartNoLogin",
    element: <CartNoLogin/>
  },
  {
    path: "/profile",
    element: <MyProfile/>
  }

]);

export default router;
