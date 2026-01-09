"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { saveUploadedFile } from "@/lib/fileUpload";

export async function createTireListing(formData: FormData) {
    const width = parseInt(formData.get("width") as string);
    const aspect = parseInt(formData.get("aspect") as string);
    const diameter = parseInt(formData.get("diameter") as string);
    const brand = formData.get("brand") as string;
    const model = formData.get("model") as string;
    const condition = formData.get("condition") as string;
    const price = parseFloat(formData.get("price") as string);
    const quantity = parseInt(formData.get("quantity") as string) || 1;
    const notes = formData.get("notes") as string;

    // Handle Images
    const imageFiles = formData.getAll("images") as File[];
    const imageUrls: string[] = [];

    for (const file of imageFiles) {
        if (file.size > 0) {
            const url = await saveUploadedFile(file);
            imageUrls.push(url);
        }
    }

    try {


        await prisma.tireListing.create({
            data: {
                width, aspect, diameter, brand, model, condition,
                status: "ACTIVE",
                installedPriceBeforeTax: price,
                quantity,
                notes,
                images: JSON.stringify(imageUrls),
            }
        });

        revalidatePath("/admin/tires");
        revalidatePath("/tires");
        return { success: true };
    } catch (e) {
        console.error(e);
        return { success: false, error: "Failed to create listing" };
    }
}

export async function replaceTireListing(oldId: string, formData: FormData) {
    const width = parseInt(formData.get("width") as string); // locked from UI but passed
    const aspect = parseInt(formData.get("aspect") as string);
    const diameter = parseInt(formData.get("diameter") as string);

    const brand = formData.get("brand") as string;
    const model = formData.get("model") as string;
    const condition = formData.get("condition") as string;
    const price = parseFloat(formData.get("price") as string);
    const quantity = parseInt(formData.get("quantity") as string) || 1;

    // Handle Images
    const imageFiles = formData.getAll("images") as File[];
    const imageUrls: string[] = [];

    for (const file of imageFiles) {
        if (file.size > 0) {
            const url = await saveUploadedFile(file);
            imageUrls.push(url);
        }
    }

    try {
        // 1. Archive old
        await prisma.tireListing.update({
            where: { id: oldId },
            data: { status: "ARCHIVED" }
        });

        // 2. Create new
        await prisma.tireListing.create({
            data: {
                width, aspect, diameter, brand, model, condition,
                status: "ACTIVE",
                installedPriceBeforeTax: price,
                quantity,
                images: JSON.stringify(imageUrls),
            }
        });

        revalidatePath("/admin/tires");
        revalidatePath("/tires");
        return { success: true };
    } catch (e) {
        console.error(e);
        return { success: false, error: "Failed to replace listing" };
    }
}

export async function toggleTireStatus(id: string, currentStatus: string) {
    const newStatus = currentStatus === "ACTIVE" ? "ARCHIVED" : "ACTIVE";
    try {
        await prisma.tireListing.update({
            where: { id },
            data: { status: newStatus }
        });
        revalidatePath("/admin/tires");
        revalidatePath("/tires");
        return { success: true };
    } catch (e) {
        return { success: false };
    }
}

export async function updateTireStock(id: string, newQuantity: number) {
    try {
        await prisma.tireListing.update({
            where: { id },
            data: { quantity: newQuantity }
        });
        revalidatePath("/admin/tires");
        revalidatePath("/tires");
        return { success: true };
    } catch (e) {
        console.error(e);
        return { success: false, error: "Failed to update stock" };
    }
}

export async function deleteTireListing(id: string) {
    try {
        await prisma.tireListing.delete({
            where: { id }
        });
        revalidatePath("/admin/tires");
        revalidatePath("/tires");
        return { success: true };
    } catch (e) {
        console.error(e);
        return { success: false, error: "Failed to delete listing" };
    }
}

export async function updateTireListing(id: string, formData: FormData) {
    const brand = formData.get("brand") as string;
    const model = formData.get("model") as string;
    const condition = formData.get("condition") as string;
    const price = parseFloat(formData.get("price") as string);
    const quantity = parseInt(formData.get("quantity") as string);

    try {
        await prisma.tireListing.update({
            where: { id },
            data: {
                brand,
                model,
                condition,
                installedPriceBeforeTax: price,
                quantity,
            }
        });
        revalidatePath("/admin/tires");
        revalidatePath("/tires");
        return { success: true };
    } catch (e) {
        console.error(e);
        return { success: false, error: "Failed to update listing" };
    }
}
