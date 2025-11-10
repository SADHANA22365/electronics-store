import { create } from "zustand";

const persistKey = "electronics_cart_v1";

// Load cart from localStorage
const load = () => {
  try {
    return JSON.parse(localStorage.getItem(persistKey)) || { items: [] };
  } catch (e) {
    return { items: [] };
  }
};

// ✅ Create Zustand store with named export
export const useCartStore = create((set, get) => ({
  ...load(),

  addItem: (product) => {
    const items = [...get().items];
    const existing = items.find((it) => it.id === product.id);
    if (existing) {
      existing.qty += 1;
    } else {
      items.push({ ...product, qty: 1 });
    }
    set({ items });
    localStorage.setItem(persistKey, JSON.stringify({ items }));
  },

  updateQty: (id, qty) => {
    let items = get().items.map((it) =>
      it.id === id ? { ...it, qty: Math.max(0, qty) } : it
    );
    items = items.filter((it) => it.qty > 0);
    set({ items });
    localStorage.setItem(persistKey, JSON.stringify({ items }));
  },

  removeItem: (id) => {
    const items = get().items.filter((it) => it.id !== id);
    set({ items });
    localStorage.setItem(persistKey, JSON.stringify({ items }));
  },

  clear: () => {
    set({ items: [] });
    localStorage.removeItem(persistKey);
  },

  total: () => get().items.reduce((sum, it) => sum + it.price * it.qty, 0),
}));
