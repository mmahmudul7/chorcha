import {useNavigate} from "react-router-dom";

export default function Failed() {
  const navigate = useNavigate();

  return (
    <div className="p-6 text-center">
      <h1 className="text-2xl font-bold text-red-600">Checkout Failed!</h1>
      <button
        onClick={() => navigate("/checkout")}
        className="bg-red-600 text-white px-4 py-2 rounded mt-4"
      >
        Go Back to Cart
      </button>
    </div>
  );
}
