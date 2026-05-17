// src/pages/OrdersPage.jsx
import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router";
import { Button, Paper, Typography, Chip } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useAuth } from "../context/AuthContext";

function OrdersPage() {
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate("/login", {
        state: { message: "Please login to view your orders" },
      });
      return;
    }
    fetchOrders();
  }, [isAuthenticated, navigate, user]);

  const fetchOrders = () => {
    setLoading(true);
    try {
      const savedOrders = localStorage.getItem(`orders_${user?.id}`);
      if (savedOrders) {
        setOrders(JSON.parse(savedOrders));
      } else {
        setOrders([]);
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "pending":
        return "warning";
      case "processing":
        return "info";
      case "shipped":
        return "primary";
      case "delivered":
        return "success";
      case "cancelled":
        return "error";
      default:
        return "default";
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500"></div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:max-w-7xl lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            Your Orders
          </h2>
          <Link
            to="/"
            className="text-amber-500 hover:text-amber-600 flex items-center gap-1"
          >
            <ArrowBackIcon /> Back to Home
          </Link>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 mt-8">
              You haven't placed any orders yet.
            </p>
            <Link to="/products">
              <Button
                variant="contained"
                sx={{
                  mt: 2,
                  bgcolor: "#f59e0b",
                  "&:hover": { bgcolor: "#d97706" },
                }}
              >
                Start Shopping
              </Button>
            </Link>
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {orders.map((order) => (
              <Paper key={order.id} className="p-4">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <Typography variant="subtitle1" className="font-medium">
                      Order #{order.orderNumber}
                    </Typography>
                    <Typography variant="body2" className="text-gray-500">
                      {new Date(order.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </Typography>
                    <div className="mt-1">
                      <Chip
                        label={order.status || "Pending"}
                        color={getStatusColor(order.status)}
                        size="small"
                      />
                    </div>
                  </div>
                  <div className="text-right">
                    <Typography
                      variant="h6"
                      className="font-bold text-amber-500"
                    >
                      ${(order.total || 0).toFixed(2)}
                    </Typography>
                    <Link to={`/orders/${order.id}`}>
                      <Button variant="outlined" size="small" sx={{ mt: 1 }}>
                        View Details
                      </Button>
                    </Link>
                  </div>
                </div>
              </Paper>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default OrdersPage;
