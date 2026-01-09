import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare, ShoppingBag, AlertCircle } from "lucide-react";

export default async function AdminDashboard() {
    const activeTires = await prisma.tireListing.count({ where: { status: "ACTIVE" } });
    // const newRequests = await prisma.serviceRequest.count({ where: { status: "NEW" } });
    // const totalRequests = await prisma.serviceRequest.count();

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold font-heading mb-8">Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">

                <Link href="/admin/services">
                    <Card className="hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-blue-500">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">New Service Requests</CardTitle>
                            <MessageSquare className="h-4 w-4 text-blue-500" />
                        </CardHeader>
                        <CardContent>
                            {/* <div className="text-2xl font-bold">{newRequests}</div>
                            <p className="text-xs text-slate-500">{totalRequests} total all time</p> */}
                        </CardContent>
                    </Card>
                </Link>

                <Link href="/admin/tires">
                    <Card className="hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-green-500">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Active Tire Listings</CardTitle>
                            <ShoppingBag className="h-4 w-4 text-green-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{activeTires}</div>
                            <p className="text-xs text-slate-500">Across specific sizes</p>
                        </CardContent>
                    </Card>
                </Link>

                <Card className="border-l-4 border-l-orange-500">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">System Status</CardTitle>
                        <AlertCircle className="h-4 w-4 text-orange-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-600">Standard</div>
                        <p className="text-xs text-slate-500">All services operational</p>
                    </CardContent>
                </Card>

            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200">
                <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
                <ul className="list-disc pl-5 space-y-2 text-slate-700">
                    <li>To <strong>add a new tire</strong>, go to <Link href="/admin/tires" className="text-blue-600 underline">Tire Listings</Link>.</li>
                    <li>To <strong>replace a tire</strong> (update inventory), find the size in the list and click "Replace Active".</li>
                    <li>Check <strong>Service Requests</strong> daily and mark them as "Contacted" once you call the customer.</li>
                </ul>
            </div>
        </div>
    );
}
