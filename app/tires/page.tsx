
import Link from "next/link";
import { Phone, MessageCircle, Info, ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TireSearchWidget } from "@/components/tires/TireSearchWidget";
import { TireListing } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { getTireFilterOptions } from "@/actions/tireActions";

// Force dynamic since we use searchParams
export const dynamic = "force-dynamic";

export default async function ShopTiresPage(props: {
    searchParams: Promise<{ width?: string; aspect?: string; diameter?: string; brand?: string }>;
}) {
    let searchParams;
    try {
        searchParams = await props.searchParams;
    } catch (e) {
        console.error("Error parsing searchParams:", e);
        searchParams = {};
    }

    const width = searchParams?.width ? parseInt(searchParams.width) : undefined;
    const aspect = searchParams?.aspect ? parseInt(searchParams.aspect) : undefined;
    const diameter = searchParams?.diameter ? parseInt(searchParams.diameter) : undefined;
    const brandQuery = searchParams?.brand;

    // Fetch available filter options
    const { widths: availableWidths, aspects: availableAspects, diameters: availableDiameters } = await getTireFilterOptions();

    // Build Filter
    const where: any = {
        status: "ACTIVE",
    };

    if (width && !isNaN(width)) where.width = width;
    if (aspect && !isNaN(aspect)) where.aspect = aspect;
    if (diameter && !isNaN(diameter)) where.diameter = diameter;
    if (brandQuery) where.brand = { contains: brandQuery };

    let listings: TireListing[] = [];
    try {
        listings = await prisma.tireListing.findMany({
            where,
            orderBy: { createdAt: "desc" },
        });
    } catch (error) {
        console.error("Error fetching tire listings:", error);
        // listings remains []
    }

    return (
        <div className="min-h-screen bg-slate-50 pb-20">
            {/* Header / Search Area */}
            <div className="bg-slate-900 text-white py-8">
                <div className="container mx-auto px-4">
                    <h1 className="text-3xl font-bold font-heading mb-6">Shop Tires</h1>
                    <div className="max-w-4xl">
                        <TireSearchWidget
                            className="shadow-none border-none bg-transparent text-slate-900"
                            availableWidths={availableWidths}
                            availableAspects={availableAspects}
                            availableDiameters={availableDiameters}
                        />
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">

                {/* Results Header */}
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-slate-800">
                        {listings.length} Results Found
                        {(width && aspect && diameter) && <span className="text-slate-500 font-normal ml-2">for {width}/{aspect}R{diameter}</span>}
                    </h2>
                </div>

                {listings.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-xl border border-slate-200 shadow-sm">
                        <Info className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                        <h3 className="text-xl font-bold text-slate-900 mb-2">No tires found for this size</h3>
                        <p className="text-slate-500 max-w-md mx-auto mb-6">
                            We might not have this exact size listed online, but we often have new inventory arriving daily.
                        </p>
                        <Button asChild size="lg" className="bg-[var(--color-brand-red)] text-white">
                            <a href="tel:3143513377">Call Us to Check: (314) 351-3377</a>
                        </Button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {listings.map((item) => {
                            // Parse images
                            let imageUrl = "/placeholder-tire.jpg";
                            try {
                                if (item.images && typeof item.images === 'string') {
                                    const images = JSON.parse(item.images);
                                    if (Array.isArray(images) && images.length > 0) imageUrl = images[0];
                                }
                            } catch (e) {
                                // Keep default
                            }

                            return (
                                <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-shadow border-slate-200 flex flex-col">
                                    {/* Image Area */}
                                    <div className="aspect-[4/3] bg-slate-100 relative group cursor-pointer">
                                        {/* Placeholder for actual image component */}
                                        <div className="absolute inset-0 flex items-center justify-center text-slate-300 bg-slate-200">
                                            {imageUrl !== "/placeholder-tire.jpg" ? (
                                                <img src={imageUrl} alt={`${item.brand} ${item.model}`} className="w-full h-full object-cover" />
                                            ) : (
                                                <ImageIcon className="w-12 h-12" />
                                            )}
                                        </div>
                                        {/* Overlay Tag */}
                                        <div className="absolute top-2 left-2 z-10">
                                            <Badge variant={item.condition === "NEW" ? "default" : "secondary"} className={item.condition === "NEW" ? "bg-green-600 hover:bg-green-700" : "bg-blue-600 text-white hover:bg-blue-700"}>
                                                {item.condition}
                                            </Badge>
                                        </div>
                                    </div>

                                    <CardHeader className="pb-3">
                                        <CardTitle className="text-lg font-heading leading-tight">
                                            {item.brand} {item.model}
                                        </CardTitle>
                                        <CardDescription className="font-mono text-slate-600 font-bold">
                                            {item.width}/{item.aspect}R{item.diameter}
                                        </CardDescription>
                                    </CardHeader>

                                    <CardContent className="pb-3 flex-grow">
                                        <div className="flex items-baseline gap-1">
                                            <span className="text-2xl font-bold text-[var(--color-brand-red)]">
                                                ${item.installedPriceBeforeTax.toFixed(2)}
                                            </span>
                                            <span className="text-xs text-slate-500 font-medium uppercase tracking-wide">
                                                / Tire
                                            </span>
                                        </div>
                                        <p className="text-xs text-green-700 font-semibold mt-1 flex items-center gap-1">
                                            <Info className="w-3 h-3" />
                                            Includes Mount & Balance
                                        </p>
                                        <p className="text-xs text-slate-400 mt-0.5">
                                            Before Tax
                                        </p>
                                    </CardContent>

                                    <CardFooter className="grid grid-cols-2 gap-2 pt-0 pb-4 px-4">
                                        <Button asChild className="w-full bg-green-600 hover:bg-green-700">
                                            <a href="tel:3143513377">
                                                <Phone className="w-4 h-4 mr-2" />
                                                Call
                                            </a>
                                        </Button>
                                        <Button asChild variant="outline" className="w-full border-green-600 text-green-700 hover:bg-green-50">
                                            <a href="https://wa.me/13143513377" target="_blank" rel="noreferrer">
                                                <MessageCircle className="w-4 h-4 mr-2" />
                                                WhatsApp
                                            </a>
                                        </Button>
                                    </CardFooter>
                                </Card>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}
