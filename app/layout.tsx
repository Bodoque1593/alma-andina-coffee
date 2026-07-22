import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "../context/CartContext"; // 1. Importamos el Provider
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Alma Andina - Café Premium",
  description: "E-commerce de café de lujo colombiano",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {/* 2. ENVOLVEMOS TODO EL CONTENIDO AQUÍ */}
        <CartProvider>
          {children}
        </CartProvider>
        
        <Script 
          src="https://checkout.wompi.co/widget.js" 
          strategy="afterInteractive" 
        />
      </body>
    </html>
  );
}