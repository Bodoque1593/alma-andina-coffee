export default function Process() {
  const steps = [
    {
      title: "Recolección Manual",
      desc: "Solo seleccionamos los cerezos en su punto exacto de madurez.",
      icon: "🌱"
    },
    {
      title: "Tostión Artesanal",
      desc: "Tostamos en lotes pequeños para resaltar notas frutales y achocolatadas.",
      icon: "🔥"
    },
    {
      title: "Directo a tu Mesa",
      desc: "Del origen a tu taza en menos de 72 horas para máxima frescura.",
      icon: "📦"
    }
  ];

  return (
    <section className="bg-[#1a1512] py-20 text-[#f8f5ef]">
      <div className="mx-auto max-w-7xl px-8">
        <div className="grid gap-16 md:grid-cols-3">
          {steps.map((step, i) => (
            <div key={i} className="flex flex-col items-center text-center group">
              <span className="mb-6 text-4xl grayscale group-hover:grayscale-0 transition-all duration-500">
                {step.icon}
              </span>
              <h3 className="mb-4 font-serif text-xl tracking-wider">{step.title}</h3>
              <p className="text-sm leading-relaxed text-[#ddd5cb]/70">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}