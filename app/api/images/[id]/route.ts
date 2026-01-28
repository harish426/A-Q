
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> } // Params must be a specific type in Next.js 15+
) {
    // Await params first (Next.js 15 requirement for dynamic routes)
    const { id } = await params;

    if (!id) {
        return new NextResponse("Image ID missing", { status: 400 });
    }

    try {
        const image = await prisma.image.findUnique({
            where: { id },
        });

        if (!image) {
            return new NextResponse("Image not found", { status: 404 });
        }

        // Serve the image data
        return new NextResponse(image.data as unknown as BodyInit, {
            headers: {
                "Content-Type": image.mimeType,
                "Cache-Control": "public, max-age=31536000, immutable", // Cache heavily
            },
        });
    } catch (error) {
        console.error("Error serving image:", error);
        return new NextResponse("Internal Server Error", { status: 500 });
    }
}
