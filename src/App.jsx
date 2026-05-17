// App.jsx
import RootLayout from "./layouts/RootLayout";
import { Routes, Route } from "react-router";
import HomePage from "./pages/HomePage";
import ProductPage from "./pages/ProductPage";
import ProductDetails from "./pages/ProductDetails";
import LoginPage from "./pages/LoginPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import PaymentPage from "./pages/PaymentPage";
import OrderConfirmationPage from "./pages/OrderConfirmationPage";
import OrdersPage from "./pages/OrdersPage";
import OrderDetailsPage from "./pages/OrderDetailPage";
import OrderDetailPage from "./pages/OrderDetailPage";
import ModalComponent from "./components/ModalComponent";
import ErrorBoundary from "./components/ErrorBoundary";

function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="products" element={<ProductPage />} />
        <Route path="products/:id" element={<ProductDetails />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="checkout" element={<CheckoutPage />} />
        <Route path="payment/:orderId" element={<PaymentPage />} />
        <Route
          path="order-confirmation/:orderId"
          element={<OrderConfirmationPage />}
        />
        <Route path="orders" element={<OrdersPage />} />
        <Route path="orders/:orderId" element={<OrderDetailPage />} />
        <Route path="order/:orderId" element={<OrderDetailsPage />} />
        <Route path="modalcomponent" element={<ModalComponent />} />
        <Route
          path="products"
          element={
            <ErrorBoundary>
              <ProductPage />
            </ErrorBoundary>
          }
        />
      </Route>
    </Routes>
  );
}

export default App;
