
import React, { useState } from "react";
import logo from "../assets/jomed logo full.jpeg";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Products", href: "/products" },
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="w-full bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* JOMED Logo */}
        <a href="/" className="flex items-center">
          <img
            src={logo}
            alt="JOMED Medical Solutions"
            className="h-14 w-auto object-contain"
          />
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-gray-700 font-medium hover:text-purple-700 transition duration-300"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Get a Quote Button */}
        <a
          href="#contact"
          className="hidden md:block bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-900 transition duration-300"
        >
          Get a Quote
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-purple-900 text-2xl focus:outline-none"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t px-6 py-4 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block text-gray-700 font-medium hover:text-purple-700 transition"
            >
              {link.name}
            </a>
          ))}

          <a
            href="contact"
            onClick={() => setMenuOpen(false)}
            className="block text-center bg-purple-700 text-white px-5 py-3 rounded-lg font-semibold hover:bg-purple-900 transition"
          >
            Get a Quote
          </a>
        </div>
      )}
    </header>
  );
}
