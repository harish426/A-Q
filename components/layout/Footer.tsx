import Link from "next/link";
import { Facebook, MapPin, Phone, Mail, Clock } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-slate-950 text-white pt-12 pb-6 md:pb-12 border-t border-slate-900">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

                    {/* Brand & Info */}
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold font-heading">
                            A<span className="text-[var(--color-brand-red)]">&</span>Q
                            <span className="block text-sm font-normal text-slate-400">Custom Wheels & Tires</span>
                        </h3>
                        <p className="text-slate-400 text-sm max-w-xs">
                            Your trusted local shop for affordable tires, custom wheels, and full-service auto repair in St. Louis.
                        </p>
                        <div className="flex gap-4 pt-2">
                            <a href="#" className="p-2 bg-slate-900 rounded-full hover:bg-[var(--color-brand-red)] transition-colors border border-slate-800">
                                <Facebook className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h4 className="text-lg font-bold">Quick Links</h4>
                        <ul className="space-y-2 text-sm text-slate-400">
                            <li><Link href="/tires" className="hover:text-[var(--color-brand-red)] transition-colors">Shop Tires</Link></li>
                            <li><Link href="/wheels" className="hover:text-[var(--color-brand-red)] transition-colors">Custom Wheels</Link></li>
                            <li><Link href="/services" className="hover:text-[var(--color-brand-red)] transition-colors">Auto Repair Services</Link></li>
                            <li><Link href="/specials" className="hover:text-[var(--color-brand-red)] transition-colors">Current Specials</Link></li>
                            <li><Link href="/contact" className="hover:text-[var(--color-brand-red)] transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="space-y-4">
                        <h4 className="text-lg font-bold">Contact Us</h4>
                        <div className="space-y-3 text-sm text-slate-400">
                            <div className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-[var(--color-brand-red)] shrink-0" />
                                <span>
                                    4036 S Grand<br />
                                    St. Louis, MO 63118
                                </span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Phone className="w-5 h-5 text-[var(--color-brand-red)] shrink-0" />
                                <a href="tel:3143513377" className="hover:text-white transition-colors">(314)-351-3377</a>
                            </div>
                            <div className="flex items-start gap-3">
                                <Clock className="w-5 h-5 text-[var(--color-brand-red)] shrink-0" />
                                <div>
                                    <p>Mon - Sat: 8:00 AM - 6:00 PM</p>
                                    <p>Sun: Closed</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-[var(--color-brand-red)] shrink-0" />
                                <a href="mailto:info@aqtires.com" className="hover:text-white transition-colors">info@aqtires.com</a>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-slate-900 mt-10 pt-6 text-center text-slate-500 text-xs">
                    <p>© {new Date().getFullYear()} A and Q Custom Wheels and Tires. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
