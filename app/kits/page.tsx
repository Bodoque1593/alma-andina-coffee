import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const KITS = [
  {
    id: 101,
    name: "Kit Ritual Andino",
    description: "Prensa Francesa + 250g de Caturra Lavado (Tolima).",
    price: 85000,
    image: "https://images.unsplash.com/photo-1544787210-28272550d540?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 102,
    name: "Kit Catación en Casa",
    description: "Trío de 250g: Bourbon Rosado, Caturra y Blend Cundinamarca.",
    price: 120000,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2070&auto=format&fit=crop"
  }
];

export default function KitsPage() {
  return (
    <main className="min-h-screen bg-[#fcfaf7]">
      <Navbar />
      <div className="mx-auto max-w-7xl px-8 py-20">
        <span className="text-[11px] uppercase tracking-[0.3em] text-[#9a7b42]">Regalos con Alma</span>
        <h1 className="mt-4 font-serif text-5xl text-[#231c18] italic">Kits & Regalos</h1>
        <p className="mt-6 max-w-2xl text-stone-600 leading-relaxed">
          Selecciones pensadas para compartir la mística de las montañas colombianas. 
          Ideales para amantes del café de especialidad.
        </p>

        <div className="mt-16 grid gap-12 md:grid-cols-2">
          {KITS.map((kit) => (
            <div key={kit.id} className="group border border-[#ddd5cb] p-4 bg-white shadow-sm hover:shadow-md transition-all">
              <div className="overflow-hidden aspect-video mb-6">
                <img src={kit.image} alt={kit.name} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <h3 className="text-2xl font-serif text-[#231c18]">{kit.name}</h3>
              <p className="mt-2 text-stone-500 text-sm">{kit.description}</p>
              <p className="mt-4 font-bold text-[#231c18]">${kit.price.toLocaleString('es-CO')}</p>
              <button className="mt-6 w-full bg-[#231c18] py-3 text-[10px] uppercase tracking-widest text-white hover:bg-[#d4af37] transition-colors">
                Ver Detalles del Kit
              </button>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </main>
  );
}