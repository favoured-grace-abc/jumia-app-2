import { useState } from "react";
import { IoMenuSharp, IoCloseSharp } from "react-icons/io5";
import { MdStar } from "react-icons/md";
import SearchIcon from "@mui/icons-material/Search";
import { IoPersonOutline } from "react-icons/io5";
import { MdHelpOutline } from "react-icons/md";
import { IoCartOutline } from "react-icons/io5";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router";
import { AuthModal } from "./ModalComponent";

function NavBar() {
  const { getCartCount } = useCart();
  const { user, logout, isAuthenticated, login, signup } = useAuth();
  const [showLogout, setShowLogout] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const cartCount = getCartCount();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
    setShowLogout(false);
    setMobileMenuOpen(false);
  };

  const handleLogin = async (email, password) => {
    const result = await login(email, password, "customer");
    if (result.success) {
      setIsAuthModalOpen(false);
    } else {
      alert(result.error);
    }
  };

  const handleRegister = async (userData) => {
    const result = await signup(userData);
    if (result.success) {
      setIsAuthModalOpen(false);
    } else {
      alert(result.error);
    }
  };

  return (
    <>
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo and Menu Button - Left Section */}
            <div className="flex items-center gap-2">
              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                {mobileMenuOpen ? (
                  <IoCloseSharp className="text-2xl" />
                ) : (
                  <IoMenuSharp className="text-2xl" />
                )}
              </button>

              {/* Logo */}
              <Link to="/" className="flex items-center gap-1">
                <h1
                  className="text-2xl md:text-3xl font-bold"
                  style={{ fontFamily: "Poppins" }}
                >
                  JUMIA
                </h1>
                <div className="rounded-full p-1 bg-amber-500 text-white">
                  <MdStar className="text-sm" />
                </div>
              </Link>
            </div>

            <div className="hidden md:flex flex-1 max-w-2xl mx-4 lg:mx-8">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Search Products, brands and categories..."
                  className="w-full px-4 py-2 pr-24 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
                <button className="absolute right-1 top-1/2 transform -translate-y-1/2 bg-amber-500 hover:bg-amber-600 text-white px-4 py-1 rounded-full text-sm transition-colors">
                  Search
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3 md:gap-4">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="md:hidden p-2 rounded-lg hover:bg-gray-100"
              >
                <SearchIcon />
              </button>

              <div className="relative">
                <div
                  onClick={() => {
                    if (isAuthenticated()) {
                      setShowLogout(!showLogout);
                    } else {
                      setIsAuthModalOpen(true);
                    }
                  }}
                  className="flex items-center gap-1 md:gap-2 cursor-pointer hover:text-amber-500 transition-colors"
                >
                  <IoPersonOutline className="text-xl md:text-2xl" />
                  <span className="hidden sm:inline text-sm md:text-base">
                    {isAuthenticated() ? user?.username : "Account"}
                  </span>
                  <ExpandMoreIcon className="text-sm md:text-base" />
                </div>

                {showLogout && isAuthenticated() && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg z-10 border py-1">
                    <div className="px-4 py-2 border-b">
                      <p className="text-sm font-semibold">{user?.username}</p>
                      <p className="text-xs text-gray-500">Logged in</p>
                    </div>

                    <Link
                      to="/orders"
                      onClick={() => {
                        setShowLogout(false);
                        setMobileMenuOpen(false);
                      }}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    >
                      My Orders
                    </Link>

                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-50"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>

              <div className="hidden sm:flex items-center gap-1 cursor-pointer hover:text-amber-500 transition-colors">
                <MdHelpOutline className="text-xl md:text-2xl" />
                <span className="text-sm md:text-base">Help</span>
                <ExpandMoreIcon className="text-sm" />
              </div>

              <Link to="/cart" className="relative">
                <div className="flex items-center gap-1 cursor-pointer hover:text-amber-500 transition-colors">
                  <IoCartOutline className="text-xl md:text-2xl" />
                  <span className="hidden sm:inline text-sm md:text-base">
                    Cart
                  </span>
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {cartCount > 9 ? "9+" : cartCount}
                    </span>
                  )}
                </div>
              </Link>
            </div>
          </div>

          {searchOpen && (
            <div className="md:hidden pb-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full px-4 py-2 pr-20 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
                <button className="absolute right-1 top-1/2 transform -translate-y-1/2 bg-amber-500 text-white px-3 py-1 rounded-full text-sm">
                  Go
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {mobileMenuOpen && (
        <>
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="fixed left-0 top-16 bottom-0 w-64 bg-white shadow-xl z-40 lg:hidden transform transition-transform overflow-y-auto">
            <div className="p-4 space-y-4">
              {!isAuthenticated() ? (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsAuthModalOpen(true);
                  }}
                  className="block w-full bg-amber-500 text-white text-center py-2 rounded-lg"
                >
                  Login / Sign Up
                </button>
              ) : (
                <button
                  onClick={handleLogout}
                  className="block w-full bg-red-500 text-white text-center py-2 rounded-lg"
                >
                  Logout
                </button>
              )}

              <Link
                to="/products"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 hover:text-amber-500 transition-colors"
              >
                Products
              </Link>

              <Link
                to="/orders"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 hover:text-amber-500 transition-colors"
              >
                My Orders
              </Link>

              <Link
                to="/cart"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 hover:text-amber-500 transition-colors"
              >
                Cart {cartCount > 0 && `(${cartCount})`}
              </Link>

              <div className="pt-4 border-t">
                <p className="text-sm text-gray-500">Help Center</p>
                <p className="text-sm text-gray-500">Track Order</p>
                <p className="text-sm text-gray-500">Return Policy</p>
              </div>
            </div>
          </div>
        </>
      )}

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLogin={handleLogin}
        onRegister={handleRegister}
      />
    </>
  );
}

export default NavBar;
