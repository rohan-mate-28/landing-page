"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Pricing", href: "/pricing" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="w-full fixed top-0 left-0 z-50 bg-white/80 backdrop-blur-xl shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-blue-600">
          Zenvio <span className="text-gray-900">Web Solutions</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-gray-700 hover:text-blue-600 transition font-medium"
            >
              {link.name}
            </Link>
          ))}

          <Button
            asChild
            className="bg-green-600 hover:bg-green-700 text-white rounded-xl px-6 py-2 text-sm shadow-md"
          >
            <a
              href="https://wa.me/919604795870?text=Hi%20Zenvio%20Web%2C%20I%27m%20interested%20in%20your%20website%20services.%20Please%20guide%20me."
              target="_blank"
              rel="noopener noreferrer"
            >
              Get Started
            </a>
          </Button>

        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {open && (
        <div className="md:hidden bg-white shadow-lg px-6 py-4 animate-fadeIn">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-gray-700 text-lg hover:text-blue-600 transition"
              >
                {link.name}
              </Link>
            ))}

            <Button
              asChild
              className="bg-green-600 hover:bg-green-700 text-white rounded-xl w-full py-2 mt-2"
            >
              <a
                href="https://wa.me/919604795870?text=Hi%20Zenvio%20Web%2C%20I%27m%20interested%20in%20your%20website%20services.%20Please%20guide%20me."
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Started
              </a>
            </Button>

          </div>
        </div>
      )}
    </nav>
  );
}