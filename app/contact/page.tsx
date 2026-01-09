import { prisma } from "@/lib/prisma";
import { Mail, Phone, MapPin, Clock, Facebook, Instagram, Twitter, Linkedin, Youtube } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const dynamic = 'force-dynamic';

export default async function ContactPage() {
    const settings = await prisma.shopSettings.findFirst();

    // Default values if settings are missing
    const contactInfo = {
        phone: settings?.phone || "N/A",
        email: settings?.email || "N/A",
        address: `${settings?.street || "123 Main St"}, ${settings?.city || "City"}, ${settings?.state || "State"} ${settings?.postalCode || "00000"}`,
        hours: settings?.businessHours as Record<string, string> || {
            "Mon - Fri": "8:00 AM - 6:00 PM",
            "Saturday": "9:00 AM - 4:00 PM",
            "Sunday": "Closed"
        }
    };

    const socialLinks = [
        { icon: Facebook, url: settings?.facebookUrl, label: "Facebook" },
        { icon: Instagram, url: settings?.instagramUrl, label: "Instagram" },
        { icon: Twitter, url: settings?.twitterUrl, label: "Twitter" },
        { icon: Linkedin, url: settings?.linkedinUrl, label: "LinkedIn" },
        { icon: Youtube, url: settings?.youtubeUrl, label: "YouTube" },
    ].filter(link => link.url); // Only show links that exist

    return (
        <div className="bg-slate-50 min-h-screen">
            {/* Hero Section */}
            <section className="bg-slate-900 text-white py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-black font-heading mb-6">
                        GET IN TOUCH
                    </h1>
                    <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                        We're here to help with all your tire and wheel needs. Reach out to us directly or visit our shop.
                    </p>
                </div>
            </section>

            <div className="container mx-auto px-4 py-16">
                <div className="grid lg:grid-cols-3 gap-12">

                    {/* Contact Information */}
                    <div className="lg:col-span-1 space-y-8">
                        <Card className="border-none shadow-lg bg-white overflow-hidden">
                            <div className="bg-[var(--color-brand-red)] p-4">
                                <h3 className="text-white font-bold text-lg flex items-center gap-2">
                                    <Phone className="w-5 h-5" /> Contact Info
                                </h3>
                            </div>
                            <CardContent className="p-6 space-y-6">
                                <div>
                                    <p className="text-sm text-slate-500 font-semibold uppercase tracking-wider mb-1">Phone</p>
                                    <a href={`tel:${contactInfo.phone}`} className="text-xl font-bold text-slate-900 hover:text-[var(--color-brand-red)] transition-colors">
                                        {contactInfo.phone}
                                    </a>
                                </div>
                                <div>
                                    <p className="text-sm text-slate-500 font-semibold uppercase tracking-wider mb-1">Email</p>
                                    <a href={`mailto:${contactInfo.email}`} className="text-lg font-medium text-slate-900 hover:text-[var(--color-brand-red)] transition-colors">
                                        {contactInfo.email}
                                    </a>
                                </div>
                                <div>
                                    <p className="text-sm text-slate-500 font-semibold uppercase tracking-wider mb-1">Address</p>
                                    <address className="text-lg text-slate-700 not-italic leading-relaxed">
                                        {contactInfo.address}
                                    </address>
                                </div>

                                {socialLinks.length > 0 && (
                                    <div className="pt-6 border-t border-slate-100">
                                        <p className="text-sm text-slate-500 font-semibold uppercase tracking-wider mb-4">Follow Us</p>
                                        <div className="flex gap-4">
                                            {socialLinks.map((social, idx) => (
                                                <Link key={idx} href={social.url!} target="_blank" className="p-2 bg-slate-100 rounded-full text-slate-600 hover:bg-[var(--color-brand-red)] hover:text-white transition-colors">
                                                    <social.icon className="w-5 h-5" />
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        <Card className="border-none shadow-lg bg-white overflow-hidden">
                            <div className="bg-slate-800 p-4">
                                <h3 className="text-white font-bold text-lg flex items-center gap-2">
                                    <Clock className="w-5 h-5" /> Business Hours
                                </h3>
                            </div>
                            <CardContent className="p-6">
                                <ul className="space-y-3">
                                    {Object.entries(contactInfo.hours).map(([day, time]) => (
                                        <li key={day} className="flex justify-between items-center text-slate-700 py-1 border-b border-slate-50 last:border-0">
                                            <span className="font-medium">{day}</span>
                                            <span>{time as string}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Map / Visual Section */}
                    <div className="lg:col-span-2">
                        <div className="bg-slate-200 rounded-2xl h-[600px] w-full flex items-center justify-center relative overflow-hidden shadow-inner">
                            {/* In a real app, this would be a Google Maps embed */}
                            <div className="absolute inset-0 opacity-50">
                                <img
                                    src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80"
                                    alt="Map Background"
                                    className="w-full h-full object-cover grayscale"
                                />
                            </div>
                            <div className="bg-white/90 backdrop-blur-sm p-8 rounded-xl shadow-xl text-center z-10 max-w-md mx-4">
                                <MapPin className="w-12 h-12 text-[var(--color-brand-red)] mx-auto mb-4 animate-bounce" />
                                <h3 className="text-2xl font-bold text-slate-900 mb-2">Locate Us</h3>
                                <p className="text-slate-600 mb-6">
                                    {contactInfo.address}
                                </p>
                                <Button className="bg-[var(--color-brand-red)] hover:bg-red-700 w-full" asChild>
                                    <a
                                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contactInfo.address)}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        Open in Google Maps
                                    </a>
                                </Button>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
