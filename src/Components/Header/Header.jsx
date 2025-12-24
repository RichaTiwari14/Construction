// Header.jsx
import React, { useState } from "react";
import { FiArrowRight } from "react-icons/fi";
import logo from "../../Image/logo.png";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 z-50 w-full bg-black/75 backdrop-blur-md border-b border-white/10">
      {/* Top bar */}
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Left: Logo + name */}
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt="Risevo Construction Logo"
            className="h-10 w-10 rounded-full border border-white/25 object-cover shadow-sm shadow-black/40"
          />
          <div className="hidden sm:block leading-tight">
            <p className="text-[11px] font-semibold uppercase tracking-tight text-amber-300">
              Risevo
            </p>
            <p className="text-[10px] uppercase tracking-tight text-white/70">
              Construction
            </p>
          </div>
        </div>

        {/* Right: nav + CTA / hamburger */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Desktop / tablet nav */}
          <nav className="hidden md:flex items-center gap-6 text-sm text-white/85">
            <a href="#home" className="hover:text-amber-400 transition-colors">
              Home
            </a>
            <a
              href="#service"
              className="hover:text-amber-400 transition-colors"
            >
              Service
            </a>
            <a
              href="#about"
              className="hover:text-amber-400 transition-colors"
            >
              About
            </a>
          </nav>

          {/* Desktop CTA */}
          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-2 rounded-full bg-amber-400 px-5 py-2 text-xs font-semibold uppercase tracking-tight text-black shadow-md shadow-amber-500/40 transition hover:-translate-y-0.5 hover:bg-amber-300 hover:shadow-amber-400/60"
          >
            Contact
            <FiArrowRight className="h-4 w-4" />
          </a>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/30 text-white md:hidden"
            aria-label="Toggle navigation"
          >
            {menuOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu (simple, full-width, no weird transforms) */}
      {menuOpen && (
        <div className="md:hidden w-full bg-black/95 text-white border-t border-white/10">
          <nav className="mx-auto max-w-6xl px-4 sm:px-6 py-3 space-y-1 text-sm">
            <a
              href="#home"
              onClick={() => setMenuOpen(false)}
              className="block py-2 border-b border-white/10 hover:text-amber-400"
            >
              Home
            </a>
            <a
              href="#service"
              onClick={() => setMenuOpen(false)}
              className="block py-2 border-b border-white/10 hover:text-amber-400"
            >
              Service
            </a>
            <a
              href="#about"
              onClick={() => setMenuOpen(false)}
              className="block py-2 border-b border-white/10 hover:text-amber-400"
            >
              About
            </a>

            {/* Mobile CTA – large, easy to tap */}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-3 flex items-center justify-center gap-2 rounded-full bg-amber-400 px-4 py-2.5 text-xs font-semibold uppercase tracking-tight text-black shadow-md shadow-amber-500/40 transition hover:bg-amber-300"
            >
              Contact
              <FiArrowRight className="h-4 w-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;