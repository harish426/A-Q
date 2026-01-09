import { OfferList } from "@/components/admin/offers/OfferList";
import { prisma } from "@/lib/prisma";

export default async function OffersPage() {
    const offers = await prisma.offer.findMany({
        orderBy: { createdAt: "desc" }
    });

    return (
        <div className="p-8 max-w-5xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold font-heading text-slate-900">Manage Offers</h1>
                <p className="text-slate-500 mt-2">Create and manage special offers, discounts, and bundles for your customers.</p>
            </div>

            <OfferList initialOffers={offers} />
        </div>
    );
}
