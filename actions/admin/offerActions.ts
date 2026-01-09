"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { OfferType } from "@prisma/client";

export async function createOffer(formData: FormData) {
    const offerName = formData.get("offerName") as string;
    const description = formData.get("description") as string;
    const type = formData.get("type") as OfferType;
    const value = formData.get("value") as string;
    // Default to true if not present (though usually checkboxes send nothing if unchecked)
    // We'll assume the UI sends "on" or similar if checked, or we handle the boolean logic in the component
    // Actually, usually easier to just handle the boolean in the action if passed explicitly, 
    // or rely on presence. Let's assume passed as string "true" or "false" for simplicity or presence.
    // However, form submission for checkboxes: if checked -> "on", if not -> missing.
    // Logic: formData.get("switch") === "on"
    const isSwitchOn = formData.get("switch") === "on";

    try {
        await prisma.offer.create({
            data: {
                offerName,
                description,
                type,
                value,
                switch: isSwitchOn,
            }
        });

        revalidatePath("/admin/offers");
        return { success: true };
    } catch (e) {
        console.error(e);
        return { success: false, error: "Failed to create offer" };
    }
}

export async function updateOffer(id: string, formData: FormData) {
    const offerName = formData.get("offerName") as string;
    const description = formData.get("description") as string;
    const type = formData.get("type") as OfferType;
    const value = formData.get("value") as string;

    // Checkbox logic: if it's in the form, it's on.
    const isSwitchOn = formData.get("switch") === "on";

    try {
        await prisma.offer.update({
            where: { id },
            data: {
                offerName,
                description,
                type,
                value,
                switch: isSwitchOn,
            }
        });
        revalidatePath("/admin/offers");
        return { success: true };
    } catch (e) {
        console.error(e);
        return { success: false, error: "Failed to update offer" };
    }
}

export async function toggleOfferStatus(id: string, currentStatus: boolean) {
    try {
        await prisma.offer.update({
            where: { id },
            data: {
                switch: !currentStatus
            }
        });
        revalidatePath("/admin/offers");
        return { success: true };
    } catch (e) {
        console.error(e);
        return { success: false, error: "Failed to toggle offer status" };
    }
}

export async function deleteOffer(id: string) {
    try {
        await prisma.offer.delete({
            where: { id }
        });
        revalidatePath("/admin/offers");
        return { success: true };
    } catch (e) {
        console.error(e);
        return { success: false, error: "Failed to delete offer" };
    }
}
