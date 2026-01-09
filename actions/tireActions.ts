"use server";

import { prisma } from "@/lib/prisma";

export async function getTireFilterOptions() {
    try {
        const widths = await prisma.tireListing.findMany({
            select: { width: true },
            distinct: ['width'],
            orderBy: { width: 'asc' },
            where: { status: 'ACTIVE' }
        });

        const aspects = await prisma.tireListing.findMany({
            select: { aspect: true },
            distinct: ['aspect'],
            orderBy: { aspect: 'asc' },
            where: { status: 'ACTIVE' }
        });

        const diameters = await prisma.tireListing.findMany({
            select: { diameter: true },
            distinct: ['diameter'],
            orderBy: { diameter: 'asc' },
            where: { status: 'ACTIVE' }
        });

        return {
            widths: widths.map(w => w.width),
            aspects: aspects.map(a => a.aspect),
            diameters: diameters.map(d => d.diameter),
        };
    } catch (error) {
        console.error("Failed to fetch tire filter options:", error);
        return { widths: [], aspects: [], diameters: [] };
    }
}
