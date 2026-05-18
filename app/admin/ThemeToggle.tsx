"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {

  const [dark, setDark] =
    useState(false);

  // INITIAL LOAD
  useEffect(() => {

    const savedTheme =
      localStorage.getItem("theme");

    // IF USER ALREADY CHOSE A THEME
    if (savedTheme) {

      const isDark =
        savedTheme === "dark";

      setDark(isDark);

      document.documentElement.classList.toggle(
        "dark",
        isDark
      );

      return;
    }

    // OTHERWISE USE SYSTEM THEME
    const mediaQuery =
      window.matchMedia(
        "(prefers-color-scheme: dark)"
      );

    const systemDark =
      mediaQuery.matches;

    setDark(systemDark);

    document.documentElement.classList.toggle(
      "dark",
      systemDark
    );

  }, []);

  // TOGGLE MANUALLY
  const toggleTheme = () => {

    const newDark =
      !dark;

    setDark(newDark);

    document.documentElement.classList.toggle(
      "dark",
      newDark
    );

    localStorage.setItem(
      "theme",
      newDark
        ? "dark"
        : "light"
    );
  };

  return (
    <button
      onClick={toggleTheme}
      className="
        relative
        w-16
        h-9
        rounded-full
        transition-all duration-300
        border border-white/10
        shadow-inner
        flex items-center
        px-1
        bg-zinc-300 dark:bg-zinc-800
      "
    >

      {/* SUN */}
      <Sun
        size={14}
        className="
          absolute left-2
          text-yellow-500
          opacity-70
        "
      />

      {/* MOON */}
      <Moon
        size={14}
        className="
          absolute right-2
          text-white
          opacity-70
        "
      />

      {/* TOGGLE BALL */}
      <div
        className={`
          absolute
          w-7
          h-7
          rounded-full
          bg-white
          shadow-lg
          transition-all duration-300
          flex items-center justify-center
          ${dark
            ? "translate-x-7"
            : "translate-x-0"}
        `}
      >

        {dark ? (
          <Moon
            size={14}
            className="text-zinc-900"
          />
        ) : (
          <Sun
            size={14}
            className="text-yellow-500"
          />
        )}

      </div>
    </button>
  );
}