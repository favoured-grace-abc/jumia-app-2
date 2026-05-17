// context/OrderContext.jsx
import React, { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";
import { useCart } from "./CartContext";

const OrderContext = createContext();

export function useOrder() {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error("useOrder must be used within an OrderProvider");
  }
  return context;
}

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const { user, isAuthenticated } = useAuth();
  const { cartItems, getCartTotal, clearCart } = useCart();

  // Load orders from localStorage
  useEffect(() => {
    if (isAuthenticated && isAuthenticated() && user) {
      try {
        const savedOrders = localStorage.getItem(`orders_${user.id}`);
        if (savedOrders) {
          setOrders(JSON.parse(savedOrders));
        } else {
          setOrders([]);
        }
      } catch (error) {
        console.error("Error loading orders:", error);
        setOrders([]);
      }
    } else {
      setOrders([]);
    }
  }, [user, isAuthenticated]);

  // Save orders to localStorage
  useEffect(() => {
    if (isAuthenticated && isAuthenticated() && user && orders.length > 0) {
      try {
        localStorage.setItem(`orders_${user.id}`, JSON.stringify(orders));
      } catch (error) {
        console.error("Error saving orders:", error);
      }
    }
  }, [orders, user, isAuthenticated]);

  // Initiate order - Stage 1
  const initiateOrder = async (shippingDetails, paymentMethod) => {
    setLoading(true);

    try {
      const subtotal = getCartTotal();
      const shippingCost = 5.99;
      const tax = subtotal * 0.1;
      const total = subtotal + shippingCost + tax;

      const newOrder = {
        id: `ORD-${Date.now()}`,
        orderNumber: `ORD-${Date.now()}`,
        userId: user.id,
        userEmail: user.email,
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
        paymentMethod: paymentMethod,
        shippingDetails: shippingDetails,
        status: "pending",
        stage: "initiated",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      setOrders((prev) => [newOrder, ...prev]);

      return { success: true, orderId: newOrder.id };
    } catch (error) {
      console.error("Error initiating order:", error);
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  // Confirm order - Stage 2
  const confirmOrder = async (orderId) => {
    setLoading(true);

    try {
      setOrders((prev) =>
        prev.map((order) =>
          order.id === orderId
            ? {
                ...order,
                status: "confirmed",
                stage: "confirm",
                updatedAt: new Date().toISOString(),
              }
            : order,
        ),
      );

      // Clear the cart after successful order
      clearCart();

      return { success: true };
    } catch (error) {
      console.error("Error confirming order:", error);
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const getOrderById = (orderId) => {
    if (!orderId) return null;
    return orders.find((order) => order.id === orderId);
  };

  const getOrdersByStage = (stage) => {
    if (!stage) return [];
    return orders.filter((order) => order.stage === stage);
  };

  const cancelOrder = (orderId) => {
    try {
      setOrders((prev) =>
        prev.map((order) =>
          order.id === orderId &&
          (order.status === "pending" || order.status === "processing")
            ? {
                ...order,
                status: "cancelled",
                updatedAt: new Date().toISOString(),
              }
            : order,
        ),
      );
      return { success: true };
    } catch (error) {
      console.error("Error cancelling order:", error);
      return { success: false, error: error.message };
    }
  };

  const updateOrderStatus = (orderId, newStatus) => {
    try {
      setOrders((prev) =>
        prev.map((order) =>
          order.id === orderId
            ? {
                ...order,
                status: newStatus,
                updatedAt: new Date().toISOString(),
              }
            : order,
        ),
      );
      return { success: true };
    } catch (error) {
      console.error("Error updating order status:", error);
      return { success: false, error: error.message };
    }
  };

  const value = {
    orders,
    loading,
    initiateOrder,
    confirmOrder,
    getOrderById,
    getOrdersByStage,
    cancelOrder,
    updateOrderStatus,
  };

  return (
    <OrderContext.Provider value={value}>{children}</OrderContext.Provider>
  );
}
