import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Tag, Sparkles } from "lucide-react";

async function getOffers() {
    try {
        const offers = await prisma.offer.findMany({
            where: { switch: true },
            orderBy: { createdAt: 'desc' },
        });
        // Duplicate offers to create infinite scroll effect
        return offers.length > 0 ? [...offers, ...offers, ...offers, ...offers] : [];
    } catch (error) {
        console.error("Failed to fetch offers:", error);
        return [];
    }
}

export async function OffersMarquee() {
    const offers = await getOffers();

    if (offers.length === 0) return null;

    return (
        <div className="w-full bg-[var(--color-brand-red)] text-white overflow-hidden py-3 relative z-30 border-b border-red-800/20">
            <div className="flex w-max animate-marquee hover:[animation-play-state:paused] items-center">
                {offers.map((offer, index) => (
                    <Link
                        key={`${offer.id}-${index}`}
                        href="/specials"
                        className="flex items-center gap-4 mx-12 text-xl md:text-2xl font-medium whitespace-nowrap opacity-90 hover:opacity-100 transition-opacity"
                    >
                        {offer.type === 'DISCOUNT' ? <Tag className="w-6 h-6" /> : <Sparkles className="w-6 h-6" />}
                        <span className="font-bold uppercase tracking-wide">{offer.offerName}</span>
                        <span className="bg-white/20 px-3 py-1 rounded-md text-lg font-bold">{offer.value}</span>
                        <span className="text-white/60 mx-4">•</span>
                    </Link>
                ))}
            </div>
        </div>
    );
}
