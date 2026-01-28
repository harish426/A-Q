import { prisma } from "@/lib/prisma";

export async function saveUploadedFile(file: File): Promise<string> {
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Save to database
    const image = await prisma.image.create({
        data: {
            data: buffer,
            mimeType: file.type || "application/octet-stream",
            fileName: file.name
        }
    });

    // Return API URL
    return `/api/images/${image.id}`;
}
