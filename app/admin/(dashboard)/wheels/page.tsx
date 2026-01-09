import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Image as ImageIcon } from "lucide-react";
import { CreateWheelButton, ReplaceWheelButton, UpdateWheelStockButton } from "@/components/admin/WheelActionButtons";
import { EditWheelDialog } from "@/components/admin/EditWheelDialog";
import { DeleteWheelButton } from "@/components/admin/DeleteWheelButton";

export default async function AdminWheelsPage() {
    const listings = await prisma.wheelListing.findMany({
        orderBy: [
            { diameter: "asc" },
            { width: "asc" },
            { createdAt: "desc" },
        ],
    });

    // Group by size (Diameter)
    const grouped: Record<string, typeof listings> = {};
    listings.forEach((item) => {
        const key = `${item.diameter}" Wheels`;
        if (!grouped[key]) grouped[key] = [];
        grouped[key].push(item);
    });

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold font-heading">Wheel Inventory</h1>
                <CreateWheelButton />
            </div>

            <div className="grid grid-cols-1 gap-6">
                {Object.entries(grouped).map(([groupName, items]) => {
                    const activeListings = items.filter((i) => i.status === "ACTIVE");

                    return (
                        <Card key={groupName} className="overflow-hidden">
                            <CardHeader className="bg-slate-50 border-b border-slate-100 py-4 flex flex-row items-center justify-between">
                                <CardTitle className="text-xl font-bold font-mono">{groupName}</CardTitle>
                                <div>
                                    {activeListings.length === 0 && (
                                        <div className="flex items-center gap-2">
                                            <span className="text-sm text-slate-400">No Active Listing</span>
                                        </div>
                                    )}
                                </div>
                            </CardHeader>
                            <CardContent className="p-0">
                                {activeListings.length > 0 ? (
                                    <div className="flex flex-col divide-y divide-slate-100">
                                        {activeListings.map((active) => {
                                            let activeImage = null;
                                            if (active?.images) {
                                                try {
                                                    const parsed = JSON.parse(active.images);
                                                    if (Array.isArray(parsed) && parsed.length > 0) {
                                                        activeImage = parsed[0];
                                                    }
                                                } catch (e) { /* ignore */ }
                                            }

                                            return (
                                                <div key={active.id} className="p-6 flex flex-col md:flex-row gap-6 items-start md:items-center bg-white hover:bg-slate-50 transition-colors">
                                                    {/* Picture */}
                                                    <div className="w-full md:w-32 h-32 bg-slate-100 rounded-lg flex-shrink-0 overflow-hidden flex items-center justify-center border border-slate-200">
                                                        {activeImage ? (
                                                            <img
                                                                src={activeImage}
                                                                alt={`${active.brand} ${active.model}`}
                                                                className="w-full h-full object-cover"
                                                            />
                                                        ) : (
                                                            <ImageIcon className="w-8 h-8 text-slate-300" />
                                                        )}
                                                    </div>

                                                    {/* Details */}
                                                    <div className="flex-1 space-y-2">
                                                        <div className="flex items-center gap-2">
                                                            <Badge className="bg-green-600">ACTIVE</Badge>
                                                            <h3 className="text-lg font-bold">{active.brand} {active.model}</h3>
                                                        </div>
                                                        <div className="text-slate-600 grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                                                            <div>
                                                                <span className="block text-xs text-slate-400 uppercase">Specs</span>
                                                                <span className="font-medium">{active.diameter}x{active.width} {active.boltPattern}</span>
                                                            </div>
                                                            <div>
                                                                <span className="block text-xs text-slate-400 uppercase">Finish</span>
                                                                <span className="font-medium">{active.finish}</span>
                                                            </div>
                                                            <div>
                                                                <span className="block text-xs text-slate-400 uppercase">Price (Set)</span>
                                                                <span className="font-medium">${active.price}</span>
                                                            </div>
                                                            <div>
                                                                <span className="block text-xs text-slate-400 uppercase">Condition</span>
                                                                <span className="font-medium">{active.condition}</span>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* Stock */}
                                                    <div className="w-full md:w-32 text-center p-3 bg-slate-50 rounded-lg border border-slate-100">
                                                        <span className="block text-xs text-slate-400 uppercase mb-1">Stock</span>
                                                        <div className="text-2xl font-bold text-slate-900">{active.quantity}</div>
                                                        <span className="text-xs text-slate-500">Sets</span>
                                                        <div className="mt-1">
                                                            <UpdateWheelStockButton id={active.id} currentQuantity={active.quantity} />
                                                        </div>
                                                    </div>

                                                    {/* Actions */}
                                                    <div className="flex flex-row md:flex-col gap-2 w-full md:w-auto">
                                                        <div className="flex flex-col gap-2">
                                                            <EditWheelDialog wheel={active} />
                                                            <ReplaceWheelButton
                                                                oldId={active.id}
                                                                diameter={active.diameter}
                                                                width={active.width}
                                                                boltPattern={active.boltPattern}
                                                            />
                                                            <DeleteWheelButton id={active.id} />
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                ) : (
                                    <div className="p-8 text-center text-slate-400 italic">
                                        No active listings in this group.
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    );
                })}

                {listings.length === 0 && (
                    <div className="text-center py-20 bg-white border border-dashed border-slate-300 rounded-xl">
                        <p className="text-slate-500">No listings found. Add your first wheel!</p>
                    </div>
                )}
            </div>
        </div>
    );
}
