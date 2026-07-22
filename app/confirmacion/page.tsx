"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { Suspense } from "react";

function ConfirmContent() {
  const searchParams = useSearchParams();
  const reference = searchParams.get("ref");

  return (
    <div className="flex flex-col items-center justify-center px-6 py-24 text-center">
      <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-amber-50 text-amber-800">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-10 w-10">
          <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
        </svg>
      </div>

      <h1 className="mb-4 text-4xl font-bold text-stone-900 italic">¡Gracias por tu compra!</h1>
      <p className="mb-8 max-w-md text-lg text-stone-600">
        Hemos recibido tu pedido. Estamos preparando los granos más selectos de nuestra tierra para enviártelos.
      </p>

      {reference && (
        <div className="mb-10 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
          <p className="text-sm uppercase tracking-widest text-stone-400">Referencia de pedido</p>
          <p className="text-xl font-mono font-bold text-stone-800">{reference}</p>
        </div>
      )}

      <Link
        href="/"
        className="rounded-full bg-stone-900 px-10 py-4 text-sm font-bold uppercase tracking-widest text-white transition hover:bg-stone-700"
      >
        Volver a la tienda
      </Link>
    </div>
  );
}

export default function ConfirmationPage() {
  return (
    <main className="min-h-screen bg-[#fcfaf7]">
      <Navbar />
      <Suspense fallback={<div className="py-24 text-center italic">Cargando confirmación...</div>}>
        <ConfirmContent />
      </Suspense>
      <Footer />
    </main>
  );
}