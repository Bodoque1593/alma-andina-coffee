export default function CollectionsSection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        
        <h2 className="text-3xl font-semibold text-[#3b2f2f] mb-12">
          Nuestras líneas
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="p-6 border border-[#e5e0d8] rounded-3xl hover:shadow-md">
            <h3 className="text-xl font-semibold mb-3 text-[#3b2f2f]">
              Alma Andina Blend
            </h3>
            <p className="text-sm text-[#5a4f4d]">
              Nuestro perfil insignia. Balanceado, elegante y consistente.
              Ideal para establecimientos.
            </p>
          </div>

          <div className="p-6 border border-[#e5e0d8] rounded-3xl hover:shadow-md">
            <h3 className="text-xl font-semibold mb-3 text-[#3b2f2f]">
              Caturra Especialidad
            </h3>
            <p className="text-sm text-[#5a4f4d]">
              Perfil limpio y dulce. Café de origen para paladares exigentes.
            </p>
          </div>

          <div className="p-6 border border-[#e5e0d8] rounded-3xl hover:shadow-md">
            <h3 className="text-xl font-semibold mb-3 text-[#3b2f2f]">
              Bourbon Rosado
            </h3>
            <p className="text-sm text-[#5a4f4d]">
              Lotes especiales con notas complejas y perfil premium.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}