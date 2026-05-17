import React, { useEffect, useState } from "react";
import CloseIcon from "@mui/icons-material/Close";

function ModalComponent({
  isOpen,
  onClose,
  title,
  children,
  size = "md",
  showCloseButton = true,
  closeOnOverlayClick = true,
  footer = null,
}) {
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsAnimating(true);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleClose = () => {
    setIsAnimating(false);
    setTimeout(() => {
      onClose();
    }, 200);
  };

  const handleOverlayClick = (e) => {
    if (closeOnOverlayClick && e.target === e.currentTarget) {
      handleClose();
    }
  };

  const sizeClasses = {
    sm: "max-w-md",
    md: "max-w-lg",
    lg: "max-w-2xl",
    xl: "max-w-4xl",
    full: "max-w-[90vw] w-full",
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-200 ${
        isAnimating ? "bg-black/50" : "bg-black/0"
      }`}
      onClick={handleOverlayClick}
    >
      <div
        className={`bg-white rounded-lg shadow-xl transform transition-all duration-200 w-full ${sizeClasses[size]} ${
          isAnimating ? "scale-100 opacity-100" : "scale-95 opacity-0"
        }`}
      >
        <div className="flex justify-between items-center px-6 py-4 border-b">
          <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
          {showCloseButton && (
            <button
              onClick={handleClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <CloseIcon />
            </button>
          )}
        </div>

        <div className="px-6 py-4 max-h-[70vh] overflow-y-auto">{children}</div>

        {footer && (
          <div className="px-6 py-4 border-t bg-gray-50 rounded-b-lg">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

export function ProductQuickViewModal({ isOpen, onClose, product }) {
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const handleAddToCart = () => {
    const cartProduct = {
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      quantity: quantity,
    };

    const existingCart = JSON.parse(localStorage.getItem("cart") || "[]");
    const existingItem = existingCart.find((item) => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      existingCart.push(cartProduct);
    }

    localStorage.setItem("cart", JSON.stringify(existingCart));
    window.dispatchEvent(new Event("storage"));
    onClose();
    alert("Added to cart!");
  };

  return (
    <ModalComponent
      isOpen={isOpen}
      onClose={onClose}
      title={product.title}
      size="lg"
    >
      <div className="flex flex-col md:flex-row gap-6">
        <div className="md:w-1/2">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-64 object-contain bg-gray-50 rounded-lg"
          />
        </div>
        <div className="md:w-1/2">
          <p className="text-gray-600 text-sm mb-2">{product.description}</p>
          <p className="text-3xl font-bold text-amber-500 mb-4">
            ${product.price}
          </p>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Quantity</label>
            <div className="flex items-center gap-3">
              <button
                onClick={() => quantity > 1 && setQuantity(quantity - 1)}
                className="w-8 h-8 border rounded-lg hover:bg-gray-100"
              >
                -
              </button>
              <span className="text-xl font-semibold min-w-[40px] text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-8 h-8 border rounded-lg hover:bg-gray-100"
              >
                +
              </button>
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 rounded-lg"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </ModalComponent>
  );
}

export function CartModal({
  isOpen,
  onClose,
  cartItems,
  updateQuantity,
  removeFromCart,
}) {
  const getTotal = () => {
    return cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0,
    );
  };

  return (
    <ModalComponent
      isOpen={isOpen}
      onClose={onClose}
      title="Shopping Cart"
      size="lg"
    >
      {cartItems.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-500">Your cart is empty</p>
        </div>
      ) : (
        <>
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {cartItems.map((item) => (
              <div key={item.id} className="flex gap-4 border-b pb-4">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-20 h-20 object-contain"
                />
                <div className="flex-1">
                  <h4 className="font-semibold">
                    {item.title.substring(0, 50)}
                  </h4>
                  <p className="text-amber-500 font-bold">${item.price}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <button
                      onClick={() =>
                        updateQuantity?.(item.id, item.quantity - 1)
                      }
                      className="w-6 h-6 border rounded"
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() =>
                        updateQuantity?.(item.id, item.quantity + 1)
                      }
                      className="w-6 h-6 border rounded"
                    >
                      +
                    </button>
                    <button
                      onClick={() => removeFromCart?.(item.id)}
                      className="text-red-500 text-sm ml-4"
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="border-t pt-4 mt-4">
            <div className="flex justify-between text-xl font-bold mb-4">
              <span>Total:</span>
              <span className="text-amber-500">${getTotal().toFixed(2)}</span>
            </div>
            <button className="w-full bg-amber-500 text-white py-3 rounded-lg">
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </ModalComponent>
  );
}

export function AuthModal({ isOpen, onClose, onLogin, onRegister }) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    username: "",
    role: "customer",
  });
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (isLogin) {
      if (onLogin) {
        onLogin(formData.email, formData.password);
      }
    } else {
      if (onRegister) {
        onRegister(formData);
      }
    }
  };

  const fillDemoCredentials = () => {
    setFormData({
      ...formData,
      email: "user@example.com",
      password: "pass1234",
      role: "customer",
    });
  };

  const fillAdminCredentials = () => {
    setFormData({
      ...formData,
      email: "ikay@example.com",
      password: "pass1234",
      role: "admin",
    });
  };

  return (
    <ModalComponent
      isOpen={isOpen}
      onClose={onClose}
      title={isLogin ? "Login" : "Sign Up"}
      size="sm"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="bg-red-100 text-red-700 p-2 rounded text-sm">
            {error}
          </div>
        )}

        {!isLogin && (
          <input
            type="text"
            placeholder="Username"
            value={formData.username}
            onChange={(e) =>
              setFormData({ ...formData, username: e.target.value })
            }
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500"
            required
          />
        )}

        <input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500"
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={formData.password}
          onChange={(e) =>
            setFormData({ ...formData, password: e.target.value })
          }
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500"
          required
        />

        {!isLogin && (
          <select
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500"
          >
            <option value="customer">Customer</option>
            <option value="admin">Admin</option>
          </select>
        )}

        <button
          type="submit"
          className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-2 rounded-lg"
        >
          {isLogin ? "Login" : "Create Account"}
        </button>
      </form>

      <div className="mt-4 text-center">
        <button
          onClick={() => setIsLogin(!isLogin)}
          className="text-amber-500 hover:underline text-sm"
        >
          {isLogin
            ? "Need an account? Sign up"
            : "Already have an account? Login"}
        </button>
      </div>

      {isLogin && (
        <div className="mt-4 space-y-2">
          <button
            onClick={fillDemoCredentials}
            className="w-full text-sm text-gray-600 hover:text-amber-500"
          >
            Use Demo Customer Account
          </button>
          <button
            onClick={fillAdminCredentials}
            className="w-full text-sm text-gray-600 hover:text-amber-500"
          >
            Use Admin Account
          </button>
        </div>
      )}
    </ModalComponent>
  );
}

export function ConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = "Confirm",
  cancelText = "Cancel",
}) {
  return (
    <ModalComponent
      isOpen={isOpen}
      onClose={onClose}
      title={title || "Confirm Action"}
      size="sm"
    >
      <p className="text-gray-600 mb-6">
        {message || "Are you sure you want to proceed?"}
      </p>
      <div className="flex gap-3">
        <button
          onClick={onConfirm}
          className="flex-1 bg-red-500 hover:bg-red-600 text-white font-semibold py-2 rounded-lg"
        >
          {confirmText}
        </button>
        <button
          onClick={onClose}
          className="flex-1 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold py-2 rounded-lg"
        >
          {cancelText}
        </button>
      </div>
    </ModalComponent>
  );
}

export function LoadingModal({ isOpen, message = "Processing..." }) {
  return (
    <ModalComponent
      isOpen={isOpen}
      onClose={() => {}}
      title=""
      showCloseButton={false}
      closeOnOverlayClick={false}
      size="sm"
    >
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500 mx-auto mb-4"></div>
        <p className="text-gray-600">{message}</p>
      </div>
    </ModalComponent>
  );
}

export function MessageModal({
  isOpen,
  onClose,
  title,
  message,
  type = "info",
}) {
  const getTypeStyles = () => {
    switch (type) {
      case "success":
        return "bg-green-100 text-green-700 border-green-300";
      case "error":
        return "bg-red-100 text-red-700 border-red-300";
      case "warning":
        return "bg-yellow-100 text-yellow-700 border-yellow-300";
      default:
        return "bg-blue-100 text-blue-700 border-blue-300";
    }
  };

  return (
    <ModalComponent
      isOpen={isOpen}
      onClose={onClose}
      title={title || "Notification"}
      size="sm"
    >
      <div className={`p-4 rounded-lg ${getTypeStyles()}`}>
        <p>{message}</p>
      </div>
      <button
        onClick={onClose}
        className="w-full mt-4 bg-amber-500 hover:bg-amber-600 text-white font-semibold py-2 rounded-lg"
      >
        Close
      </button>
    </ModalComponent>
  );
}

export default ModalComponent;
