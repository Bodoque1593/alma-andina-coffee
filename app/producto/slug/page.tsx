import Footer from "../../../components/Footer";
import Navbar from "../../../components/Navbar";
import ProductDetailClient from "../../../components/ProductDetailClient";
import { prisma } from "../../../lib/prisma";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;

  const product = await prisma.product.findUnique({
    where: {
      slug,
    },
  });

  if (!product || !product.active) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#f8f5ef]">
      <Navbar />
      <ProductDetailClient
        product={{
          id: product.id,
          name: product.name,
          slug: product.slug,
          category: product.category,
          presentation: product.presentation,
          price: product.price,
          image: product.image,
          description: product.description,
          origin: product.origin,
          roast: product.roast,
        }}
      />
      <Footer />
    </main>
  );
}