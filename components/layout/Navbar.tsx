"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Phone, MapPin, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useState, useEffect } from "react";

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    // Close mobile menu when resizing to desktop to prevent aria-hidden issues
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) {
                setIsOpen(false);
            }
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const pathname = usePathname();
    const isAdmin = pathname?.startsWith("/admin");

    const navLinks = [
        { href: "/tires", label: "Shop Tires" },
        { href: "/wheels", label: "Wheels" },
        { href: "/services", label: "Services" },
        { href: "/specials", label: "Specials" },
        { href: "/about", label: "About" },
        { href: "/contact", label: "Contact" },
    ];

    return (
        <div className="flex flex-col w-full z-50">
            {/* Top Contact Bar - Hidden on Admin */}
            {!isAdmin && (
                <div className="bg-black text-white text-xs py-2 px-4 md:px-8 flex justify-between items-center border-b border-white/10">
                    <div className="flex items-center gap-4">
                        <a href="tel:3143513377" className="flex items-center gap-1 hover:text-red-400 transition-colors">
                            <Phone className="w-3 h-3" />
                            <span>(314) 351-3377</span>
                        </a>
                        <span className="hidden sm:inline text-slate-500">|</span>
                        <a
                            href="https://maps.google.com/?q=A+and+Q+Custom+Wheels+and+Tires"
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-1 hover:text-red-400 transition-colors hidden sm:flex"
                        >
                            <MapPin className="w-3 h-3" />
                            <span>St. Louis, MO</span>
                        </a>
                    </div>
                    <div className="text-slate-400 hidden sm:block">
                        Open Mon-Sat 9AM - 6PM
                    </div>
                </div>
            )}

            {/* Main Navbar */}
            <nav className="bg-slate-950 border-b border-white/10 sticky top-0 z-40 shadow-xl shadow-black/20">
                <div className="container mx-auto px-4 md:px-8 h-28 flex items-center justify-between">
                    {/* Logo */}
                    {/* Logo */}
                    <Link href="/" className="flex items-center group">
                        <Image
                            src="/uploads/Logo1.jpeg"
                            alt="A&Q Custom Wheels and Tires"
                            width={300}
                            height={100}
                            className="h-24 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                            priority
                        />
                    </Link>

                    {/* Desktop Nav - Hidden on Admin */}
                    {!isAdmin && (
                        <div className="hidden md:flex items-center h-full ml-8">
                            {navLinks.map((link, i) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`
                                        group relative h-full px-8 flex items-center justify-center transform -skew-x-12 border-r border-white/5
                                        transition-all duration-300 hover:bg-[var(--color-brand-red)] hover:text-white
                                        ${i === 0 ? 'border-l' : ''}
                                        text-slate-300 font-bold uppercase tracking-wider text-sm
                                    `}
                                >
                                    <span className="transform skew-x-12 inline-block">
                                        {link.label}
                                    </span>
                                </Link>
                            ))}
                            <div className="ml-4 transform -skew-x-12 h-full flex items-center">
                                <Button asChild className="transform skew-x-12 bg-[var(--color-brand-red)] hover:bg-red-700 text-white font-bold rounded-none px-8 h-10 shadow-lg">
                                    <Link href="/tires">Find Tires</Link>
                                </Button>
                            </div>
                        </div>
                    )}

                    {/* Mobile Menu Trigger - Hidden on Admin */}
                    {!isAdmin && (
                        <div className="md:hidden">
                            <Sheet open={isOpen} onOpenChange={setIsOpen}>
                                <SheetTrigger asChild>
                                    <Button variant="ghost" size="icon">
                                        <Menu className="w-6 h-6" />
                                        <span className="sr-only">Menu</span>
                                    </Button>
                                </SheetTrigger>
                                <SheetContent side="right" className="w-[300px] sm:w-[400px] bg-slate-950 border-l border-white/10 text-white">
                                    <div className="flex flex-col gap-6 mt-8">
                                        <div className="font-heading text-xl font-bold">Menu</div>
                                        <div className="flex flex-col gap-4">
                                            {navLinks.map((link) => (
                                                <Link
                                                    key={link.href}
                                                    href={link.href}
                                                    onClick={() => setIsOpen(false)}
                                                    className="text-lg font-medium border-b border-white/10 pb-2 active:text-[var(--color-brand-red)] text-slate-200"
                                                >
                                                    {link.label}
                                                </Link>
                                            ))}
                                        </div>
                                        <div className="mt-4">
                                            <Button asChild className="w-full bg-[var(--color-brand-red)] text-white" size="lg">
                                                <Link href="/tires" onClick={() => setIsOpen(false)}>Shop Tires Now</Link>
                                            </Button>
                                        </div>
                                    </div>
                                </SheetContent>
                            </Sheet>
                        </div>
                    )}
                </div>
            </nav>
        </div>
    );
}
