import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import VisibilityIcon from "@mui/icons-material/Visibility";
import RemoveIcon from "@mui/icons-material/Remove";
import AddIcon from "@mui/icons-material/Add";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { IconButton, Stack, Button, Typography } from "@mui/material";
import { ProductQuickViewModal } from "../components/ModalComponent";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

function ProductPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [quantities, setQuantities] = useState({});

  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();

  const fetchProduct = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/products`);
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, []);

  const getQty = (id) => quantities[id] || 1;

  const increaseQty = (id) =>
    setQuantities((prev) => ({ ...prev, [id]: getQty(id) + 1 }));

  const decreaseQty = (id) =>
    setQuantities((prev) => ({ ...prev, [id]: Math.max(1, getQty(id) - 1) }));

  const handleAddToCart = (product, e) => {
    e.preventDefault();
    e.stopPropagation();

    const cartProduct = {
      id: product._id,
      title: product.name || product.description || "Product",
      price: product.price,
      image: product.imageUrl,
      quantity: getQty(product._id),
      description: product.description,
    };

    if (!isAuthenticated()) {
      sessionStorage.setItem("pendingProduct", JSON.stringify(cartProduct));
      navigate("/login", {
        state: {
          message:
            "Please login to add items to your cart! Don't have an account? Sign up below.",
        },
      });
      return;
    }

    addToCart(cartProduct);

    const productName =
      cartProduct.title.length > 30
        ? cartProduct.title.substring(0, 30) + "..."
        : cartProduct.title;
    alert(`Added ${cartProduct.quantity} × ${productName} to cart!`);
  };

  const handleQuickView = (product, e) => {
    e.preventDefault();
    e.stopPropagation();
    setSelectedProduct({
      id: product._id,
      title: product.name || product.description,
      price: product.price,
      image: product.imageUrl,
      description: product.description,
      imageUrl: product.imageUrl,
    });
    setIsQuickViewOpen(true);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500"></div>
      </div>
    );
  }

  return (
    <>
      <div className="container mx-auto px-4 py-8 ">
        <div className="mb-6">
          <Link
            to="/"
            className="text-amber-500 hover:text-amber-600 flex items-center gap-1"
          >
            <ArrowBackIcon /> Back to Home
          </Link>

          <h1 className="text-3xl font-bold text-amber-500 justify-center items-center mb-4 text-center">
            MY PRODUCTS
          </h1>
          <div className="w-24"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product._id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <Link to={`/products/${product._id}`}>
                <div className="p-4 h-64 flex items-center justify-center bg-gray-50 relative group">
                  <img
                    src={product.imageUrl}
                    alt={product.name || product.description}
                    className="max-h-full max-w-full object-contain"
                    onError={(e) => {
                      e.target.src =
                        "https://via.placeholder.com/200?text=Product";
                    }}
                  />
                  <button
                    onClick={(e) => handleQuickView(product, e)}
                    className="absolute top-2 right-2 bg-white rounded-full p-2 shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-amber-500 hover:text-white"
                  >
                    <VisibilityIcon className="text-sm" />
                  </button>
                </div>
              </Link>

              <Link to={`/products/${product._id}`} className="flex-1">
                <div className="px-4 pt-2">
                  <h2 className="font-semibold text-gray-800 mb-2 line-clamp-2">
                    {product.name || product.description}
                  </h2>
                  <p className="text-amber-500 font-bold text-xl mb-2">
                    $
                    {typeof product.price === "number"
                      ? product.price.toFixed(2)
                      : product.price}
                  </p>
                </div>
              </Link>

              <div className="px-4 pb-2">
                <Stack direction="row" alignItems="center" spacing={1}>
                  <IconButton
                    size="small"
                    onClick={() => decreaseQty(product._id)}
                    sx={{ border: 1, borderColor: "grey.300", borderRadius: 1 }}
                  >
                    <RemoveIcon fontSize="small" />
                  </IconButton>
                  <Typography className="w-8 text-center font-medium">
                    {getQty(product._id)}
                  </Typography>
                  <IconButton
                    size="small"
                    onClick={() => increaseQty(product._id)}
                    sx={{ border: 1, borderColor: "grey.300", borderRadius: 1 }}
                  >
                    <AddIcon fontSize="small" />
                  </IconButton>
                </Stack>
              </div>

              <div className="p-4 pt-0">
                <Button
                  onClick={(e) => handleAddToCart(product, e)}
                  variant="contained"
                  fullWidth
                  startIcon={<ShoppingCartIcon />}
                  sx={{
                    bgcolor: "#f59e0b",
                    "&:hover": { bgcolor: "#d97706" },
                  }}
                >
                  Add to Cart
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ProductQuickViewModal
        isOpen={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
        product={selectedProduct}
      />
    </>
  );
}

export default ProductPage;
