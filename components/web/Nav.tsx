"use client";

import React, { useEffect, useState } from "react";
import NavItem from "../ui/NavItem";

const Navbar: React.FC = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
      setDarkMode(true);
    }
  }, []);

  const toggleDarkMode = () => {
    const html = document.documentElement;

    if (darkMode) {
      html.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setDarkMode(false);
    } else {
      html.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setDarkMode(true);
    }
  };

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="w-full px-6 py-3 flex items-center justify-between sticky top-0 z-50 text-white bg-[rgb(var(--color-bg-secondary))]">

      {/* Logo */}
      <div className="text-xl font-bold">Super Clean</div>

      {/* Desktop Links */}
      <ul className="hidden md:flex space-x-6">
        <NavItem label="Home" href="#home" />
        <NavItem label="Services" href="#services" />
        <NavItem label="Booking" href="#booking" />
        <NavItem label="About" href="#about" />
        <NavItem label="Contact" href="#contact" />
      </ul>

      {/* Right Side */}
      <div className="hidden md:flex items-center gap-3">
        <button
          onClick={toggleDarkMode}
          className="px-3 py-2 rounded-lg bg-[rgb(var(--color-whiteblack))]"
        >
          {darkMode ? "🌙" : "☀️"}
        </button>

        {/* FIXED: proper link */}
        <a
          href="#booking"
          className="bg-[rgb(var(--color-bg-btn))] text-[rgb(var(--color-text))] px-4 py-2 rounded-lg font-semibold hover:bg-black/40 transition"
        >
          Book Now
        </a>
      </div>

      {/* Mobile Button */}
      <button onClick={toggleMenu} className="md:hidden text-2xl px-3 py-2">
        ☰
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-[rgb(var(--color-bg-secondary))] flex flex-col px-6 py-4 gap-4 md:hidden shadow-lg">

          <ul className="flex flex-col gap-4 list-none">
            <NavItem label="Home" href="#home" onClick={closeMenu} />
            <NavItem label="Services" href="#services" onClick={closeMenu} />
            <NavItem label="Booking" href="#booking" onClick={closeMenu} />
            <NavItem label="About" href="#about" onClick={closeMenu} />
            <NavItem label="Contact" href="#contact" onClick={closeMenu} />
          </ul>

          <button
            onClick={toggleDarkMode}
            className="px-3 py-2 rounded-lg bg-[rgb(var(--color-whiteblack))]"
          >
            {darkMode ? "🌙" : "☀️"}
          </button>

          {/* FIXED: removed invalid href on button */}
          <a
            href="#booking"
            onClick={closeMenu}
            className="bg-[rgb(var(--color-bg-btn))] text-[rgb(var(--color-text))] px-4 py-2 rounded-lg font-semibold hover:bg-black/40 transition inline-block text-center"
          >
            Book Now
          </a>

        </div>
      )}
    </nav>
  );
};

export default Navbar;