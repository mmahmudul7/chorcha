import {useParams, useNavigate} from "react-router-dom";
import useSWR from "swr";
import {fetcher} from "../hooks/useFetcher";
import {useState} from "react";
import {useCart} from "../context/CartContext";

export default function ProductDetails() {
  const {id} = useParams();
  const navigate = useNavigate();
  const {data} = useSWR("/api/products", fetcher);
  const {updateCart} = useCart();

  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("specs");

  if (!data) return <p className="p-6">Loading...</p>;

  const product = data.products.find((p) => p.id == id);

  const addToCart = () => {
    let cart = JSON.parse(localStorage.getItem("cart") || "[]");
    cart.push({...product, quantity});
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCart();
    alert("Added to cart!");
  };

  const buyNow = () => {
    localStorage.setItem("cart", JSON.stringify([{...product, quantity}]));
    updateCart();
    navigate("/checkout");
  };

  return (
    <div className="w-full px-6 py-6 grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* LEFT - Image Section */}
      <div className="col-span-1">
        <div className="border rounded-lg p-4">
          <img
            src={product.image}
            className="w-full h-72 object-cover rounded-lg"
          />
        </div>

        {/* Thumbnail Images */}
        <div className="flex gap-4 mt-4">
          {[product.image, product.image, product.image].map((img, index) => (
            <img
              key={index}
              src={img}
              className="w-20 h-20 border rounded-lg object-cover cursor-pointer"
            />
          ))}
        </div>
      </div>

      {/* MIDDLE - Details Info */}
      <div className="col-span-1">
        <h2 className="text-2xl font-bold">{product.name}</h2>

        <p className="text-sm text-gray-500 mt-2">
          {product.description.substring(0, 140)}...
        </p>

        {/* Colors */}
        <div className="mt-4">
          <h4 className="font-semibold mb-2">Color</h4>
          <div className="flex gap-2">
            {["Red", "Green", "Blue", "Black", "White"].map((c) => (
              <button
                key={c}
                className="px-4 py-1 border rounded-full text-sm hover:bg-gray-100"
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Sizes */}
        <div className="mt-4">
          <h4 className="font-semibold mb-2">Size</h4>
          <div className="flex gap-2">
            {["S", "M", "L", "XL", "XXL"].map((s) => (
              <button
                key={s}
                className="px-4 py-1 border rounded-md hover:bg-gray-100"
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Sizes */}
        <div className="mt-4">
          <h4 className="font-semibold mb-2">Variant</h4>
          <div className="flex gap-2">
            {["USA", "SG/UAE", "China", "India"].map((v) => (
              <button
                key={v}
                className="px-4 py-1 border rounded-md hover:bg-gray-100"
              >
                {v}
              </button>
            ))}
          </div>
        </div>

        {/* Price & Quantity */}
        <div className="mt-6 flex items-center gap-4">
          <p className="text-3xl font-bold text-green-600">৳{product.price}</p>

          {/* Quantity */}
          <div className="flex items-center border rounded-md px-3 py-1">
            <button onClick={() => quantity > 1 && setQuantity(quantity - 1)}>
              -
            </button>
            <span className="px-4">{quantity}</span>
            <button onClick={() => setQuantity(quantity + 1)}>+</button>
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-6 flex gap-4">
          <button
            className="flex-1 border border-green-600 text-green-600 py-2 rounded-lg font-semibold"
            onClick={addToCart}
          >
            Add to Cart
          </button>

          <button
            className="flex-1 bg-green-600 text-white py-2 rounded-lg font-semibold"
            onClick={buyNow}
          >
            Buy Now
          </button>
        </div>
      </div>

      {/* RIGHT - Delivery Info */}
      <div className="col-span-1">
        <div className="border rounded-lg p-4 shadow-sm">
          <h4 className="font-semibold text-lg mb-3">Delivery Information</h4>

          <ul className="text-sm text-gray-700 space-y-2">
            <li>🚚 Delivery Fee: 70৳</li>
            <li>⏳ Estimated: 2–3 days</li>
            <li>💵 Cash on Delivery Available</li>
          </ul>

          <h4 className="font-semibold text-lg mt-4 mb-2">Policy & Warranty</h4>
          <ul className="text-sm text-gray-700 space-y-2">
            <li>✔ 7 Days Easy Return</li>
            <li>🛡 6 Months Warranty</li>
          </ul>
        </div>
      </div>

      {/* TABS SECTION */}
      <div className="col-span-3 mt-8">
        {/* Tabs */}
        <div className="flex border-b">
          {["specs", "desc", "reviews", "faq"].map((tab) => (
            <button
              key={tab}
              className={`px-6 py-3 font-semibold ${
                activeTab === tab
                  ? "border-b-2 border-green-600 text-green-600"
                  : "text-gray-600"
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab === "specs" && "Specifications"}
              {tab === "desc" && "Description"}
              {tab === "reviews" && "Reviews"}
              {tab === "faq" && "FAQ"}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="p-6 border rounded-b-lg">
          {activeTab === "specs" && (
            <table className="w-full text-left border">
              <tbody>
                {Array.from({length: 6}).map((_, i) => (
                  <tr key={i} className="border-b">
                    <td className="p-2">Material</td>
                    <td className="p-2">Premium Cotton 0.2 inch</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeTab === "desc" && (
            <p className="text-gray-700">{product.description}</p>
          )}

          {activeTab === "reviews" && (
            <p className="text-gray-700">430 reviews available.</p>
          )}

          {activeTab === "faq" && (
            <p className="text-gray-700">Frequently asked questions.</p>
          )}
        </div>
      </div>
    </div>
  );
}
