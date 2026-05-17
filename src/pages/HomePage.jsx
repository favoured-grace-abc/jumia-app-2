import { Link } from "react-router";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

function HomePage() {
  return (
    <>
      <div className="flex flex-col items-center justify-center min-h-[80vh]">
        <div className="mb-4 self-start ml-10">
          <Link
            to="/products"
            className="text-amber-500 hover:text-amber-600 flex items-center gap-1"
          >
            <ArrowBackIcon /> Shop Now
          </Link>
        </div>
        <h1 className="text-center text-7xl font-bold text-amber-500">
          Welcome to Jumia Home of Luxuries
        </h1>
        <Link to="/products">
          <button className="bg-amber-500 rounded-3xl hover:bg-amber-600 active:bg-amber-800 mb-20 text-white font-bold py-4 px-6 mt-50 ml-2 shadow-amber-400 shadow-md text-5xl">
            View Products
          </button>
        </Link>
      </div>
    </>
  );
}

export default HomePage;
