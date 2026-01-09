import Link from "next/link";
import { LayoutDashboard, ShoppingBag, Settings, PenTool, LogOut, MessageSquare, Tag, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const cookieStore = await cookies();
    const session = cookieStore.get("admin_session");

    // Auth check
    const isAuthenticated = session?.value === "authenticated";

    if (!isAuthenticated) {
        redirect("/admin/login");
    }

    return (
        <div className="min-h-screen bg-slate-50 flex">
            {/* Sidebar */}
            <aside className="w-64 bg-slate-900 text-white flex-shrink-0 hidden md:flex flex-col">
                <div className="p-6 border-b border-slate-800">
                    <h2 className="text-xl font-bold font-heading">Admin Panel</h2>
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    <Link href="/admin/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white transition-colors">
                        <LayoutDashboard className="w-5 h-5" />
                        Dashboard
                    </Link>
                    <Link href="/admin/tires" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white transition-colors">
                        <ShoppingBag className="w-5 h-5" />
                        Tire Listings
                    </Link>
                    <Link href="/admin/wheels" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white transition-colors">
                        <ShoppingBag className="w-5 h-5" />
                        Wheel Listings
                    </Link>
                    <Link href="/admin/services" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white transition-colors">
                        <MessageSquare className="w-5 h-5" />
                        Service Requests
                    </Link>
                    <Link href="/admin/offers" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white transition-colors">
                        <Tag className="w-5 h-5" />
                        Offers
                    </Link>
                    <Link href="/admin/schedule" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white transition-colors">
                        <Calendar className="w-5 h-5" />
                        Schedule
                    </Link>
                    <Link href="/admin/settings" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white transition-colors">
                        <Settings className="w-5 h-5" />
                        Shop Settings
                    </Link>
                </nav>
                <div className="p-4 border-t border-slate-800">
                    <Button asChild variant="ghost" className="w-full justify-start text-red-400 hover:text-red-300 hover:bg-slate-800">
                        <Link href="/api/auth/logout">
                            <LogOut className="w-5 h-5 mr-2" />
                            Logout
                        </Link>
                    </Button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-auto">
                {children}
            </main>
        </div>
    );
}
