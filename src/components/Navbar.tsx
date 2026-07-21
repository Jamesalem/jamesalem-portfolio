"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#about", label: "About" },
    { href: "#projects", label: "Projects" },
    { href: "#skills", label: "Skills" },
    { href: "#experience", label: "Experience" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <nav
      className={`fixed w-full left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "py-3 bg-slate-950/60 backdrop-blur-xl border-b border-slate-800/40 shadow-2xl shadow-cyan-950/10"
          : "py-6 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 md:px-12">
        {/* Logo */}
        <a
          href="#"
          className="relative font-bold text-2xl tracking-wider transition-all duration-300 group"
        >
          <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-500 bg-clip-text text-transparent group-hover:brightness-110 transition-all">
            JA
          </span>
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-300 group-hover:w-full" />
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center space-x-1 glass px-6 py-2 rounded-full border border-slate-800/60">
          {navLinks.map((link, i) => (
            <a
              key={i}
              href={link.href}
              className="text-slate-300 hover:text-cyan-400 px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 hover:bg-slate-800/30 relative group"
            >
              {link.label}
              <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-cyan-400 group-hover:w-1/2 transition-all duration-300 rounded-full" />
            </a>
          ))}
        </div>

        {/* Action Button */}
        <a
          href="#contact"
          className="hidden md:inline-flex items-center justify-center bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 hover:text-slate-950 px-6 py-2 rounded-full font-semibold text-sm transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_20px_rgba(6,182,212,0.4)]"
        >
          Let&apos;s Talk
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-full glass border border-slate-800/50 text-slate-300 hover:text-cyan-400 transition-all"
          aria-label="Toggle menu"
        >
          <svg
            className={`w-6 h-6 transition-transform duration-300 ${
              isOpen ? "rotate-90" : ""
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
            />
          </svg>
        </button>
      </div>

      {/* Mobile Navigation Dropdown */}
      {isOpen && (
        <div className="md:hidden fixed top-[72px] left-6 right-6 p-6 rounded-2xl glass border border-slate-800/60 shadow-2xl animate-fade-in-down">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link, i) => (
              <a
                key={i}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-slate-300 hover:text-cyan-400 px-4 py-2.5 rounded-xl transition-all duration-300 hover:bg-slate-800/40 text-base font-medium"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 px-4 py-3 rounded-xl font-bold transition-all text-center mt-3 shadow-[0_0_15px_rgba(6,182,212,0.3)]"
            >
              Let&apos;s Talk
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}