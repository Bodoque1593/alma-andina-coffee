import Link from "next/link";
import FadeIn from "./FadeIn";

const collections = [
  {
    title: "Alma Andina Blend",
    text: "Nuestro perfil insignia, balanceado y elegante para hogares y establecimientos.",
    href: "/tienda?categoria=Tradicional",
  },
  {
    title: "Speciality Coffees",
    text: "Lotes de Caturra y Bourbon Rosado con perfiles más complejos y expresivos.",
    href: "/tienda?categoria=Especialidad",
  },
  {
    title: "Brewing Methods",
    text: "Chemex, prensa francesa, sifón japonés y accesorios para una experiencia premium.",
    href: "/metodos",
  },
];

export default function ShopCollections() {
  return (
    <section className="mb-16 grid gap-6 md:grid-cols-3">
      {collections.map((item, index) => (
        <FadeIn key={item.title} delay={index * 0.05}>
          <Link
            href={item.href}
            className="block border border-[#ddd5cb] bg-white p-8 transition hover:border-[#9a7b42] hover:shadow-sm"
          >
            <p className="mb-3 text-[11px] uppercase tracking-[0.18em] text-[#9a7b42]">
              Collection
            </p>

            <h3 className="mb-4 text-[22px] font-semibold uppercase tracking-[0.06em] text-[#231c18]">
              {item.title}
            </h3>

            <p className="text-[15px] leading-7 text-[#6d655f]">
              {item.text}
            </p>

            <div className="mt-6 text-[12px] uppercase tracking-[0.16em] text-[#231c18]">
              Explore
            </div>
          </Link>
        </FadeIn>
      ))}
    </section>
  );
}