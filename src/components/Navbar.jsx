import {useState} from "react";
import {Link} from "react-router-dom";
import {HiSearch} from "react-icons/hi";
import {FiShoppingCart} from "react-icons/fi";
import {useCart} from "../context/CartContext";

export default function Navbar({onSearch}) {
  const [text, setText] = useState("");
  const {cartCount} = useCart();

  return (
    <div className="w-full shadow-sm bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-6">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-black">
          Chorcha<span className="text-green-600">Merch</span>
        </Link>

        {/* Search Bar */}
        <div className="flex-1 relative">
          <input
            type="text"
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              onSearch(e.target.value);
            }}
            className="w-full bg-gray-100 rounded-full py-2 pl-12 pr-4 
                       focus:outline-none focus:ring-2 focus:ring-green-500"
            placeholder="Search products..."
          />
          <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-xl" />
        </div>

        {/* Cart */}
        <Link
          to="/checkout"
          className="relative text-gray-700 hover:text-black"
        >
          <FiShoppingCart size={26} />
          <span className="absolute -top-2 -right-3 bg-green-600 text-white text-xs px-2 py-0.5 rounded-full">
            {cartCount}
          </span>
        </Link>

        <button className="px-6 py-2 rounded-full border border-green-600 text-green-600 hover:bg-green-50">
          Login
        </button>
      </div>
    </div>
  );
}
