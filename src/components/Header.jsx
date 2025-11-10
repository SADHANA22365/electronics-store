import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ShoppingCart, Menu, X, LogIn, UserPlus } from "lucide-react";
import { useCartStore } from "../store/cartStore";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const items = useCartStore((s) => s.items);
  const cartCount = items.reduce((a, b) => a + b.qty, 0);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between p-4">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-indigo-600">
          ElectroVerse
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `hover:text-indigo-600 ${isActive ? "text-indigo-600 font-semibold" : ""}`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/cart"
            className={({ isActive }) =>
              `relative hover:text-indigo-600 ${isActive ? "text-indigo-600 font-semibold" : ""}`
            }
          >
            <ShoppingCart className="inline w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </NavLink>

          {/* Login and Signup Links */}
          <NavLink
            to="/login"
            className={({ isActive }) =>
              `flex items-center gap-1 hover:text-indigo-600 ${
                isActive ? "text-indigo-600 font-semibold" : ""
              }`
            }
          >
            <LogIn size={18} /> Login
          </NavLink>

          <NavLink
            to="/signup"
            className={({ isActive }) =>
              `flex items-center gap-1 hover:text-indigo-600 ${
                isActive ? "text-indigo-600 font-semibold" : ""
              }`
            }
          >
            <UserPlus size={18} /> Sign Up
          </NavLink>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2 text-gray-700"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t">
          <nav className="flex flex-col items-center p-4 space-y-4">
            <NavLink to="/" onClick={() => setMenuOpen(false)} className="hover:text-indigo-600">
              Home
            </NavLink>
            <NavLink to="/cart" onClick={() => setMenuOpen(false)} className="hover:text-indigo-600">
              Cart ({cartCount})
            </NavLink>
            <NavLink
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-1 hover:text-indigo-600"
            >
              <LogIn size={18} /> Login
            </NavLink>
            <NavLink
              to="/signup"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-1 hover:text-indigo-600"
            >
              <UserPlus size={18} /> Sign Up
            </NavLink>
          </nav>
        </div>
      )}
    </header>
  );
}
