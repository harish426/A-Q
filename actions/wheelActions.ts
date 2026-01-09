"use server";

import { prisma } from "@/lib/prisma";

export async function getAvailableWheelOptions() {
    try {
        // Fetch valid options from database
        // We use groupBy or distinct to get unique values

        const [diameters, widths, boltPatterns] = await Promise.all([
            prisma.wheelListing.findMany({
                select: { diameter: true },
                distinct: ['diameter'],
                orderBy: { diameter: 'asc' },
                where: { status: 'ACTIVE' }
            }),
            prisma.wheelListing.findMany({
                select: { width: true },
                distinct: ['width'],
                orderBy: { width: 'asc' },
                where: { status: 'ACTIVE' }
            }),
            prisma.wheelListing.findMany({
                select: { boltPattern: true },
                distinct: ['boltPattern'],
                orderBy: { boltPattern: 'asc' },
                where: { status: 'ACTIVE' }
            })
        ]);

        return {
            diameters: diameters.map(d => d.diameter),
            widths: widths.map(w => w.width),
            boltPatterns: boltPatterns.map(bp => bp.boltPattern).filter(Boolean) // Filter out any empty/null if they exist
        };

    } catch (error) {
        console.error("Error fetching wheel options:", error);
        return {
            diameters: [] as number[],
            widths: [] as number[],
            boltPatterns: [] as string[]
        };
    }
}

export async function getWheels(filters: { diameter?: string, width?: string, boltPattern?: string }) {
    try {
        const where: any = { status: 'ACTIVE' };

        if (filters.diameter) {
            where.diameter = parseFloat(filters.diameter);
        }
        if (filters.width) {
            where.width = parseFloat(filters.width);
        }
        if (filters.boltPattern) {
            where.boltPattern = filters.boltPattern;
        }

        const wheels = await prisma.wheelListing.findMany({
            where,
            orderBy: { createdAt: 'desc' }
        });

        return wheels;
    } catch (error) {
        console.error("Error fetching wheels:", error);
        return [];
    }
}