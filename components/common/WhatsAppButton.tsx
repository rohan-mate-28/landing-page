"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const phoneNumber = "919604795870"; // Replace with your WhatsApp number
  const message = encodeURIComponent(
    "Hi, I’m interested in your web development services."
  );

  return (
    <Link
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      className="fixed bottom-6 right-6 z-50"
    >
      <div className="flex items-center gap-3 bg-[#25D366] hover:bg-[#1ebe5d] text-white px-5 py-3 rounded-full shadow-xl transition-all">
        {/* WhatsApp SVG */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          fill="white"
          className="w-6 h-6"
        >
          <path d="M16 .4C7.3.4.2 7.5.2 16.2c0 2.8.7 5.4 2.1 7.8L.1 31.6l7.8-2.1c2.3 1.3 4.9 2 7.6 2 8.7 0 15.8-7.1 15.8-15.8C31.3 7.5 24.2.4 16 .4zm0 28.7c-2.4 0-4.7-.6-6.7-1.8l-.5-.3-4.6 1.2 1.2-4.5-.3-.5c-1.3-2-2-4.4-2-6.9C3.1 8.9 9.1 2.9 16 2.9s12.9 6 12.9 13.3c0 7.4-6 13.5-12.9 13.5zm7.4-10.1c-.4-.2-2.2-1.1-2.6-1.2-.4-.1-.7-.2-1 .2-.3.4-1.1 1.2-1.3 1.5-.2.3-.5.3-.9.1-.4-.2-1.8-.7-3.4-2.2-1.2-1.1-2-2.4-2.2-2.8-.2-.4 0-.6.2-.8.2-.2.4-.5.6-.7.2-.2.3-.4.4-.7.1-.2.1-.5 0-.7-.1-.2-1-2.5-1.4-3.4-.4-.9-.7-.8-1-.8h-.8c-.3 0-.7.1-1.1.5-.4.4-1.4 1.3-1.4 3.1 0 1.8 1.4 3.6 1.6 3.9.2.3 2.8 4.4 6.8 6.1.9.4 1.6.7 2.2.9.9.3 1.7.3 2.4.2.7-.1 2.2-.9 2.5-1.7.3-.8.3-1.5.2-1.7-.1-.2-.4-.3-.8-.5z" />
        </svg>

        <span className="hidden md:block font-semibold">
          WhatsApp
        </span>
      </div>
    </Link>
  );
}
