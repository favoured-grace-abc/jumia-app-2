// src/pages/OrderDetailPage.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router";
import { Button, Paper, Typography, Chip, Divider } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useAuth } from "../context/AuthContext";

function OrderDetailPage() {
  const { orderId } = useParams();
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate("/login", {
        state: { message: "Please login to view order details" },
      });
      return;
    }
    fetchOrder();
  }, [isAuthenticated, navigate, orderId, user]);

  const fetchOrder = () => {
    setLoading(true);
    try {
      const savedOrders = localStorage.getItem(`orders_${user?.id}`);
      if (savedOrders) {
        const orders = JSON.parse(savedOrders);
        const foundOrder = orders.find((o) => o.id === orderId);
        setOrder(foundOrder);
      } else {
        setOrder(null);
      }
    } catch (error) {
      console.error("Error fetching order:", error);
      setOrder(null);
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

  if (!order) {
    return (
      <div className="bg-white min-h-screen">
        <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:max-w-7xl lg:px-8 text-center">
          <Typography variant="h5" className="text-gray-700 mb-4">
            Order Not Found
          </Typography>
          <Link to="/orders">
            <Button variant="contained" color="primary">
              Back to Orders
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:max-w-4xl lg:px-8">
        <Link
          to="/orders"
          className="text-amber-500 hover:text-amber-600 flex items-center gap-1 mb-6"
        >
          <ArrowBackIcon /> Back to Orders
        </Link>

        <Paper className="p-6">
          <div className="flex justify-between items-start flex-wrap gap-4 mb-6">
            <div>
              <Typography variant="h5" className="font-bold text-gray-900">
                Order Details
              </Typography>
              <Typography variant="body2" className="text-gray-500 mt-1">
                Order #{order.orderNumber}
              </Typography>
              <Typography variant="body2" className="text-gray-500">
                Placed:{" "}
                {new Date(order.createdAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </Typography>
            </div>
            <Chip
              label={order.status || "Pending"}
              color={getStatusColor(order.status)}
            />
          </div>

          <Divider className="my-4" />

          <div className="mb-6">
            <Typography variant="h6" className="font-semibold mb-3">
              Shipping Information
            </Typography>
            <Typography variant="body2" className="text-gray-600">
              Shipping to: {order.shippingAddress || "Lagos, Nigeria"}
            </Typography>
            {order.shippingDetails && (
              <>
                <Typography variant="body2" className="text-gray-600">
                  {order.shippingDetails.fullName}
                </Typography>
                <Typography variant="body2" className="text-gray-600">
                  {order.shippingDetails.address}
                </Typography>
                <Typography variant="body2" className="text-gray-600">
                  {order.shippingDetails.city}, {order.shippingDetails.state}{" "}
                  {order.shippingDetails.zipCode}
                </Typography>
                <Typography variant="body2" className="text-gray-600">
                  Phone: {order.shippingDetails.phone}
                </Typography>
              </>
            )}
          </div>

          <Divider className="my-4" />

          <div>
            <Typography variant="h6" className="font-semibold mb-3">
              Order Items
            </Typography>
            <div className="space-y-4">
              {order.items?.map((item, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center border-b pb-3"
                >
                  <div className="flex gap-3">
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-16 h-16 object-contain bg-gray-50 rounded"
                      />
                    )}
                    <div>
                      <Typography variant="subtitle1" className="font-medium">
                        {item.title}
                      </Typography>
                      <Typography variant="body2" className="text-gray-500">
                        Qty: {item.quantity} × ${item.price?.toFixed(2)}
                      </Typography>
                    </div>
                  </div>
                  <Typography variant="subtitle1" className="font-bold">
                    ${(item.price * item.quantity).toFixed(2)}
                  </Typography>
                </div>
              ))}
            </div>
          </div>

          <Divider className="my-4" />

          <div className="flex justify-end">
            <div className="text-right">
              <Typography variant="body2" className="text-gray-500">
                Subtotal: $
                {order.subtotal?.toFixed(2) ||
                  (order.total - 5.99 - order.total * 0.1).toFixed(2)}
              </Typography>
              <Typography variant="body2" className="text-gray-500">
                Shipping: ${order.shippingCost?.toFixed(2) || "5.99"}
              </Typography>
              <Typography variant="body2" className="text-gray-500">
                Tax: ${order.tax?.toFixed(2) || (order.total * 0.1).toFixed(2)}
              </Typography>
              <Typography
                variant="h6"
                className="font-bold text-amber-500 mt-2"
              >
                Total: ${order.total?.toFixed(2)}
              </Typography>
            </div>
          </div>
        </Paper>
      </div>
    </div>
  );
}

export default OrderDetailPage;
