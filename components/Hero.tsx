"use client";

import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative h-[90vh] w-full overflow-hidden bg-[#1a1512]">
      {/* Background Image con Overlay gradiente */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=2070" 
          alt="Granos de café premium Alma Andina"
          className="h-full w-full object-cover opacity-60 transition-transform duration-[10s] hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a1512] via-transparent to-transparent" />
      </div>

      {/* Contenido */}
      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-8">
        <div className="max-w-2xl">
          <span className="mb-4 block text-sm uppercase tracking-[0.4em] text-[#d4af37] animate-fade-in-up">
            Cosecha de Origen · Edición Limitada
          </span>
          
          <h1 className="mb-6 font-serif text-6xl leading-[1.1] text-[#f8f5ef] md:text-8xl animate-fade-in-up delay-100">
            El Alma de los <br /> 
            <span className="italic">Andes</span> en tu taza.
          </h1>

          <p className="mb-10 max-w-lg text-lg leading-relaxed text-[#ddd5cb] animate-fade-in-up delay-200">
            Descubre una experiencia sensorial única con granos seleccionados a 1,800 metros de altura. Café de especialidad con notas de chocolate, caramelo y la pasión de nuestra tierra.
          </p>

          <div className="flex flex-col space-y-4 sm:flex-row sm:space-x-6 sm:space-y-0 animate-fade-in-up delay-300">
            <Link
              href="/tienda"
              className="group relative flex items-center justify-center overflow-hidden rounded-full bg-[#d4af37] px-10 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-[#1a1512] transition-all hover:bg-[#f8f5ef]"
            >
              Explorar Colección
            </Link>
            
            <Link
              href="/metodos"
              className="flex items-center justify-center rounded-full border border-[#f8f5ef]/30 px-10 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-[#f8f5ef] backdrop-blur-sm transition-all hover:bg-[#f8f5ef] hover:text-[#1a1512]"
            >
              Nuestros Métodos
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="h-[40px] w-[1px] bg-gradient-to-b from-[#d4af37] to-transparent" />
      </div>
    </section>
  );
}