// services/orderService.js
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const orderService = {
  // Initiate order - stage 1
  async initiateOrder(orderData) {
    try {
      const response = await fetch(`${API_BASE_URL}/orders/initiate`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          stage: "start",
          ...orderData,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to initiate order");
      }

      const data = await response.json();
      return { success: true, data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Confirm order - stage 2
  async confirmOrder(orderId) {
    try {
      const response = await fetch(`${API_BASE_URL}/orders/confirm`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          stage: "confirm",
          orderId: orderId,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to confirm order");
      }

      const data = await response.json();
      return { success: true, data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Get order status
  async getOrderStatus(orderId) {
    try {
      const response = await fetch(`${API_BASE_URL}/orders/${orderId}`);
      if (!response.ok) {
        throw new Error("Failed to get order status");
      }
      const data = await response.json();
      return { success: true, data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },
};
