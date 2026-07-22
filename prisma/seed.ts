import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const connectionString = process.env.DATABASE_URL!;

const pool = new Pool({
  connectionString,
});

const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({
  adapter,
});

async function main() {
  await prisma.product.createMany({
    data: [
      {
        name: "Café Especialidad Nariño 340g",
        slug: "cafe-especialidad-narino-340g",
        category: "Especialidad",
        presentation: "Molido",
        price: 32000,
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085",
        description: "Café de especialidad de Nariño con notas dulces.",
        origin: "Nariño",
        roast: "Medio",
      },
      {
        name: "Café Tradicional Especial Líbano 500g",
        slug: "cafe-tradicional-libano-500g",
        category: "Tradicional",
        presentation: "Molido",
        price: 22000,
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93",
        description: "Café tradicional colombiano equilibrado.",
        origin: "Líbano",
        roast: "Medio oscuro",
      },
      {
        name: "Café Especialidad Nariño 1 Libra",
        slug: "cafe-especialidad-narino-1-libra",
        category: "Especialidad",
        presentation: "Grano",
        price: 58000,
        image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e",
        description: "Presentación en libra de café especialidad.",
        origin: "Nariño",
        roast: "Medio",
      },
    ],
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
    await pool.end();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    await pool.end();
    process.exit(1);
  });