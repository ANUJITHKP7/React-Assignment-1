export default function ProductCard({ product }) {
  const handleAddToCart = () => {
    console.log(`Added to cart: ${product.name}`);
  };

  return (
    <div className="border rounded-lg shadow p-3 flex flex-col items-center hover:shadow-lg transition">
      <img src={product.image} alt={product.name} className="w-32 h-32 object-cover mb-3" />
      <h3 className="font-semibold text-lg">{product.name}</h3>
      <p className="text-gray-600">Category: {product.category}</p>
      <p className="text-gray-800 font-bold">${product.price}</p>
      <p className="text-yellow-500">⭐ {product.rating}</p>
      <button
        onClick={handleAddToCart}
        className="mt-3 bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600"
      >
        Add to Cart
      </button>
    </div>
  );
}
