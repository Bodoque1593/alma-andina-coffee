"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import FadeIn from "./FadeIn";

type Product = {
  id: number;
  name: string;
  slug: string;
  category: string;
  presentation: string;
  price: number;
  image: string;
  description: string;
  origin: string;
  roast: string;
};

export default function ProductDetailClient({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 1000);
  };

  return (
    <section className="bg-[#f8f5ef]">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="mb-8 text-[12px] uppercase tracking-[0.16em] text-[#6d655f]">
          <Link href="/tienda" className="hover:text-[#9a7b42]">
            Shop
          </Link>
          <span className="mx-2">/</span>
          <span className="text-[#231c18]">{product.name}</span>
        </div>

        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <FadeIn>
            <div className="overflow-hidden bg-white">
              <img
                src={product.image}
                alt={product.name}
                className="h-[620px] w-full object-cover"
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.08}>
            <div className="max-w-xl">
              <p className="mb-3 text-[11px] uppercase tracking-[0.22em] text-[#9a7b42]">
                {product.category} · {product.presentation}
              </p>

              <h1 className="mb-5 text-4xl font-semibold uppercase tracking-[0.06em] text-[#231c18]">
                {product.name}
              </h1>

              <p className="mb-6 text-[22px] font-semibold text-[#231c18]">
                ${product.price.toLocaleString("es-CO")}
              </p>

              <p className="mb-8 text-[16px] leading-8 text-[#5f5651]">
                {product.description}
              </p>

              <div className="mb-10 grid grid-cols-2 gap-4 border-y border-[#ddd5cb] py-8">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#9a7b42]">
                    Origin
                  </p>
                  <p className="mt-2 text-[16px] text-[#231c18]">
                    {product.origin}
                  </p>
                </div>

                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#9a7b42]">
                    Roast
                  </p>
                  <p className="mt-2 text-[16px] text-[#231c18]">
                    {product.roast}
                  </p>
                </div>

                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#9a7b42]">
                    Type
                  </p>
                  <p className="mt-2 text-[16px] text-[#231c18]">
                    {product.category}
                  </p>
                </div>

                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#9a7b42]">
                    Format
                  </p>
                  <p className="mt-2 text-[16px] text-[#231c18]">
                    {product.presentation}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <button
                  onClick={handleAddToCart}
                  className={`min-w-[180px] px-6 py-4 text-[12px] font-medium uppercase tracking-[0.18em] transition ${
                    added
                      ? "bg-[#9a7b42] text-white"
                      : "bg-[#231c18] text-white hover:bg-[#9a7b42]"
                  }`}
                >
                  {added ? "Added to cart" : "Add to cart"}
                </button>

                <Link
                  href="/tienda"
                  className="min-w-[180px] border border-[#231c18] px-6 py-4 text-center text-[12px] font-medium uppercase tracking-[0.18em] text-[#231c18] transition hover:border-[#9a7b42] hover:text-[#9a7b42]"
                >
                  Back to shop
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.12}>
          <div className="mt-20 border-t border-[#ddd5cb] pt-14">
            <div className="grid gap-12 lg:grid-cols-2">
              <div>
                <p className="mb-3 text-[11px] uppercase tracking-[0.22em] text-[#9a7b42]">
                  Café para tu marca
                </p>

                <h2 className="mb-5 text-3xl font-semibold uppercase tracking-[0.06em] text-[#231c18]">
                  Desarrolla tu propio café premium
                </h2>

                <p className="mb-6 text-[16px] leading-8 text-[#5f5651]">
                  En Alma Andina acompañamos a restaurantes, hoteles,
                  cafeterías y marcas a desarrollar su propio café premium.
                  Seleccionamos el perfil, definimos el concepto y creamos una
                  propuesta que aporte valor real a tu negocio.
                </p>

                <div className="mb-8 grid gap-3 text-[15px] text-[#5f5651]">
                  <p>• Curaduría de origen y perfil sensorial</p>
                  <p>• Desarrollo de blend exclusivo o café de especialidad</p>
                  <p>• Diseño de marca, etiqueta y empaque</p>
                  <p>• Suministro consistente para tu operación</p>
                </div>

                <Link
                  href="/negocios"
                  className="inline-block border border-[#231c18] px-6 py-4 text-[12px] font-medium uppercase tracking-[0.18em] text-[#231c18] transition hover:border-[#9a7b42] hover:text-[#9a7b42]"
                >
                  Crear mi marca
                </Link>
              </div>

              <div className="overflow-hidden bg-white">
                <img
                  src="/images/private-label.jpg"
                  alt="Café marca propia Alma Andina"
                  className="h-[420px] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.16}>
          <div className="mt-16 border-t border-[#ddd5cb] pt-8">
            <p className="mb-3 text-[11px] uppercase tracking-[0.22em] text-[#9a7b42]">
              Alma Andina
            </p>

            <p className="max-w-4xl text-[15px] leading-8 text-[#6d655f]">
              Café premium colombiano pensado para hogares, restaurantes,
              hoteles y espacios que buscan una experiencia elegante,
              consistente y de origen. Trabajamos con blends propios,
              especialidades seleccionadas y soluciones para marcas que desean
              desarrollar su propia línea de café.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}