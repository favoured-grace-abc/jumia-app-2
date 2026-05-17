// pages/OrderConfirmationPage.jsx
import React, { useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router";
import { useOrder } from "../context/OrderContext";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

function OrderConfirmationPage() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { getOrderById, orders } = useOrder();

  const order = getOrderById(orderId);

  useEffect(() => {
    if (!order && orders.length > 0) {
      navigate("/orders");
    }
  }, [order, orders, navigate]);

  if (!order) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500"></div>
      </div>
    );
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="bg-white rounded-lg shadow-lg p-8 text-center">
        <div className="mb-4 text-left">
          <Link
            to="/orders"
            className="text-amber-500 hover:text-amber-600 flex items-center gap-1"
          >
            <ArrowBackIcon /> Back to Orders
          </Link>
        </div>
        <CheckCircleIcon className="text-green-500 text-6xl mb-4" />
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          Order Confirmed!
        </h2>
        <p className="text-gray-600 mb-6">
          Thank you for your purchase. Your order has been confirmed.
        </p>

        <div className="bg-gray-50 rounded-lg p-6 mb-6 text-left">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-sm text-gray-500">Order Number</p>
              <p className="font-semibold">{order.orderNumber}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Order Date</p>
              <p className="font-semibold">{formatDate(order.createdAt)}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Payment Method</p>
              <p className="font-semibold capitalize">
                {order.paymentMethod?.replace("_", " ")}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Order Stage</p>
              <p className="font-semibold capitalize text-green-600">
                {order.stage === "confirm" ? "Confirmed ✓" : "Initiated"}
              </p>
            </div>
          </div>

          <div className="border-t pt-4">
            <p className="text-sm text-gray-500 mb-2">Shipping Address</p>
            <p className="text-sm">
              {order.shippingDetails?.fullName}
              <br />
              {order.shippingDetails?.address}
              <br />
              {order.shippingDetails?.city}, {order.shippingDetails?.state}{" "}
              {order.shippingDetails?.zipCode}
              <br />
              {order.shippingDetails?.country}
              <br />
              Phone: {order.shippingDetails?.phone}
            </p>
          </div>
        </div>

        <div className="flex gap-4 justify-center flex-wrap">
          <Link to="/orders">
            <button className="bg-amber-500 hover:bg-amber-600 text-white font-semibold py-2 px-6 rounded-lg">
              View My Orders
            </button>
          </Link>
          <Link to="/products">
            <button className="border border-amber-500 text-amber-500 hover:bg-amber-50 font-semibold py-2 px-6 rounded-lg">
              Continue Shopping
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default OrderConfirmationPage;
