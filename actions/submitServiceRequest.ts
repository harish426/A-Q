"use server";

import { prisma } from "@/lib/prisma";

export async function submitServiceRequest(formData: FormData) {
    const name = formData.get("name") as string;
    const phone = formData.get("phone") as string;
    const serviceType = formData.get("serviceType") as string;
    const issue = formData.get("issue") as string;
    const vehicle = formData.get("vehicle") as string;

    if (!name || !phone || !serviceType) {
        return { success: false, message: "Missing required fields" };
    }

    try {
        await prisma.serviceRequest.create({
            data: {
                contactName: name,
                phone,
                serviceType,
                issue,
                vehicleInfo: vehicle,
                status: "NEW",
            },
        });
        return { success: true, message: "Request received!" };
    } catch (e) {
        console.error(e);
        return { success: false, message: "Server error" };
    }
}
