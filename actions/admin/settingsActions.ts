"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function getShopSettings() {
    try {
        let settings = await prisma.shopSettings.findFirst();
        if (!settings) {
            settings = await prisma.shopSettings.create({
                data: {}
            });
        }
        return settings;
    } catch (e) {
        console.error("Failed to fetch shop settings:", e);
        return null; // Handle error gracefully in UI
    }
}

export async function updateShopSettings(formData: FormData) {
    try {
        // Find existing record first
        const settings = await prisma.shopSettings.findFirst();
        if (!settings) {
            throw new Error("Settings record not found");
        }

        const phone = formData.get("phone") as string;
        const email = formData.get("email") as string;
        const street = formData.get("street") as string;
        const city = formData.get("city") as string; // Combined? No, separate in schema.
        // Wait, schema has street, city, state, postalCode.
        // Form has "addressCityStateZip". Need to parse or change form.
        // Let's assume for now we change form to have separate fields or we parse it here.
        // Simpler to change form later to match schema.
        // For now, let's map loosely.

        // Actually, let's grab everything as strings first.
        const addressCityStateZip = formData.get("addressCityStateZip") as string;
        // Basic parsing if user didn't separate them in UI yet (Plan said update form to map fields).
        // I will update the form to likely just use one field or split them.
        // Schema has split fields. I should split them in UI or here.
        // Let's rely on updated UI having separate fields or we do a best-effort parse.
        // I'll assume I will update UI to map "addressCityStateZip" to `city`, `state`, `postalCode` somehow?
        // OR simpler: UI should have separate inputs.
        // I'll write the action expecting the UI to provide mapped fields:
        // street, city, state, postalCode.

        const cityVal = formData.get("city") as string;
        const stateVal = formData.get("state") as string;
        const zipVal = formData.get("postalCode") as string;

        const facebookUrl = formData.get("facebookUrl") as string;
        const instagramUrl = formData.get("instagramUrl") as string;

        // Business Hours - complex JSON.
        // Form sends "hoursMonSat" and "hoursSun".
        // We can store this as a JSON object: { monSat: string, sun: string }
        const hoursMonSat = formData.get("hoursMonSat") as string;
        const hoursSun = formData.get("hoursSun") as string;
        const businessHours = { monSat: hoursMonSat, sun: hoursSun };

        // Tagline - not in schema?
        // Schema has: email, phone, street, city, state, country, postalCode, businessHours, social utils.
        // Missing "tagline". I should probably ignore it or add it to schema.
        // Plan didn't mention adding to schema. I will ignore it for now or stick it in a JSON field if I had one? 
        // Oh, schema doesn't have tagline.
        // I won't save tagline for now to avoid schema drift unless user asked. 
        // Wait, user said "get information from ShopSettings model". Model has no tagline.
        // I will omit tagline logic.

        await prisma.shopSettings.update({
            where: { id: settings.id },
            data: {
                phone,
                email,
                street,
                city: cityVal,
                state: stateVal,
                postalCode: zipVal,
                facebookUrl,
                instagramUrl,
                businessHours: businessHours as any, // Prisma JSON type
            }
        });

        revalidatePath("/admin/settings");
        return { success: true };
    } catch (e) {
        console.error(e);
        return { success: false, error: "Failed to update settings" };
    }
}
