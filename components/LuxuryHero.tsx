import Link from "next/link";

export default function LuxuryHero() {
  return (
    <section className="relative bg-[#fcfaf7]">
      <div className="mx-auto max-w-7xl px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-[#c6a15b] mb-4">
            Alma Andina
          </p>

          <h1 className="text-5xl md:text-6xl font-semibold text-[#3b2f2f] leading-tight mb-6">
            Café premium colombiano para experiencias memorables
          </h1>

          <p className="text-lg text-[#5a4f4d] leading-8 mb-8">
            Seleccionamos cafés de origen con perfiles de especialidad y tradición,
            diseñados para hogares, restaurantes, hoteles y espacios gastronómicos.
          </p>

          <div className="flex gap-4">
            <Link
              href="/tienda"
              className="bg-[#3b2f2f] text-white px-6 py-3 rounded-full text-sm hover:bg-black"
            >
              Explorar cafés
            </Link>

            <Link
              href="/negocios"
              className="border border-[#c6a15b] text-[#c6a15b] px-6 py-3 rounded-full text-sm hover:bg-[#c6a15b] hover:text-white"
            >
              Para negocios
            </Link>
          </div>
        </div>

        <div className="rounded-[2rem] overflow-hidden shadow-lg border border-[#e5e0d8]">
          <img
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1400"
            alt="Café premium"
            className="w-full h-[500px] object-cover"
          />
        </div>
      </div>
    </section>
  );
}