import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import "./index.css";
import routes from "./routing/Router";

import { AuthProvider } from "./context/AuthContext";
import { ApiClientProvider } from "./context/AuthorizedFetch";
import { CartProvider } from "./context/CartContext"; // ✅ ADD THIS

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <CartProvider> {/* ✅ ADD THIS */}
        <ApiClientProvider>
          <RouterProvider router={routes} />
        </ApiClientProvider>
      </CartProvider> {/* ✅ ADD THIS */}
    </AuthProvider>
  </React.StrictMode>
);
