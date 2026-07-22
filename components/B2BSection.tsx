export default function B2BSection() {
  return (
    <section className="relative overflow-hidden bg-white py-24">
      <div className="mx-auto max-w-7xl px-8 flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1">
          <img 
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop" 
            alt="Café para oficinas premium"
            className="rounded-2xl shadow-2xl"
          />
        </div>
        <div className="flex-1 space-y-6">
          <span className="text-[11px] uppercase tracking-[0.3em] text-[#9a7b42]">Soluciones Corporativas</span>
          <h2 className="font-serif text-4xl text-[#231c18]">Alma Andina en tu Negocio</h2>
          <p className="text-stone-600 leading-relaxed">
            Ofrecemos planes de suscripción para oficinas, restaurantes y hoteles que buscan ofrecer una experiencia de café superior. También desarrollamos **Marca Blanca** con empaques personalizados.
          </p>
          <button className="border-b-2 border-[#231c18] pb-1 text-sm font-bold uppercase tracking-widest hover:text-[#9a7b42] hover:border-[#9a7b42] transition-all">
            Solicitar Catálogo B2B →
          </button>
        </div>
      </div>
    </section>
  );
}