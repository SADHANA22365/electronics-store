import React from "react";
import { useNavigate } from "react-router-dom";
import { useCartStore } from "../store/cartStore";

export default function CartPage() {
  const { items, removeItem, updateQty, total } = useCartStore((state) => ({
    items: state.items,
    removeItem: state.removeItem,
    updateQty: state.updateQty,
    total: state.total,
  }));
  const navigate = useNavigate();

  if (items.length === 0)
    return (
      <div className="text-center mt-16 text-gray-500">
        Your cart is empty 🛒
      </div>
    );

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold mb-4 text-center sm:text-left">
        Your Cart
      </h2>

      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b pb-4 gap-3"
          >
            <div className="flex items-center gap-4">
              <img
                src={item.images?.[0]}
                alt={item.title}
                className="w-24 h-24 object-cover rounded-md"
              />
              <div>
                <h3 className="font-medium text-base sm:text-lg">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-500">{item.brand}</p>
                <p className="text-indigo-600 font-semibold mt-1">
                  ₹{item.price}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQty(item.id, item.qty - 1)}
                  className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
                >
                  -
                </button>
                <span className="font-medium">{item.qty}</span>
                <button
                  onClick={() => updateQty(item.id, item.qty + 1)}
                  className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
                >
                  +
                </button>
              </div>

              <button
                onClick={() => removeItem(item.id)}
                className="text-red-600 text-sm hover:underline ml-4"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="text-right mt-6">
        <p className="text-lg font-semibold mb-2">
          Total: ₹{total().toLocaleString()}
        </p>
        <button
          onClick={() => navigate("/checkout")}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg w-full sm:w-auto"
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}
