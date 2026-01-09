
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
    console.log("Connecting to database...");
    try {
        const listings = await prisma.tireListing.findMany({
            take: 5
        });
        console.log("Successfully fetched listings:", listings);
    } catch (e) {
        console.error("Error fetching listings:", e);
    } finally {
        await prisma.$disconnect();
    }
}

main();
