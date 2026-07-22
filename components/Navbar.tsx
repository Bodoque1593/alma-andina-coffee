"use client";
import { useState } from "react";
import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { totalItems } = useCart();
  const [isOpen, setIsOpen] = useState(false);

  const navigation = [
    {
      name: "Café",
      href: "/tienda",
      submenu: [
        { name: "Ver Todos", href: "/tienda" },
        { name: "Cafés de Origen", href: "/tienda?categoria=origen" },
        { name: "Ediciones Especiales", href: "/tienda?categoria=especial" },
        { name: "Por Menos de $40.000", href: "/tienda?precio=bajo" },
      ],
    },
    { name: "Kits & Regalos", href: "/kits" },
    { name: "Métodos", href: "/metodos" },
    // "Suscripciones" eliminado como pidió
    { name: "Para Negocios", href: "/negocios" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-[#ddd5cb] bg-[#fcfaf7]/90 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex h-20 items-center justify-between">
          
          {/* Logo */}
          <Link href="/" className="group">
            <h1 className="font-serif text-2xl tracking-[0.15em] text-[#231c18] group-hover:text-[#d4af37] transition-colors">
              ALMA ANDINA
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:gap-10">
            {navigation.map((item) => (
              <div key={item.name} className="group relative py-2">
                <Link
                  href={item.href}
                  className="flex items-center gap-1 text-[13px] font-medium uppercase tracking-[0.1em] text-[#6d655f] hover:text-[#231c18]"
                >
                  {item.name}
                  {item.submenu && (
                    <svg className="w-3 h-3 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  )}
                </Link>

                {item.submenu && (
                  <div className="absolute left-0 top-full hidden w-52 bg-white p-4 shadow-xl border border-[#eee] group-hover:block animate-in fade-in slide-in-from-top-2">
                    {item.submenu.map((sub) => (
                      <Link
                        key={sub.name}
                        href={sub.href}
                        className="block py-2 text-sm text-[#6d655f] hover:text-[#d4af37] transition-colors"
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Carrito con texto "Tu Carrito" */}
          <div className="flex items-center gap-6">
            <Link href="/carrito" className="group relative flex items-center gap-2 p-2 text-[#231c18] hover:text-[#d4af37] transition-colors">
              <span className="text-[13px] font-medium uppercase tracking-[0.1em] text-[#6d655f] group-hover:text-[#231c18]">
                Tu Carrito
              </span>
              <div className="relative">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.112 16.853a.5.5 0 01-.5.533H4.03a.5.5 0 01-.5-.533L4.642 8.507a.5.5 0 01.5-.473H18.89a.5.5 0 01.5.473z" />
                </svg>
                {totalItems > 0 && (
                  <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#d4af37] text-[10px] font-bold text-white shadow-sm">
                    {totalItems}
                  </span>
                )}
              </div>
            </Link>

            <button 
              className="lg:hidden p-2 text-[#231c18]" 
              onClick={() => setIsOpen(!isOpen)}
            >
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-[#fcfaf7] border-t border-[#ddd5cb] px-6 py-8 space-y-6">
          {navigation.map((item) => (
            <div key={item.name}>
              <Link
                href={item.href}
                className="block text-lg font-medium text-[#231c18] uppercase tracking-wider"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
              {item.submenu && (
                <div className="mt-2 ml-4 border-l border-[#ddd5cb] pl-4 space-y-2">
                  {item.submenu.map((sub) => (
                    <Link
                      key={sub.name}
                      href={sub.href}
                      className="block text-sm text-[#6d655f]"
                      onClick={() => setIsOpen(false)}
                    >
                      {sub.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </nav>
  );
}