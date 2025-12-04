import {BrowserRouter, Routes, Route} from "react-router-dom";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Checkout from "./pages/Checkout";
import Success from "./pages/Success";
import Failed from "./pages/Failed";
import Navbar from "./components/Navbar";
import {useState} from "react";
import {CartProvider} from "./context/CartContext";

export default function App() {
  const [searchText, setSearchText] = useState("");

  return (
    <CartProvider>
      <Navbar onSearch={(txt) => setSearchText(txt)} />
      <Routes>
        <Route path="/" element={<Products />} />
        <Route
          path="/products"
          element={<Products searchText={searchText} />}
        />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/success" element={<Success />} />
        <Route path="/failed" element={<Failed />} />
      </Routes>
    </CartProvider>
  );
}
