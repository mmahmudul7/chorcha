export default function Success() {
  return (
    <div className="p-6 text-center">
      <h1 className="text-2xl font-bold text-green-600">
        Checkout Successful!
      </h1>
      <a href="/products" className="text-blue-600 underline block mt-4">
        Continue Shopping
      </a>
    </div>
  );
}
