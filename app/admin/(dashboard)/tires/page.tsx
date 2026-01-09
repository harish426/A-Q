import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { RefreshCw, Archive, Plus, Image as ImageIcon } from "lucide-react";
import { CreateTireButton, ReplaceTireButton } from "@/components/admin/TireActionButtons";
import { EditTireDialog } from "@/components/admin/EditTireDialog";
import { DeleteTireButton } from "@/components/admin/DeleteTireButton";

export default async function AdminTiresPage() {
    const listings = await prisma.tireListing.findMany({
        orderBy: [
            { width: "asc" },
            { aspect: "asc" },
            { diameter: "asc" },
            { createdAt: "desc" },
        ],
    });

    // Group by size
    const grouped: Record<string, typeof listings> = {};
    listings.forEach((item) => {
        const key = `${item.width}/${item.aspect}R${item.diameter}`;
        if (!grouped[key]) grouped[key] = [];
        grouped[key].push(item);
    });

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold font-heading">Tire Inventory</h1>
                <CreateTireButton />
            </div>

            <div className="grid grid-cols-1 gap-6">
                {Object.entries(grouped).map(([size, items]: [string, any[]]) => {
                    // Find all active
                    const activeListings = items.filter((i: any) => i.status === "ACTIVE");

                    return (
                        <Card key={size} className="overflow-hidden">
                            <CardHeader className="bg-slate-50 border-b border-slate-100 py-4 flex flex-row items-center justify-between">
                                <CardTitle className="text-xl font-bold font-mono">{size}</CardTitle>
                                <div>
                                    {activeListings.length === 0 && (
                                        <div className="flex items-center gap-2">
                                            <span className="text-sm text-slate-400">No Active Listing</span>
                                            <Button variant="outline" size="sm" asChild>
                                                <span></span>
                                            </Button>
                                        </div>
                                    )}
                                </div>
                            </CardHeader>
                            <CardContent className="p-0">
                                {/* Active Listings Rows */}
                                {activeListings.length > 0 ? (
                                    <div className="flex flex-col divide-y divide-slate-100">
                                        {activeListings.map((active) => {
                                            // Parse images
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
                                                                <span className="block text-xs text-slate-400 uppercase">Price</span>
                                                                <span className="font-medium">${active.installedPriceBeforeTax}</span>
                                                            </div>
                                                            <div>
                                                                <span className="block text-xs text-slate-400 uppercase">Condition</span>
                                                                <span className="font-medium">{active.condition}</span>
                                                            </div>
                                                            <div>
                                                                <span className="block text-xs text-slate-400 uppercase">Posted</span>
                                                                <span>{active.createdAt.toLocaleDateString()}</span>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* Stock */}
                                                    <div className="w-full md:w-32 text-center p-3 bg-slate-50 rounded-lg border border-slate-100">
                                                        <span className="block text-xs text-slate-400 uppercase mb-1">Stock</span>
                                                        <div className="text-2xl font-bold text-slate-900">{active.quantity || 0}</div>
                                                        <span className="text-xs text-slate-500">Available</span>
                                                    </div>

                                                    {/* Actions */}
                                                    <div className="flex flex-row md:flex-col gap-2 w-full md:w-auto">
                                                        <EditTireDialog tire={active} />
                                                        <DeleteTireButton id={active.id} />
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                ) : (
                                    <div className="p-8 text-center text-slate-400 italic">
                                        This size group has no active listings.
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    );
                })}

                {listings.length === 0 && (
                    <div className="text-center py-20 bg-white border border-dashed border-slate-300 rounded-xl">
                        <p className="text-slate-500">No listings found. Add your first tire!</p>
                    </div>
                )}
            </div>
        </div>
    );
}
