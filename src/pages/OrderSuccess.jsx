import React from "react";
import { useLocation, Link } from "react-router-dom";

export default function OrderSuccess() {
  const { state } = useLocation();

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] bg-white p-6 rounded shadow mx-4 sm:mx-auto sm:max-w-md text-center">
      <h2 className="text-2xl font-semibold text-green-600">🎉 Order Placed Successfully!</h2>
      <p className="mt-3 text-gray-700">
        Thank you for your purchase!
        <br />
        Your Order ID:{" "}
        <span className="font-mono text-blue-600">
          {state?.orderId || "N/A"}
        </span>
      </p>
      <Link
        to="/"
        className="mt-6 inline-block bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
      >
        Continue Shopping
      </Link>
    </div>
  );
}
