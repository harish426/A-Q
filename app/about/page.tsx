import { Wrench, Disc, Activity, Gauge, MapPin, Clock, Phone, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";

export default function AboutPage() {
    return (
        <div className="bg-black min-h-screen">
            {/* Hero Section */}
            <section className="bg-slate-900 text-white py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-6xl font-black font-heading tracking-tight mb-6">
                        SINCE 2005
                    </h1>
                    <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
                        A&Q Custom Wheels and Tires has been St. Louis' premier destination for automotive excellence.
                        We don't just fix cars; we elevate the driving experience.
                    </p>
                </div>
            </section>

            {/* Main Content */}
            <div className="container mx-auto px-4 py-16 space-y-24">

                {/* Section 1: Our Mission & General Repairs */}
                <section className="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <span className="text-[var(--color-brand-red)] font-bold tracking-widest uppercase text-sm mb-2 block">Our Expertise</span>
                        <h2 className="text-3xl font-bold text-white mb-6">Expert Auto Repairs</h2>
                        <p className="text-slate-600 mb-6 text-lg">
                            Our team of certified mechanics uses state-of-the-art diagnostic equipment to service all makes and models.
                            From routine maintenance to complex engine repairs, we treat every vehicle as if it were our own.
                        </p>
                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { icon: Disc, label: "Brake Service" },
                                { icon: Activity, label: "Suspension" },
                                { icon: Gauge, label: "Alignments" },
                                { icon: Wrench, label: "Tune-ups" },
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-3 bg-slate-900 p-3 rounded-lg shadow-sm border border-slate-800">
                                    <item.icon className="w-5 h-5 text-[var(--color-brand-red)]" />
                                    <span className="font-semibold text-slate-800">{item.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="relative">
                        <div className="absolute inset-0 bg-[var(--color-brand-red)] transform rotate-3 rounded-2xl opacity-10"></div>
                        <img
                            src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&q=80"
                            alt="Mechanic working on car"
                            className="relative rounded-2xl shadow-xl w-full object-cover h-[400px]"
                        />
                    </div>
                </section>

                {/* Section 2: Tires & Wheels Highlight (Featured) */}
                <section className="bg-slate-900 rounded-3xl p-8 md:p-16 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-5">
                        <Disc className="w-96 h-96" />
                    </div>

                    <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <div className="inline-block px-4 py-1 rounded-full bg-red-600 text-white text-xs font-bold uppercase tracking-wider mb-4">
                                Specialty Service
                            </div>
                            <h2 className="text-3xl md:text-5xl font-black font-heading mb-6">
                                TIRES & CUSTOM WHEELS
                            </h2>
                            <p className="text-slate-300 text-lg mb-8 leading-relaxed">
                                We are best known for our extensive selection of custom wheels and performance tires.
                                Whether you're looking for off-road durability or street performance, we fit your ride with the perfect shoes.
                            </p>
                            <ul className="space-y-4 mb-8">
                                <li className="flex items-start gap-3">
                                    <Star className="w-6 h-6 text-yellow-400 shrink-0" />
                                    <div>
                                        <strong className="text-white block">Precision Balancing</strong>
                                        <span className="text-slate-400 text-sm">Road-force balancing for a vibration-free ride.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Star className="w-6 h-6 text-yellow-400 shrink-0" />
                                    <div>
                                        <strong className="text-white block">Custom Fitments</strong>
                                        <span className="text-slate-400 text-sm">Expert advice on offset, backspacing, and tire stretching.</span>
                                    </div>
                                </li>
                            </ul>
                            <div className="flex gap-4">
                                <Button asChild size="lg" className="bg-[var(--color-brand-red)] hover:bg-red-700 font-bold border-none">
                                    <Link href="/wheels">Shop Wheels</Link>
                                </Button>
                                <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-slate-800">
                                    <Link href="/tires">Shop Tires</Link>
                                </Button>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <img src="https://images.unsplash.com/photo-1549557404-5f11a4325c2a?auto=format&fit=crop&q=80" alt="Wheel 1" className="rounded-xl shadow-lg transform translate-y-4" />
                            <img src="https://images.unsplash.com/photo-1580273916550-e323be2ed5d6?auto=format&fit=crop&q=80" alt="Wheel 2" className="rounded-xl shadow-lg transform -translate-y-4" />
                        </div>
                    </div>
                </section>

                {/* Section 3: Location & Contact */}
                <section className="grid md:grid-cols-3 gap-8">
                    <Card className="border-none shadow-none bg-transparent">
                        <CardContent className="flex flex-col items-center text-center p-6">
                            <div className="w-12 h-12 bg-slate-900 rounded-full shadow-md flex items-center justify-center text-[var(--color-brand-red)] mb-4">
                                <MapPin className="w-6 h-6" />
                            </div>
                            <h3 className="font-bold text-lg mb-2">Visit Us</h3>
                            <p className="text-slate-600">
                                1234 Kingshighway Blvd<br />
                                St. Louis, MO 63110
                            </p>
                        </CardContent>
                    </Card>
                    <Card className="border-none shadow-none bg-transparent">
                        <CardContent className="flex flex-col items-center text-center p-6">
                            <div className="w-12 h-12 bg-slate-900 rounded-full shadow-md flex items-center justify-center text-[var(--color-brand-red)] mb-4">
                                <Clock className="w-6 h-6" />
                            </div>
                            <h3 className="font-bold text-lg mb-2">Business Hours</h3>
                            <p className="text-slate-600">
                                Mon - Fri: 8:00 AM - 6:00 PM<br />
                                Sat: 9:00 AM - 4:00 PM
                            </p>
                        </CardContent>
                    </Card>
                    <Card className="border-none shadow-none bg-transparent">
                        <CardContent className="flex flex-col items-center text-center p-6">
                            <div className="w-12 h-12 bg-white rounded-full shadow-md flex items-center justify-center text-[var(--color-brand-red)] mb-4">
                                <Phone className="w-6 h-6" />
                            </div>
                            <h3 className="font-bold text-lg mb-2">Contact Us</h3>
                            <p className="text-slate-600">
                                (314) 351-3377<br />
                                info@aqtires.com
                            </p>
                        </CardContent>
                    </Card>
                </section>

            </div>
        </div>
    );
}
