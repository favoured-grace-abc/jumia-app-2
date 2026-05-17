import React from "react";
import { useLocation } from "react-router";

function AddToCart() {
  const location = useLocation();
  const user = location.state?.user;

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-6">Shopping Cart</h2>
      {user ? (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
          Welcome! You are logged in.
          <p className="text-sm mt-1">Token: {user.token}</p>
        </div>
      ) : (
        <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded mb-4">
          Please login to add items to your cart.
        </div>
      )}
      <div className="border rounded-lg p-6">
        <p className="text-gray-600">Your cart is empty.</p>
      </div>
    </div>
  );
}

export default AddToCart;
