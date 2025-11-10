import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { checkoutSchema } from "../utils/validation";
import { useCartStore } from "../store/cartStore";

export default function Checkout() {
  const items = useCartStore((s) => s.items);
  const clear = useCartStore((s) => s.clear);
  const total = useCartStore((s) => s.total)();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    pincode: "",
  });
  const [errors, setErrors] = useState({});

  const handle = (e) => {
    e.preventDefault();
    try {
      checkoutSchema.parse(form);

      // Create order and store it in localStorage
      const orders = JSON.parse(localStorage.getItem("ha_orders") || "[]");
      const order = {
        id: "ord_" + Date.now(),
        items,
        total,
        customer: form,
        date: new Date().toISOString(),
      };
      orders.push(order);
      localStorage.setItem("ha_orders", JSON.stringify(orders));

      // Clear cart after successful order
      clear();

      // Navigate to success screen
      navigate("/success", { state: { orderId: order.id } });
    } catch (e) {
      if (e.errors) {
        const map = {};
        e.errors.forEach((err) => {
          map[err.path[0]] = err.message;
        });
        setErrors(map);
      }
    }
  };

  if (items.length === 0)
    return (
      <div className="bg-white p-6 rounded shadow text-center">
        Your cart is empty.
      </div>
    );

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Checkout</h2>
      <form onSubmit={handle} className="grid grid-cols-1 gap-3">
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="p-2 border rounded"
        />
        {errors.name && <div className="text-red-600 text-sm">{errors.name}</div>}

        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="p-2 border rounded"
        />
        {errors.email && <div className="text-red-600 text-sm">{errors.email}</div>}

        <input
          placeholder="Address"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          className="p-2 border rounded"
        />
        {errors.address && (
          <div className="text-red-600 text-sm">{errors.address}</div>
        )}

        <div className="flex flex-col sm:flex-row gap-2">
          <input
            placeholder="City"
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
            className="p-2 border rounded flex-1"
          />
          <input
            placeholder="Pincode"
            value={form.pincode}
            onChange={(e) => setForm({ ...form, pincode: e.target.value })}
            className="p-2 border rounded w-full sm:w-32"
          />
        </div>
        {errors.city && <div className="text-red-600 text-sm">{errors.city}</div>}

        <div className="text-right font-bold mt-2">
          Order Total: ₹{total.toFixed(2)}
        </div>

        <div className="flex flex-col sm:flex-row justify-end gap-2 mt-4">
          <button
            type="button"
            onClick={() => navigate("/cart")}
            className="px-4 py-2 border rounded hover:bg-gray-100"
          >
            Back to Cart
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded"
          >
            Place Order
          </button>
        </div>
      </form>
    </div>
  );
}
