import {useNavigate} from "react-router-dom";

export default function Checkout() {
  const navigate = useNavigate();
  const cart = JSON.parse(localStorage.getItem("cart") || "[]");

  const checkout = () => {
    // Mock success/failure
    const success = true; // চাইলে random করা যাবে

    if (success) {
      navigate("/success");
    } else {
      navigate("/failed");
    }
  };

  return (
    <div className="p-6">
      <h1 className="font-bold text-xl mb-4">Checkout</h1>

      {cart.map((item, i) => (
        <div key={i} className="border p-4 rounded mb-2">
          {item.name} — ${item.price}
        </div>
      ))}

      <button
        onClick={checkout}
        className="bg-purple-600 text-white px-4 py-2 rounded mt-4"
      >
        Confirm Checkout
      </button>
    </div>
  );
}
