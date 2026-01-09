"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { saveUploadedFile } from "@/lib/fileUpload";

export async function createWheelListing(formData: FormData) {
    const diameter = parseInt(formData.get("diameter") as string);
    const width = parseFloat(formData.get("width") as string);
    const boltPattern = formData.get("boltPattern") as string;
    const brand = formData.get("brand") as string;
    const model = formData.get("model") as string;
    const finish = formData.get("finish") as string;
    const condition = formData.get("condition") as string;
    const price = parseFloat(formData.get("price") as string);
    const quantity = parseInt(formData.get("quantity") as string) || 4;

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
        await prisma.wheelListing.create({
            data: {
                diameter, width, boltPattern, brand, model, finish, condition,
                status: "ACTIVE",
                price,
                quantity,
                images: JSON.stringify(imageUrls),
            }
        });

        revalidatePath("/admin/wheels");
        revalidatePath("/wheels");
        return { success: true };
    } catch (e) {
        console.error(e);
        return { success: false, error: "Failed to create listing" };
    }
}

export async function replaceWheelListing(oldId: string, formData: FormData) {
    // Locked fields
    const diameter = parseInt(formData.get("diameter") as string);
    const width = parseFloat(formData.get("width") as string);
    const boltPattern = formData.get("boltPattern") as string;

    const brand = formData.get("brand") as string;
    const model = formData.get("model") as string;
    const finish = formData.get("finish") as string;
    const condition = formData.get("condition") as string;
    const price = parseFloat(formData.get("price") as string);
    const quantity = parseInt(formData.get("quantity") as string) || 4;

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
        await prisma.wheelListing.update({
            where: { id: oldId },
            data: { status: "ARCHIVED" }
        });

        // 2. Create new
        await prisma.wheelListing.create({
            data: {
                diameter, width, boltPattern, brand, model, finish, condition,
                status: "ACTIVE",
                price,
                quantity,
                images: JSON.stringify(imageUrls),
            }
        });

        revalidatePath("/admin/wheels");
        revalidatePath("/wheels");
        return { success: true };
    } catch (e) {
        console.error(e);
        return { success: false, error: "Failed to replace listing" };
    }
}

export async function updateWheelStock(id: string, newQuantity: number) {
    try {
        await prisma.wheelListing.update({
            where: { id },
            data: { quantity: newQuantity }
        });
        revalidatePath("/admin/wheels");
        revalidatePath("/wheels");
        return { success: true };
    } catch (e) {
        console.error(e);
        return { success: false, error: "Failed to update stock" };
    }
}

export async function deleteWheelListing(id: string) {
    try {
        await prisma.wheelListing.delete({
            where: { id }
        });
        revalidatePath("/admin/wheels");
        revalidatePath("/wheels");
        return { success: true };
    } catch (e) {
        console.error(e);
        return { success: false, error: "Failed to delete listing" };
    }
}

export async function updateWheelListing(id: string, formData: FormData) {
    const brand = formData.get("brand") as string;
    const model = formData.get("model") as string;
    const finish = formData.get("finish") as string;
    const condition = formData.get("condition") as string;
    const price = parseFloat(formData.get("price") as string);
    const quantity = parseInt(formData.get("quantity") as string);

    try {
        await prisma.wheelListing.update({
            where: { id },
            data: {
                brand,
                model,
                finish,
                condition,
                price,
                quantity,
            }
        });
        revalidatePath("/admin/wheels");
        revalidatePath("/wheels");
        return { success: true };
    } catch (e) {
        console.error(e);
        return { success: false, error: "Failed to update listing" };
    }
}
