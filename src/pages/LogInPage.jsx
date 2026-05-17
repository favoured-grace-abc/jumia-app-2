import { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const navigate = useNavigate();
  const location = useLocation();
  const { login, signup, isAuthenticated, user } = useAuth();
  const { addToCart } = useCart();

  useEffect(() => {
    if (isAuthenticated() && user) {
      const pendingProduct = sessionStorage.getItem("pendingProduct");

      if (pendingProduct) {
        try {
          const product = JSON.parse(pendingProduct);

          addToCart(product);

          sessionStorage.removeItem("pendingProduct");

          navigate("/cart");
        } catch (error) {
          console.error("Error adding product to cart:", error);
          navigate("/");
        }
      } else {
        const from = location.state?.from?.pathname || "/";
        navigate(from);
      }
    }
  }, [isAuthenticated, user, navigate, addToCart, location]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
    setSuccessMessage("");
  };

  const validateForm = () => {
    if (!formData.email || !formData.password || !formData.role) {
      setError("Please fill in all fields");
      return false;
    }
    if (!isLogin && formData.password.length < 4) {
      setError("Password must be at least 4 characters");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setError("");

    let result;
    if (isLogin) {
      result = await login(formData.email, formData.password, formData.role);
    } else {
      result = await signup({
        email: formData.email,
        password: formData.password,
        role: formData.role,
      });
    }

    setLoading(false);

    if (!result.success) {
      setError(result.error);
    } else if (isLogin) {
      setSuccessMessage("Login successful! Redirecting...");
    } else {
      setSuccessMessage("Account created! Redirecting...");
    }
  };

  const fillDemoCredentials = (type) => {
    if (type === "admin") {
      setFormData({
        email: "ikay@example.com",
        password: "pass1234",
        role: "admin",
      });
    } else {
      setFormData({
        email: "user@example.com",
        password: "pass1234",
        role: "customer",
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 px-4 py-8">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="pt-4 px-6">
          <Link
            to="/"
            className="text-gray-500 hover:text-amber-500 flex items-center gap-1 text-sm"
          >
            <ArrowBackIcon fontSize="small" /> Back to Home
          </Link>
        </div>
        <div className="bg-amber-500 py-6 text-center">
          <h1 className="text-3xl font-bold text-white">JUMIA</h1>
          <p className="text-amber-100 text-sm mt-1">Welcome to Jumia</p>
        </div>

        <div className="flex border-b">
          <button
            onClick={() => {
              setIsLogin(true);
              setError("");
              setSuccessMessage("");
              setFormData({ email: "", password: "", role: "" });
            }}
            className={`flex-1 py-4 font-semibold transition-all ${
              isLogin
                ? "text-amber-500 border-b-2 border-amber-500 bg-amber-50"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Login
          </button>
          <button
            onClick={() => {
              setIsLogin(false);
              setError("");
              setSuccessMessage("");
              setFormData({ email: "", password: "", role: "" });
            }}
            className={`flex-1 py-4 font-semibold transition-all ${
              !isLogin
                ? "text-amber-500 border-b-2 border-amber-500 bg-amber-50"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Sign Up
          </button>
        </div>

        {location.state?.message && (
          <div className="mx-6 mt-4 bg-blue-50 border border-blue-200 text-blue-700 p-3 rounded-lg text-sm">
            {location.state.message}
          </div>
        )}

        {successMessage && (
          <div className="mx-6 mt-4 bg-green-50 border border-green-200 text-green-700 p-3 rounded-lg text-sm">
            {successMessage}
          </div>
        )}

        {error && (
          <div className="mx-6 mt-4 bg-red-50 border border-red-200 text-red-700 p-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition"
              required
            />
            {!isLogin && (
              <p className="text-xs text-gray-500 mt-1">
                Password must be at least 4 characters
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Role
            </label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition"
              required
            >
              <option value="">Select role</option>
              <option value="customer">Customer</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 rounded-lg transition-all duration-300 disabled:opacity-50"
          >
            {loading ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Processing...
              </div>
            ) : isLogin ? (
              "Login"
            ) : (
              "Create Account"
            )}
          </button>
        </form>

        <div className="px-6 pb-6">
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="space-y-3">
              <div className="border-b border-gray-200 pb-2">
                <p className="text-sm font-medium text-gray-800 mb-1">
                  Admin Account:
                </p>
                <p className="text-sm text-gray-700">
                  Email:{" "}
                  <span className="font-mono bg-gray-200 px-1 rounded">
                    ikay@example.com
                  </span>
                </p>
                <p className="text-sm text-gray-700">
                  Password:{" "}
                  <span className="font-mono bg-gray-200 px-1 rounded">
                    pass1234
                  </span>
                </p>
                <p className="text-sm text-gray-700">
                  Role:{" "}
                  <span className="font-mono bg-gray-200 px-1 rounded">
                    admin
                  </span>
                </p>
                <button
                  onClick={() => fillDemoCredentials("admin")}
                  className="mt-2 text-xs bg-amber-500 text-white px-3 py-1 rounded hover:bg-amber-600 transition"
                >
                  Fill Admin Credentials
                </button>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-800 mb-1">
                  Customer Account:
                </p>
                <p className="text-sm text-gray-700">
                  Email:{" "}
                  <span className="font-mono bg-gray-200 px-1 rounded">
                    user@example.com
                  </span>
                </p>
                <p className="text-sm text-gray-700">
                  Password:{" "}
                  <span className="font-mono bg-gray-200 px-1 rounded">
                    pass1234
                  </span>
                </p>
                <p className="text-sm text-gray-700">
                  Role:{" "}
                  <span className="font-mono bg-gray-200 px-1 rounded">
                    customer
                  </span>
                </p>
                <button
                  onClick={() => fillDemoCredentials("customer")}
                  className="mt-2 text-xs bg-amber-500 text-white px-3 py-1 rounded hover:bg-amber-600 transition"
                >
                  Fill Customer Credentials
                </button>
              </div>
            </div>

            <p className="text-xs text-gray-500 mt-3 pt-2 border-t border-gray-200">
              Or create your own account!
            </p>
          </div>
        </div>

        {isLogin && (
          <div className="text-center pb-6">
            <p className="text-sm text-gray-600">
              Don't have an account?{" "}
              <button
                onClick={() => setIsLogin(false)}
                className="text-amber-500 font-semibold hover:underline"
              >
                Sign up here
              </button>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
