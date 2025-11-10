import React, { useState } from "react";
import { useProducts } from "../hooks/useProducts";
import ProductCard from "../components/ProductCard";
import BrandFilter from "../components/BrandFilter";

const Home = () => {
  const { products, brands, types, loading } = useProducts();
  const [selectedType, setSelectedType] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  if (loading) return <p className="text-center mt-10">Loading products...</p>;

  const filtered = products.filter((p) => {
    const matchType = selectedType ? p.type === selectedType : true;
    const matchBrand = selectedBrand ? p.brand === selectedBrand : true;
    const matchSearch = searchTerm
      ? p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchTerm.toLowerCase())
      : true;
    return matchType && matchBrand && matchSearch;
  });

  const handleAddToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existing = cart.find((item) => item.id === product.id);
    if (!existing) {
      cart.push({ ...product, quantity: 1 });
    } else {
      existing.quantity += 1;
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${product.title} added to cart 🛒`);
  };

  return (
    <div className="max-w-7xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6 text-center bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
        ElectroVerse
      </h1>

      <BrandFilter
        types={types}
        brands={brands}
        selectedType={selectedType}
        selectedBrand={selectedBrand}
        onTypeChange={setSelectedType}
        onBrandChange={setSelectedBrand}
        onSearch={setSearchTerm}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8">
        {filtered.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={handleAddToCart}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center mt-10 text-gray-500">No products found.</p>
      )}
    </div>
  );
};

export default Home;
