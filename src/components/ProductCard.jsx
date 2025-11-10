import React from "react";
import { useCartStore } from "../store/cartStore";

export default function ProductCard({ product }) {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = () => {
    addItem(product);
  };

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1 transition-all p-4 flex flex-col">
      <img
        src={product.images?.[0]}
        alt={product.title}
        className="w-full h-48 object-cover rounded-md mb-3"
      />
      <h3 className="text-lg font-semibold">{product.title}</h3>
      <p className="text-sm text-gray-500">{product.brand}</p>
      <p className="text-indigo-600 font-bold mt-2">₹{product.price}</p>
      <button
        onClick={handleAddToCart}
        className="mt-auto bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded-lg transition"
      >
        Add to Cart
      </button>
    </div>
  );
}
