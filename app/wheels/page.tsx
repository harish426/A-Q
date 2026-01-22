import Link from "next/link";
import { Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { WheelSearchWidget } from "@/components/wheels/WheelSearchWidget";
import { WheelCard } from "@/components/wheels/WheelCard";

import { getAvailableWheelOptions, getWheels } from "@/actions/wheelActions";

interface WheelsPageProps {
    searchParams: Promise<{
        diameter?: string;
        width?: string;
        boltPattern?: string;
    }>
}

export default async function WheelsPage({ searchParams }: WheelsPageProps) {
    // Await searchParams as required in Next.js 15
    const resolvedSearchParams = await searchParams;

    // Fetch available search options (dynamically from DB)
    const options = await getAvailableWheelOptions();

    // Check if we are searching
    const isSearching = resolvedSearchParams.diameter || resolvedSearchParams.width || resolvedSearchParams.boltPattern;
    const searchResults = isSearching ? await getWheels(resolvedSearchParams) : [];

    const wheelCategories = [
        { name: "Gloss Black", image: "https://i0.wp.com/getyourwheels.com/wp-content/uploads/2021/07/4365.jpg?resize=768%2C768&ssl=1 " },
        { name: "Chrome Luxury", image: "https://i0.wp.com/getyourwheels.com/wp-content/uploads/2022/11/5435.jpg?fit=800%2C800&ssl=1" },
        { name: "Off-Road Beadlock", image: "https://industrialmotoring.com/cdn/shop/products/WELDOFF-ROADCINCHBEADLOCK2_600x.jpg?v=1633010146" },
        { name: "Matte Bronze", image: "https://mazdashopusa.com/cdn/shop/products/Fast-Wheels-FC04-Alloy-Wheel-Matte-Bronze-18-19-3_98ee17f1_5000x.jpg?v=1748475935" },
        { name: "Silver OEM Style", image: "https://www.hubcaphaven.com/mm5/graphics/00000001/aly71361_bmw_z4_wheel_lg.jpg " },
        { name: "Two-Tone Machine", image: "https://cdn11.bigcommerce.com/s-60u4maydte/images/stencil/1280x1280/products/1367/8904/CV65-18085-6550-26MB12-1__86865.1736864806.jpg?c=2" },
    ];

    return (
        <div className="bg-slate-50 min-h-screen pb-20">
            <div className="bg-slate-900 text-white pt-12 pb-24 relative overflow-visible">
                <div className="container mx-auto px-4 text-center relative z-10">
                    <h1 className="text-4xl font-bold font-heading mb-4">Custom Wheels</h1>
                    <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-8">
                        Upgrade your ride with the latest styles. Financing available.
                    </p>
                </div>

                {/* Floating Search Widget */}
                <div className="container mx-auto px-4 relative z-20">
                    <div className="max-w-xl mx-auto transform translate-y-8">
                        <WheelSearchWidget
                            availableDiameters={options.diameters}
                            availableWidths={options.widths}
                            availableBoltPatterns={options.boltPatterns}
                        />
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                {isSearching ? (
                    <div className="mt-12">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-bold text-slate-900">
                                Found {searchResults.length} Wheels
                            </h2>
                            <Button variant="ghost" asChild>
                                <Link href="/wheels">Clear Search</Link>
                            </Button>
                        </div>

                        {searchResults.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {searchResults.map((wheel) => (
                                    <WheelCard key={wheel.id} wheel={wheel} />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-12 bg-white rounded-xl border border-slate-200">
                                <p className="text-slate-500 text-lg">No wheels found matching your criteria.</p>
                                <Button variant="link" asChild className="mt-2">
                                    <Link href="/wheels">View all categories</Link>
                                </Button>
                            </div>
                        )}
                    </div>
                ) : (
                    <>
                        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm mb-8 text-center mt-8">
                            <h2 className="text-2xl font-bold text-slate-900 mb-2">Looking for a specific set?</h2>
                            <p className="text-slate-600 mb-6">
                                We can order almost any brand of wheels. Send us a picture of what you want!
                            </p>
                            <div className="flex flex-col sm:flex-row justify-center gap-4">
                                <Button asChild size="lg" className="bg-green-600 hover:bg-green-700 text-white font-bold">
                                    <a href="tel:3143513377">
                                        <Phone className="w-5 h-5 mr-2" />
                                        Call for Pricing
                                    </a>
                                </Button>
                                <Button asChild variant="outline" size="lg" className="border-green-600 text-green-700 hover:bg-green-50">
                                    <a href="https://wa.me/13143513377" target="_blank" rel="noreferrer">
                                        <MessageCircle className="w-5 h-5 mr-2" />
                                        Send Photo on WhatsApp
                                    </a>
                                </Button>
                            </div>
                        </div>

                        <h2 className="text-2xl font-bold text-slate-900 mb-6">Popular Styles</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {wheelCategories.map((wheel) => (
                                <Card key={wheel.name} className="overflow-hidden hover:shadow-lg transition-shadow">
                                    <div className="aspect-square relative flex items-center justify-center bg-slate-200 overflow-hidden group">
                                        <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                                            style={{ backgroundImage: `url('${wheel.image}')` }} />
                                        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                                        <span className="absolute bottom-4 left-4 text-white text-xl font-bold">{wheel.name}</span>
                                    </div>
                                    {/* <CardFooter className="pt-4">
                                        <Button asChild variant="secondary" className="w-full">
                                            <a href="tel:3143513377">Inquire</a>
                                        </Button>
                                    </CardFooter> */}
                                </Card>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
