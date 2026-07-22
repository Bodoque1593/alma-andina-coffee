import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function MetodosPage() {
  const metodos = [
    { nombre: "Prensa Francesa", desc: "Resalta el cuerpo y los aceites naturales del Bourbon Rosado de Pasto.", tiempo: "4 min" },
    { nombre: "V60 / Filtrado", desc: "Ideal para la acidez brillante de nuestro Caturra Lavado del Tolima.", tiempo: "3 min" },
    { nombre: "Greca de Lujo", desc: "El sabor tradicional colombiano, perfecto para el Blend Cundinamarca.", tiempo: "5 min" }
  ];

  return (
    <main className="min-h-screen bg-[#fcfaf7]">
      <Navbar />
      <div className="mx-auto max-w-7xl px-8 py-20">
        <h1 className="font-serif text-5xl text-[#231c18] text-center mb-16">El Arte de Preparar</h1>
        <div className="grid gap-8 md:grid-cols-3">
          {metodos.map((m) => (
            <div key={m.nombre} className="border-t border-[#ddd5cb] pt-8">
              <h3 className="font-serif text-2xl text-[#9a7b42] mb-4">{m.nombre}</h3>
              <p className="text-stone-600 text-sm leading-relaxed mb-4">{m.desc}</p>
              <span className="text-[10px] uppercase tracking-widest font-bold">Tiempo: {m.tiempo}</span>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </main>
  );
}