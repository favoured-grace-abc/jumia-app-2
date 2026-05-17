import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [input, setInput] = useState({ email: "", password: "", role: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const { login, signup, isAuthenticated } = useAuth();
  const { addToCart } = useCart();

  useEffect(() => {
    if (isAuthenticated()) {
      const pendingProduct = sessionStorage.getItem("pendingProduct");
      if (pendingProduct) {
        addToCart(JSON.parse(pendingProduct));
        sessionStorage.removeItem("pendingProduct");
        navigate("/cart");
      } else {
        navigate("/");
      }
    }
  }, [isAuthenticated, navigate, addToCart]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.email || !input.password || !input.role) {
      setError("Fill all fields");
      return;
    }

    const result = isLogin
      ? await login(input.email, input.password, input.role)
      : await signup({
          email: input.email,
          password: input.password,
          role: input.role,
        });

    if (!result.success) {
      setError(result.error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md">
        <div className="flex border-b">
          <button
            onClick={() => setIsLogin(true)}
            className={`flex-1 py-4 font-semibold ${isLogin ? "text-amber-500 border-b-2 border-amber-500" : "text-gray-500"}`}
          >
            Login
          </button>
          <button
            onClick={() => setIsLogin(false)}
            className={`flex-1 py-4 font-semibold ${!isLogin ? "text-amber-500 border-b-2 border-amber-500" : "text-gray-500"}`}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="bg-red-100 text-red-700 p-2 rounded text-sm">
              {error}
            </div>
          )}
          {location.state?.message && (
            <div className="bg-blue-100 text-blue-700 p-2 rounded text-sm">
              {location.state.message}
            </div>
          )}

          <input
            type="text"
            placeholder="email"
            value={input.email}
            onChange={(e) => setInput({ ...input, email: e.target.value })}
            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-amber-500"
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={input.password}
            onChange={(e) => setInput({ ...input, password: e.target.value })}
            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-amber-500"
            required
          />

          <input
            type="role"
            placeholder="role"
            value={input.role}
            onChange={(e) => setInput({ ...input, role: e.target.value })}
            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-amber-500"
            required
          />

          <button
            type="submit"
            className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 rounded-lg"
          >
            {isLogin ? "Login" : "Create Account"}
          </button>
        </form>

        {isLogin && (
          <div className="px-6 pb-6">
            <div className="bg-blue-50 p-3 rounded text-xs">
              <p className="text-blue-700">
                ikay@example.com/ pass1234 / customer
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
