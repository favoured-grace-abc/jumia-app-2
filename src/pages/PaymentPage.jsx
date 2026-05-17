// pages/PaymentPage.jsx
import React, { useState } from "react";
import { useParams, useNavigate, Link } from "react-router";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useOrder } from "../context/OrderContext";

function PaymentPage() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { confirmOrder, loading, getOrderById } = useOrder();
  const [processing, setProcessing] = useState(false);
  const [paymentDetails, setPaymentDetails] = useState({
    cardNumber: "",
    cardName: "",
    expiryDate: "",
    cvv: "",
  });

  const order = getOrderById(orderId);

  const handlePaymentChange = (e) => {
    setPaymentDetails({
      ...paymentDetails,
      [e.target.name]: e.target.value,
    });
  };

  const handleConfirmOrder = async () => {
    setProcessing(true);

    const result = await confirmOrder(orderId);

    setProcessing(false);

    if (result.success) {
      navigate(`/order-confirmation/${orderId}`);
    } else {
      alert("Failed to confirm order. Please try again.");
    }
  };

  if (!order) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <div className="mb-4 text-left">
          <Link
            to="/checkout"
            className="text-amber-500 hover:text-amber-600 flex items-center gap-1"
          >
            <ArrowBackIcon /> Back to Checkout
          </Link>
        </div>
        <h2 className="text-3xl font-bold text-gray-700 mb-4">
          Order Not Found
        </h2>
        <button
          onClick={() => navigate("/")}
          className="bg-amber-500 text-white px-6 py-2 rounded-lg"
        >
          Return to Home
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-amber-500 to-amber-600 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white">
                Complete Payment
              </h2>
              <p className="text-amber-100">Order #{order.orderNumber}</p>
            </div>
            <Link
              to="/checkout"
              className="text-white hover:text-amber-100 flex items-center gap-1"
            >
              <ArrowBackIcon /> Back
            </Link>
          </div>
        </div>

        <div className="p-6">
          <div className="mb-8 bg-gray-50 rounded-lg p-4">
            <h3 className="font-semibold mb-3">Order Summary</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>${order.subtotal?.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping:</span>
                <span>${order.shippingCost?.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax:</span>
                <span>${order.tax?.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-xl font-bold pt-2 border-t">
                <span>Total:</span>
                <span className="text-amber-500">
                  ${order.total?.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-xl font-semibold mb-4">Payment Details</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">
                  Card Number
                </label>
                <input
                  type="text"
                  name="cardNumber"
                  placeholder="1234 5678 9012 3456"
                  value={paymentDetails.cardNumber}
                  onChange={handlePaymentChange}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Cardholder Name
                </label>
                <input
                  type="text"
                  name="cardName"
                  placeholder="John Doe"
                  value={paymentDetails.cardName}
                  onChange={handlePaymentChange}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Expiry Date
                  </label>
                  <input
                    type="text"
                    name="expiryDate"
                    placeholder="MM/YY"
                    value={paymentDetails.expiryDate}
                    onChange={handlePaymentChange}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">CVV</label>
                  <input
                    type="text"
                    name="cvv"
                    placeholder="123"
                    value={paymentDetails.cvv}
                    onChange={handlePaymentChange}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={handleConfirmOrder}
            disabled={processing || loading}
            className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50"
          >
            {processing || loading ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Confirming Order...
              </div>
            ) : (
              `Confirm Order • $${order.total?.toFixed(2)}`
            )}
          </button>

          <p className="text-center text-sm text-gray-500 mt-4">
            By confirming your order, you agree to our Terms of Service
          </p>
        </div>
      </div>
    </div>
  );
}

export default PaymentPage;
