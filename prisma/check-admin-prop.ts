import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    console.log('Checking prisma.adminUser...');
    // @ts-ignore
    if (prisma.adminUser) {
        console.log('✅ prisma.adminUser exists!');
        // @ts-ignore
        const count = await prisma.adminUser.count();
        console.log(`Count: ${count}`);
    } else {
        console.log('❌ prisma.adminUser does NOT exist');
        console.log('Keys on prisma:', Object.keys(prisma));
    }
}

main()
    .catch(e => console.error(e))
    .finally(async () => await prisma.$disconnect())
