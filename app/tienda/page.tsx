import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import StoreContent from "../../components/StoreContent";
import { prisma } from "../../lib/prisma";

export default async function TiendaPage() {
  const products = await prisma.product.findMany({
    where: {
      active: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <main className="min-h-screen bg-[#f8f5ef]">
      <Navbar />

      <section className="mx-auto max-w-7xl px-6 py-14">
        <p className="mb-3 text-[11px] uppercase tracking-[0.22em] text-[#9a7b42]">
          100% Colombian Coffee
        </p>

        <h1 className="mb-3 text-3xl font-semibold uppercase tracking-[0.08em] text-[#231c18]">
          Products
        </h1>

        <p className="mb-12 max-w-3xl text-[15px] leading-7 text-[#6d655f]">
          Alma Andina desarrolla una línea de café premium colombiano para hogares,
          restaurantes, hoteles y marcas que buscan consistencia, elegancia y origen.
        </p>

        <StoreContent products={products} />
      </section>

      <Footer />
    </main>
  );
}