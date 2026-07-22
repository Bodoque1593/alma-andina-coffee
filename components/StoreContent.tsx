"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import ProductCard from "./ProductCard";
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

type Props = {
  products: Product[];
};

type Category = "Todos" | "Especialidad" | "Tradicional";

const filters: Category[] = ["Todos", "Especialidad", "Tradicional"];

export default function StoreContent({ products }: Props) {
  const searchParams = useSearchParams();
  const categoriaUrl = searchParams.get("categoria");

  const activeCategory: Category =
    categoriaUrl === "Especialidad" || categoriaUrl === "Tradicional"
      ? categoriaUrl
      : "Todos";

  const filteredProducts = useMemo(() => {
    if (activeCategory === "Todos") return products;
    return products.filter((product) => product.category === activeCategory);
  }, [activeCategory, products]);

  return (
    <>
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#ddd5cb] pb-5">
        <div className="flex flex-wrap gap-4">
          {filters.map((filter) => {
            const href =
              filter === "Todos"
                ? "/tienda"
                : `/tienda?categoria=${encodeURIComponent(filter)}`;

            const isActive = activeCategory === filter;

            return (
              <Link
                key={filter}
                href={href}
                className={`text-[12px] uppercase tracking-[0.16em] transition ${
                  isActive
                    ? "text-[#231c18]"
                    : "text-[#6d655f] hover:text-[#9a7b42]"
                }`}
              >
                {filter}
              </Link>
            );
          })}
        </div>

        <div className="text-[12px] uppercase tracking-[0.14em] text-[#6d655f]">
          {filteredProducts.length} products
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="py-20 text-center text-[#6d655f]">
          No hay productos en esta categoría.
        </div>
      ) : (
        <div className="grid gap-x-8 gap-y-16 md:grid-cols-2 xl:grid-cols-4">
          {filteredProducts.map((product, index) => (
            <FadeIn key={product.id} delay={index * 0.05}>
              <ProductCard product={product} />
            </FadeIn>
          ))}
        </div>
      )}
    </>
  );
}