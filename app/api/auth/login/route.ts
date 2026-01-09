import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";


export async function POST(request: Request) {
    const body = await request.json();
    const { password } = body;

    try {
        // Find the admin user (assuming single admin or checking valid password against any)
        const admin = await prisma.adminUser.findFirst();

        if (!admin) {
            return NextResponse.json({ success: false, error: "No admin configured" }, { status: 401 });
        }


        const isValid = password === admin.password;

        if (isValid) {
            // Set cookie
            (await cookies()).set("admin_session", "authenticated", {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                maxAge: 60 * 60, // 1 week
                path: "/admin/",
            });

            return NextResponse.json({ success: true });
        }
    } catch (error) {
        console.error("Login error:", error);
        return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
    }

    return NextResponse.json({ success: false }, { status: 401 });
}
