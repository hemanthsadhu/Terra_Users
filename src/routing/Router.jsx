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
import ReturnPolicy from "../components/ReturnPolicy";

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
              <div className="p-6">
                <h1 className="text-2xl font-bold">My Bookings</h1>
              </div>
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
    path: "*",
    element: <ErrorBoundary />
  }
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
            // ✅ ADD CHECKOUT ROUTE
            {
                path: "checkout",
                element: (
                    <ProtectedRoute requiredRole="CUSTOMER">
                        <CheckoutPage />
                    </ProtectedRoute>
                )
            },
            // ✅ ADD ORDER CONFIRMATION ROUTE
            {
                path: "order-confirmation/:orderId",
                element: (
                    <ProtectedRoute requiredRole="CUSTOMER">
                        <OrderConfirmationPage />
                    </ProtectedRoute>
                )
            },
            // ✅ ADD ORDER DETAILS ROUTE
            {
                path: "orders/:orderId",
                element: (
                    <ProtectedRoute requiredRole="CUSTOMER">
                        <OrderDetailsPage />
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
                        element: <div className="p-6"><h1 className="text-2xl font-bold">My Bookings</h1></div>,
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
        path: "/return-policy",
        element: <ReturnPolicy />
    },
    {
        path: "*",
        element: <ErrorBoundary />
    }
]);

export default router;
