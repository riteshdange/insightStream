import { PrismaClient } from "@prisma/client";
import * as dotenv from "dotenv";

// Load env vars so DATABASE_URL is available
dotenv.config();

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding started...");
  await prisma.order.createMany({
    data: [
      { amount: 100, region: "North" },
      { amount: 200, region: "South" },
      { amount: 150, region: "North" },
      { amount: 300, region: "West" },
    ],
  });
  console.log("Seeding successful!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });