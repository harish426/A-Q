import "dotenv/config";
import { PrismaClient } from "@prisma/client";


const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // 1. Create Default Admin User
  // Upsert ensures we don't crash if it already exists, or we can use clean create if we wiped DB
  // Since we are migrating, let's just create one.
  const admin = await prisma.adminUser.create({
    data: {
      password: "admin123",
    }
  });

  console.log("-----------------------------------------");
  console.log("✅ Admin User Created!");
  console.log(`YOUR ADMIN ID: ${admin.id}`);
  console.log("PASSWORD: admin123");
  console.log("-----------------------------------------");

  // 2. Shop Settings (Singleton)
  // ... (keep settings if needed, or remove if user wants clean slate. I'll keep settings as they are essential)
  await prisma.shopSettings.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
      // defaultInstallFee: 20.0,
      // primaryPhone: "314-351-3377",
      // wheelRepairPhone: "314-351-3377",
    },
  });

  console.log("Seeding completed.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

