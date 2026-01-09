"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { saveUploadedFile } from "@/lib/fileUpload";

export async function createService(formData: FormData) {
    const serviceName = formData.get("name") as string;
    const description = formData.get("description") as string;
    const labourPrice = parseFloat(formData.get("priceOldParts") as string) || 0; // Keeping schema naming standard
    const partsPrice = parseFloat(formData.get("priceNewParts") as string) || 0;
    const linkedOfferId = formData.get("linkedOfferId") as string;

    // Handle Images (Optional for now as per schema)
    // const imageFiles = formData.getAll("images") as File[];
    // ... logic for images if we add them to schema later

    try {
        await prisma.serviceOffer.create({
            data: {
                serviceName,
                description,
                labourPrice,
                partsPrice,
                offerId: linkedOfferId && linkedOfferId !== "0" ? linkedOfferId : null,
            }
        });

        revalidatePath("/admin/services");
        revalidatePath("/services");
        return { success: true };
    } catch (e) {
        console.error(e);
        return { success: false, error: "Failed to create service" };
    }
}

export async function updateService(id: string, formData: FormData) {
    const serviceName = formData.get("name") as string;
    const description = formData.get("description") as string;
    const labourPrice = parseFloat(formData.get("priceOldParts") as string) || 0;
    const partsPrice = parseFloat(formData.get("priceNewParts") as string) || 0;
    const linkedOfferId = formData.get("linkedOfferId") as string;

    try {
        await prisma.serviceOffer.update({
            where: { id },
            data: {
                serviceName,
                description,
                labourPrice,
                partsPrice,
                offerId: linkedOfferId && linkedOfferId !== "0" ? linkedOfferId : null,
            }
        });
        revalidatePath("/admin/services");
        revalidatePath("/services");
        return { success: true };
    } catch (e) {
        console.error(e);
        return { success: false, error: "Failed to update service" };
    }
}

export async function deleteService(id: string) {
    try {
        await prisma.serviceOffer.delete({
            where: { id }
        });
        revalidatePath("/admin/services");
        revalidatePath("/services");
        return { success: true };
    } catch (e) {
        console.error(e);
        return { success: false, error: "Failed to delete service" };
    }
}
