import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function NegociosPage() {
  return (
    <main className="min-h-screen bg-[#1a1512] text-[#f8f5ef]">
      <Navbar />
      <div className="mx-auto max-w-5xl px-8 py-32 text-center">
        <span className="text-[#d4af37] uppercase tracking-[0.4em] text-[10px]">Aliados Alma Andina</span>
        <h1 className="mt-6 font-serif text-5xl md:text-7xl italic">Soluciones de Café para tu Empresa</h1>
        <p className="mt-8 text-lg text-[#ddd5cb]/70 leading-relaxed">
          Abastecemos hoteles, restaurantes y oficinas premium con nuestros granos de origen. 
          Presentaciones industriales de <span className="text-[#d4af37] font-bold">2.5 kg</span> para garantizar 
          frescura y rentabilidad en tu barra de café.
        </p>
        
        <div className="mt-16 grid gap-8 md:grid-cols-2 text-left">
          <div className="border border-white/10 p-8 rounded-sm">
            <h3 className="font-serif text-2xl mb-4">Marca Blanca</h3>
            <p className="text-sm text-[#ddd5cb]/60">Creamos empaques personalizados con tu marca para regalos corporativos o uso exclusivo en tu establecimiento.</p>
          </div>
          <div className="border border-white/10 p-8 rounded-sm">
            <h3 className="font-serif text-2xl mb-4">Suministro Mayorista</h3>
            <p className="text-sm text-[#ddd5cb]/60">Precios especiales por volumen en Blend Cundinamarca y Caturra Lavado del Tolima.</p>
          </div>
        </div>
        
        <button className="mt-16 bg-[#d4af37] px-12 py-5 text-[11px] font-bold uppercase tracking-widest text-[#1a1512] hover:bg-white transition-all">
          Solicitar Cotización Mayorista
        </button>
      </div>
      <Footer />
    </main>
  );
}