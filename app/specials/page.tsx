import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tag, Calendar } from "lucide-react";
import { OfferType } from "@prisma/client";

export const dynamic = 'force-dynamic';

export default async function SpecialsPage() {
    // Fetch ALL offers regardless of active status
    const specials = await prisma.offer.findMany({
        orderBy: { createdAt: 'desc' }
    });

    return (
        <div className="bg-black min-h-screen pb-20">
            {/* Hero Section */}
            <div className="bg-slate-900 text-white py-12">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl font-bold font-heading mb-4">Current Specials</h1>
                    <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                        Limited time offers on tires, wheels, and services. Grab them while they last!
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-12">

                {specials.length === 0 ? (
                    <div className="text-center p-12 bg-slate-900 rounded-xl shadow-sm border border-slate-800 max-w-2xl mx-auto">
                        <Tag className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                        <h3 className="text-xl font-bold text-white">No Specials Found</h3>
                        <p className="text-slate-500 mt-2">Check back soon for new deals!</p>
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {specials.map((offer) => (
                            <Card key={offer.id} className="overflow-hidden border-l-4 border-l-[var(--color-brand-red)] shadow-md hover:shadow-lg transition-shadow">
                                <CardHeader className="bg-slate-900 pb-3">
                                    <div className="flex justify-between items-start gap-4">
                                        <div>
                                            <div className="flex items-center gap-2 mb-2">
                                                <Badge variant={offer.type === OfferType.DISCOUNT ? 'destructive' : 'default'} className={offer.type === OfferType.DISCOUNT ? "bg-[var(--color-brand-red)]" : "bg-blue-600"}>
                                                    {offer.type === OfferType.DISCOUNT ? 'Discount' : 'Bundle'}
                                                </Badge>
                                                {!offer.switch && (
                                                    <Badge variant="outline" className="text-slate-400 border-slate-300">
                                                        Expired / Inactive
                                                    </Badge>
                                                )}
                                            </div>
                                            <CardTitle className="text-xl font-bold text-white line-clamp-2">
                                                {offer.offerName}
                                            </CardTitle>
                                        </div>
                                        <div className="text-right shrink-0">
                                            <span className="block text-2xl font-black text-[var(--color-brand-red)]">
                                                {offer.value}
                                            </span>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent className="bg-slate-950 pt-4 h-full">
                                    <p className="text-slate-700">
                                        {offer.description}
                                    </p>
                                    <div className="mt-4 pt-4 border-t border-slate-200 text-xs text-slate-400 flex items-center gap-1">
                                        <Calendar className="w-3 h-3" />
                                        Posted: {new Date(offer.createdAt).toLocaleDateString()}
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}

            </div>
        </div>
    );
}
