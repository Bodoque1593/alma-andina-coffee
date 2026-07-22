"use client";

import Link from "next/link";

const FEATURED = [
  {
    id: 1,
    name: "Origen Cundinamarca",
    tag: "Notas de Chocolate & Nuez",
    price: 45000,
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Edición Altura 1800",
    tag: "Aroma Cítrico & Frutal",
    price: 52000,
    image: "https://images.unsplash.com/photo-1580915411954-282cb1b0d780?q=80&w=1974&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Reserva del Fundador",
    tag: "Cuerpo Denso & Caramelo",
    price: 68000,
    image: "https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?q=80&w=2070&auto=format&fit=crop",
  },
];

export default function FeaturedProducts() {
  return (
    <section className="bg-[#fcfaf7] py-24">
      <div className="mx-auto max-w-7xl px-8">
        <div className="mb-16 flex items-end justify-between">
          <div>
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#9a7b42]">Nuestra Selección</span>
            <h2 className="mt-2 font-serif text-4xl text-[#231c18] md:text-5xl">Lotes Especiales</h2>
          </div>
          <Link href="/tienda" className="text-[11px] uppercase tracking-[0.2em] text-[#231c18] border-b border-[#231c18] pb-1 hover:text-[#9a7b42] hover:border-[#9a7b42] transition-all">
            Ver toda la tienda
          </Link>
        </div>

        <div className="grid gap-12 md:grid-cols-3">
          {FEATURED.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              {/* Contenedor de Imagen */}
              <div className="relative mb-6 overflow-hidden aspect-[4/5] bg-[#f3f0eb]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/5" />
                
                {/* Botón rápido que aparece en hover */}
                <button className="absolute bottom-0 w-full translate-y-full bg-[#231c18] py-4 text-[10px] uppercase tracking-[0.2em] text-white transition-transform duration-300 group-hover:translate-y-0">
                  Añadir al Carrito +
                </button>
              </div>

              {/* Info del Producto */}
              <div className="text-center">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#9a7b42] mb-1">{product.tag}</p>
                <h3 className="text-xl font-medium text-[#231c18] mb-2">{product.name}</h3>
                <p className="font-light text-[#231c18]">${product.price.toLocaleString("es-CO")}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}