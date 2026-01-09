"use client";

import Image from "next/image";
import { Phone } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface WheelCardProps {
    wheel: {
        id: string;
        brand: string;
        model: string;
        diameter: number;
        width: number;
        boltPattern: string;
        finish: string;
        price: number;
        images: string;
        condition: string;
    }
}

export function WheelCard({ wheel }: WheelCardProps) {
    let imageUrl = "/placeholder-wheel.jpg";
    try {
        const images = JSON.parse(wheel.images);
        if (Array.isArray(images) && images.length > 0) {
            imageUrl = images[0];
        }
    } catch (e) {
        // Fallback or use what's there if it's a plain string
        if (wheel.images && !wheel.images.startsWith("[")) {
            imageUrl = wheel.images;
        }
    }

    return (
        <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 group border-slate-200">
            <div className="aspect-square relative bg-slate-100 overflow-hidden">
                <Image
                    src={imageUrl}
                    alt={`${wheel.brand} ${wheel.model}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-2 right-2">
                    <Badge variant={wheel.condition === "NEW" ? "default" : "secondary"} className="font-bold">
                        {wheel.condition}
                    </Badge>
                </div>
            </div>
            <CardContent className="p-4">
                <div className="mb-2">
                    <h3 className="font-bold text-lg text-slate-900 line-clamp-1">{wheel.brand} {wheel.model}</h3>
                    <p className="text-slate-500 text-sm">{wheel.finish}</p>
                </div>

                <div className="flex items-center gap-2 mb-4 text-sm font-medium text-slate-700 bg-slate-50 p-2 rounded">
                    <span>{wheel.diameter}"x{wheel.width}"</span>
                    <span className="text-slate-300">|</span>
                    <span>{wheel.boltPattern}</span>
                </div>

                <div className="flex items-end justify-between">
                    <div>
                        <p className="text-xs text-slate-500">Per Set of 4</p>
                        <p className="text-2xl font-bold text-[var(--color-brand-red)]">
                            ${wheel.price.toLocaleString()}
                        </p>
                    </div>
                </div>
            </CardContent>
            <CardFooter className="p-4 pt-0">
                <Button asChild className="w-full bg-slate-900 hover:bg-slate-800">
                    <a href="tel:3143513377">
                        <Phone className="w-4 h-4 mr-2" />
                        Call to Buy
                    </a>
                </Button>
            </CardFooter>
        </Card>
    );
}
