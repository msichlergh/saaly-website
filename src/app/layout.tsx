import type { Metadata } from "next";
import { Geist, Inter } from "next/font/google";
import { SmoothScroll } from "@/components/SmoothScroll";
import "./globals.css";

// Saaly loads Geist 400/500/700 for headings and Inter 400/500/700 for UI text.
const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://saaly.framer.ai"),
  title: "Saaly - AI SaaS & Startups Website Framer template",
  description:
    "Saaly is a modern AI SaaS & Startup website Framer template for AI products, automation platforms, B2B SaaS products and high-growth startups to turn visitors into users. Launch a complete SaaS system with 20+ pages in hours, not weeks.",
  icons: {
    icon: [
      { url: "/seo/favicon-32.png", sizes: "32x32" },
      { url: "/seo/favicon-256.png", sizes: "256x256" },
    ],
    apple: "/seo/apple-touch-icon.png",
  },
  openGraph: {
    title: "Saaly - AI SaaS & Startups Website Framer template",
    description:
      "Build, launch & scale your business with AI. Replace manual work with intelligent automation, real-time insights, and tools that scale your startup.",
    images: ["/seo/og-image.png"],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
