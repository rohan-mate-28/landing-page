import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/common/WhatsAppButton";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Zenvio Web Solutions — Modern Websites & Digital Experiences",
  description:
    "Zenvio Web Solutions is a modern web development agency delivering fast, SEO-optimized websites using Next.js, MERN stack, and cloud technologies.",
  keywords: [
    "Zenvio Web Solutions",
    "web development agency",
    "Next.js agency",
    "MERN stack developer",
    "SEO optimized websites",
    "website design company",
  ],

  metadataBase: new URL("https://zenvioweb.in"),

  openGraph: {
    title: "Zenvio Web Solutions",
    description:
      "Premium website development agency building high-performance, scalable, and SEO-friendly digital experiences.",
    url: "https://zenvioweb.in",
    siteName: "Zenvio Web Solutions",
    images: [
      {
        url: "/preview.png", // ⬅️ add this image in /public
        width: 1200,
        height: 630,
        alt: "Zenvio Web Solutions Agency",
      },
    ],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Zenvio Web Solutions",
    description:
      "We build modern, fast and SEO-optimized websites for businesses.",
    images: ["/preview.png"],
  },

  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-96x96.png", type: "image/png", sizes: "96x96" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180" },
    ],
    other: [
      { rel: "manifest", url: "/site.webmanifest" },
      { rel: "mask-icon", url: "/favicon.svg", color: "#2563eb" },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-black`}
      >
        <Navbar />
        {children}
        <WhatsAppButton />
        <Footer />
      </body>
    </html>
  );
}
