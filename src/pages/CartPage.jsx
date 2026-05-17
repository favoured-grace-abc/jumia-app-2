import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router";
import {
  Button,
  IconButton,
  Stack,
  Paper,
  Typography,
  Divider,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import RemoveIcon from "@mui/icons-material/Remove";
import AddIcon from "@mui/icons-material/Add";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import ModalComponent from "../components/ModalComponent";

function CartPage() {
  const { isAuthenticated, user } = useAuth();
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    getCartTotal,
    clearCart,
    getCartCount,
  } = useCart();
  const navigate = useNavigate();
  const [modal, setModal] = useState({ open: false, info: "" });

  const closeModal = () => {
    setModal({ ...modal, open: false });
  };

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate("/login", {
        state: { message: "Please login to view your cart" },
      });
    }
  }, [isAuthenticated, navigate]);

  const placeOrder = async () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const confirm = window.confirm("Proceed to checkout?");
    if (!confirm) return;

    try {
      const existingOrders = JSON.parse(
        localStorage.getItem(`orders_${user?.id}`) || "[]",
      );

      const subtotal = getCartTotal();
      const shippingCost = 5.99;
      const tax = subtotal * 0.1;
      const total = subtotal + shippingCost + tax;

      const newOrder = {
        id: `ORD-${Date.now()}`,
        orderNumber: `ORD-${Date.now()}`,
        userId: user?.id,
        userEmail: user?.email,
        items: cartItems.map((item) => ({
          id: item.id,
          title: item.title,
          price: item.price,
          quantity: item.quantity,
          image: item.image,
        })),
        subtotal: subtotal,
        shippingCost: shippingCost,
        tax: tax,
        total: total,
        status: "pending",
        stage: "initiated",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        shippingAddress: "Lagos, Nigeria",
      };

      existingOrders.unshift(newOrder);
      localStorage.setItem(
        `orders_${user?.id}`,
        JSON.stringify(existingOrders),
      );

      clearCart();

      setModal({ open: true, info: "Order placed successfully!" });
      setTimeout(() => {
        navigate("/orders");
      }, 2000);
    } catch (error) {
      console.error("Error placing order:", error);
      alert("Could not place order. Try again.");
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="bg-white min-h-screen">
        <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:max-w-7xl lg:px-8 text-center">
          <div className="mb-4 text-left">
            <Link
              to="/products"
              className="text-amber-500 hover:text-amber-600 flex items-center gap-1"
            >
              <ArrowBackIcon /> Continue Shopping
            </Link>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            Your Cart
          </h2>
          <p className="text-gray-500 mt-8">Your cart is empty.</p>
          <Link to="/products">
            <Button
              variant="contained"
              sx={{
                mt: 2,
                bgcolor: "#f59e0b",
                "&:hover": { bgcolor: "#d97706" },
              }}
            >
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:max-w-7xl lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            Your Cart ({getCartCount()} items)
          </h2>
          <Link
            to="/products"
            className="text-amber-500 hover:text-amber-600 flex items-center gap-1"
          >
            <ArrowBackIcon fontSize="small" /> Continue Shopping
          </Link>
        </div>

        <div className="mt-8 flex flex-col lg:flex-row gap-8">
          {/* Cart Items */}
          <div className="lg:w-2/3 space-y-4">
            {cartItems.map((item) => (
              <Paper key={item.id} className="p-4">
                <div className="flex flex-col sm:flex-row gap-4 items-center">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-24 h-24 object-contain bg-gray-50 rounded-lg p-2"
                    onError={(e) => {
                      e.target.src =
                        "https://via.placeholder.com/100?text=Product";
                    }}
                  />
                  <div className="flex-1">
                    <Typography variant="subtitle1" className="font-semibold">
                      {item.title?.length > 50
                        ? item.title.substring(0, 50) + "..."
                        : item.title}
                    </Typography>
                    <Typography
                      variant="h6"
                      className="text-amber-500 font-bold"
                    >
                      ${item.price?.toFixed(2)}
                    </Typography>
                  </div>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <IconButton
                      size="small"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      <RemoveIcon />
                    </IconButton>
                    <Typography className="w-8 text-center">
                      {item.quantity}
                    </Typography>
                    <IconButton
                      size="small"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      <AddIcon />
                    </IconButton>
                  </Stack>
                  <Typography
                    variant="h6"
                    className="font-bold min-w-[80px] text-right"
                  >
                    ${(item.price * item.quantity).toFixed(2)}
                  </Typography>
                  <IconButton
                    onClick={() => removeFromCart(item.id)}
                    color="error"
                  >
                    <DeleteIcon />
                  </IconButton>
                </div>
              </Paper>
            ))}
          </div>

          <div className="lg:w-1/3">
            <Paper className="p-6 sticky top-24">
              <Typography variant="h6" className="font-bold mb-4">
                Order Summary
              </Typography>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between">
                  <span>Subtotal ({getCartCount()} items)</span>
                  <span>${getCartTotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>$5.99</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax (10%)</span>
                  <span>${(getCartTotal() * 0.1).toFixed(2)}</span>
                </div>
              </div>

              <Divider className="my-3" />

              <div className="flex justify-between mb-4">
                <Typography variant="h6" className="font-bold">
                  Total
                </Typography>
                <Typography variant="h6" className="font-bold text-amber-500">
                  ${(getCartTotal() + 5.99 + getCartTotal() * 0.1).toFixed(2)}
                </Typography>
              </div>

              <Button
                onClick={placeOrder}
                variant="contained"
                fullWidth
                size="large"
                sx={{
                  bgcolor: "#f59e0b",
                  "&:hover": { bgcolor: "#d97706" },
                  mb: 2,
                }}
              >
                Proceed to Checkout
              </Button>

              <Button
                onClick={clearCart}
                variant="outlined"
                fullWidth
                color="error"
              >
                Clear Cart
              </Button>
            </Paper>
          </div>
        </div>
      </div>

      <ModalComponent
        isOpen={modal.open}
        onClose={closeModal}
        title="Success"
        size="sm"
      >
        <div className="text-center py-4">
          <p className="text-green-600">{modal.info}</p>
        </div>
      </ModalComponent>
    </div>
  );
}

export default CartPage;
