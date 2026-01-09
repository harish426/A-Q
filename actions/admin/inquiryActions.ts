"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function getTodayServiceRequests() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    try {
        const requests = await prisma.serviceRequest.findMany({
            where: {
                createdAt: {
                    gte: today,
                },
            },
            orderBy: {
                createdAt: "desc",
            },
        });
        return { success: true, data: requests };
    } catch (error) {
        console.error("Failed to fetch service requests:", error);
        return { success: false, error: "Failed to fetch requests" };
    }
}

export async function deleteServiceRequest(id: string) {
    try {
        await prisma.serviceRequest.delete({
            where: { id },
        });
        revalidatePath("/admin/inquiries");
        return { success: true };
    } catch (error) {
        console.error("Failed to delete service request:", error);
        return { success: false, error: "Failed to delete request" };
    }
}
