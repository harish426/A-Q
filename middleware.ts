import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
    // Only protect /admin routes
    if (request.nextUrl.pathname.startsWith("/admin")) {

        // Allow access to login page
        if (request.nextUrl.pathname === "/admin/login") {
            return NextResponse.next();
        }

        // Check for admin_session cookie
        const session = request.cookies.get("admin_session");

        if (!session || session.value !== "authenticated") {
            // Redirect to login
            return NextResponse.redirect(new URL("/admin/login", request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: "/admin/:path*",
};
