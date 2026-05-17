import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

function ProductDetails() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching product:", error);
        setLoading(false);
      });
  }, [id]);

  const handleAddToCart = () => {
    const cartProduct = {
      id: product._id,
      title: product.name || product.description || "Product",
      price: product.price,
      image: product.imageUrl,
      quantity: quantity,
      description: product.description,
    };

    sessionStorage.setItem("pendingProduct", JSON.stringify(cartProduct));

    navigate("/login", {
      state: {
        message: "Please login to add items to your cart!",
      },
    });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-gray-700">Product not found</h2>
        <button
          onClick={() => navigate("/products")}
          className="mt-4 bg-amber-500 hover:bg-amber-600 text-white font-semibold py-2 px-6 rounded-lg"
        >
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <button
        onClick={() => navigate("/products")}
        className="flex items-center gap-2 text-gray-600 hover:text-amber-500 mb-6 transition-colors"
      >
        <ArrowBackIcon /> Back to Products
      </button>

      <div className="flex flex-col md:flex-row gap-8">
        <div className="md:w-1/2 bg-gray-50 rounded-2xl p-8 flex items-center justify-center">
          <img
            src={product.imageUrl}
            alt={product.name || product.description}
            className="max-h-[400px] object-contain"
          />
        </div>

        <div className="md:w-1/2">
          {product.category && (
            <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm capitalize">
              {product.category}
            </span>
          )}

          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 my-4">
            {product.name || product.description}
          </h1>

          <p className="text-gray-600 mb-4 leading-relaxed">
            {product.description}
          </p>

          <div className="text-3xl font-bold text-amber-500 mb-4">
            $
            {typeof product.price === "number"
              ? product.price.toFixed(2)
              : product.price}
          </div>

          <div className="flex items-center gap-4 mb-6">
            <label className="text-gray-700 font-medium">Quantity:</label>
            <button
              onClick={() => quantity > 1 && setQuantity(quantity - 1)}
              className="w-10 h-10 border rounded-lg hover:bg-gray-100 transition-colors"
            >
              -
            </button>
            <span className="text-xl font-semibold min-w-[40px] text-center">
              {quantity}
            </span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="w-10 h-10 border rounded-lg hover:bg-gray-100 transition-colors"
            >
              +
            </button>
          </div>

          <button
            onClick={handleAddToCart}
            className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2 transition-colors"
          >
            <ShoppingCartIcon /> Add to Cart ({quantity} item
            {quantity !== 1 ? "s" : ""})
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
