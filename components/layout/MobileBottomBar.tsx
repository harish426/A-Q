"use client";

import { Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function MobileBottomBar() {
    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-200 p-2 md:hidden grid grid-cols-2 gap-2 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] pb-safe-area">
            <Button asChild className="bg-green-600 hover:bg-green-700 text-white flex gap-2 w-full h-12 text-base font-bold">
                <a href="tel:3143513377">
                    <Phone className="w-5 h-5" />
                    Call Now
                </a>
            </Button>
            <Button asChild variant="outline" className="border-green-600 text-green-700 hover:bg-green-50 flex gap-2 w-full h-12 text-base font-bold">
                <a href="https://wa.me/13143513377" target="_blank" rel="noreferrer">
                    <MessageCircle className="w-5 h-5" />
                    WhatsApp
                </a>
            </Button>
        </div>
    );
}
