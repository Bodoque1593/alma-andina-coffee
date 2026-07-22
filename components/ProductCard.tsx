"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { motion } from "framer-motion";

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

export default function ProductCard({ product }: { product: Product }) {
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
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className="group"
    >
      <Link href={`/producto/${product.slug}`} className="block overflow-hidden bg-white">
        <img
          src={product.image}
          alt={product.name}
          className="h-[340px] w-full object-cover transition duration-500 ease-out group-hover:scale-[1.04]"
        />
      </Link>

      <div className="pt-5 text-center">
        <p className="mb-2 text-[11px] uppercase tracking-[0.18em] text-[#9a7b42]">
          {product.category} · {product.presentation}
        </p>

        <Link href={`/producto/${product.slug}`}>
          <h3 className="text-[18px] font-semibold uppercase tracking-[0.08em] text-[#231c18] transition hover:text-[#9a7b42]">
            {product.name}
          </h3>
        </Link>

        <p className="mt-3 text-[14px] text-[#6d655f]">
          ${product.price.toLocaleString("es-CO")}
        </p>

        <button
          onClick={handleAddToCart}
          className={`mt-4 border-b pb-1 text-[12px] font-medium uppercase tracking-[0.16em] transition duration-300 ${
            added
              ? "border-[#9a7b42] text-[#9a7b42]"
              : "border-[#231c18] text-[#231c18] hover:border-[#9a7b42] hover:text-[#9a7b42] hover:tracking-[0.22em]"
          }`}
        >
          {added ? "Added" : "Add to cart"}
        </button>
      </div>
    </motion.article>
  );
}