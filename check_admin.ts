
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
    const admins = await prisma.adminUser.findMany();
    console.log("Admin Users found:", admins.length);
    admins.forEach((admin, idx) => {
        console.log(`Admin ${idx + 1}:`);
        console.log(`  ID: ${admin.id}`);
        console.log(`  Password (Raw): ${JSON.stringify(admin.password)}`);
    });
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
