import { useState, useEffect } from "react";
import axios from "axios";

const mapCategoryToType = (cat) => {
  if (!cat) return "Other";
  const c = cat.toLowerCase();
  if (c.includes("smartphone") || c.includes("phone")) return "Mobile";
  if (c.includes("laptop")) return "Laptop";
  if (c.includes("tablet")) return "Tablet";
  if (c.includes("monitor")) return "Monitor";
  if (c.includes("audio") || c.includes("headphone") || c.includes("speaker"))
    return "Audio";
  if (c.includes("accessory")) return "Accessory";
  if (c.includes("camera")) return "Camera";
  if (c.includes("lighting")) return "Lighting";
  return "Other";
};

const generatePrice = (type) => {
  switch (type) {
    case "Mobile":
      return Math.floor(Math.random() * (90000 - 10000) + 10000);
    case "Laptop":
      return Math.floor(Math.random() * (150000 - 30000) + 30000);
    case "Tablet":
      return Math.floor(Math.random() * (60000 - 15000) + 15000);
    case "Monitor":
      return Math.floor(Math.random() * (100000 - 20000) + 20000);
    case "Audio":
      return Math.floor(Math.random() * (25000 - 1000) + 1000);
    case "Accessory":
      return Math.floor(Math.random() * (15000 - 500) + 500);
    case "Camera":
      return Math.floor(Math.random() * (120000 - 25000) + 25000);
    case "Lighting":
      return Math.floor(Math.random() * (5000 - 500) + 500);
    default:
      return Math.floor(Math.random() * (50000 - 10000) + 10000);
  }
};

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [types, setTypes] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("https://dummyjson.com/products?limit=150");
        const all = res.data.products || [];

        const electronicsCategories = [
          "smartphones",
          "laptops",
          "tablets",
          "mobile-accessories",
          "monitors",
          "audio",
          "cameras",
          "lighting",
        ];

        const popularBrands = [
          "Apple",
          "Samsung",
          "Sony",
          "HP",
          "Lenovo",
          "Dell",
          "Asus",
          "Acer",
          "MSI",
          "LG",
          "Boat",
          "JBL",
          "Canon",
          "Nikon",
        ];

        const electronics = all.filter((p) => {
          if (!p.category || !p.brand) return false;
          const cat = p.category.toLowerCase();
          const brand = p.brand.toLowerCase();
          return (
            electronicsCategories.some((ec) => cat.includes(ec)) ||
            popularBrands.some((b) => brand.includes(b.toLowerCase()))
          );
        });

        const mapped = electronics.map((p) => {
          const productType = mapCategoryToType(p.category);
          return {
            id: p.id,
            title: p.title,
            brand: p.brand,
            type: productType,
            price: generatePrice(productType),
            images:
              Array.isArray(p.images) && p.images.length
                ? p.images
                : [p.thumbnail],
            rating: p.rating || 0,
            description: p.description || "",
          };
        });

        const typeList = Array.from(
          new Set(mapped.map((p) => p.type))
        ).filter((t) => t !== "Other");

        const brandList = Array.from(
          new Set(mapped.map((p) => p.brand))
        ).sort();

        setProducts(mapped);
        setTypes(typeList);
        setBrands(brandList);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching products:", err);
        setProducts([]);
        setTypes([]);
        setBrands([]);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return { products, types, brands, loading };
}
