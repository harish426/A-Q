import { ServiceRequestForm } from "@/components/services/ServiceRequestForm";
import { AlertTriangle, Gauge, Disc, Wrench, Activity, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";

export const dynamic = 'force-dynamic';

export default async function ServicesPage() {
    const services = await prisma.serviceOffer.findMany({
        orderBy: { createdAt: 'desc' }
    });

    return (
        <div className="bg-black min-h-screen pb-20">
            <div className="bg-slate-900 text-white py-12">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl font-bold font-heading mb-4">Auto Repair Services</h1>
                    <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                        Expert mechanics, honest pricing, and fast turnaround. We fix it right the first time.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-12 grid lg:grid-cols-3 gap-12">

                {/* Left Column: Content */}
                <div className="lg:col-span-2 space-y-12">

                    {services.length === 0 ? (
                        <div className="text-center p-12 bg-slate-900 rounded-xl shadow-sm border border-slate-800">
                            <h3 className="text-xl font-bold text-white">No Services Listed</h3>
                            <p className="text-slate-500">Check back later for our service offerings.</p>
                        </div>
                    ) : (
                        services.map((service) => (
                            <div key={service.id} id={service.id} className="bg-slate-900 p-8 rounded-xl shadow-sm border border-slate-800 scroll-mt-24">
                                <div className="flex items-start gap-4 mb-4">
                                    <div className="w-12 h-12 bg-red-100 text-[var(--color-brand-red)] rounded-full flex items-center justify-center shrink-0">
                                        <Wrench className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-bold text-white mb-2">{service.serviceName}</h2>
                                        <p className="text-slate-600 text-lg leading-relaxed">
                                            {service.description}
                                        </p>
                                        <div className="mt-4 flex gap-4 text-sm font-semibold text-slate-700">
                                            <span>Labour: ${service.labourPrice.toFixed(2)}</span>
                                            {service.partsPrice > 0 && <span>Parts: ${service.partsPrice.toFixed(2)}</span>}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}

                    {/* Wheel Repair Section (Call Only) */}
                    <div id="wheel-repair" className="bg-slate-900 text-white p-8 rounded-xl shadow-lg relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 opacity-10">
                            <AlertCircle className="w-48 h-48" />
                        </div>
                        <div className="relative z-10">
                            <h2 className="text-2xl font-bold font-heading mb-4 text-white">Wheel Repair Services</h2>
                            <p className="text-slate-300 mb-6 max-w-xl">
                                Bent wheel? Cracked rim? We offer expert wheel straightening and welding services.
                                <br /><br />
                                <strong className="text-white">Note:</strong> Damages must be inspected in person to determine repairability.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Button asChild size="lg" className="bg-[var(--color-brand-red)] hover:bg-red-700 text-white border-none">
                                    <a href="tel:3143513377">Call for Quote: (314) 351-3377</a>
                                </Button>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Right Column: Form Sticky */}
                <div className="lg:col-span-1">
                    <div className="sticky top-24">
                        <ServiceRequestForm />

                        <div className="mt-8 bg-slate-900 p-6 rounded-xl border border-slate-800">
                            <h3 className="font-bold text-lg mb-2">Why Choose A&Q?</h3>
                            <ul className="space-y-3 text-slate-600">
                                <li className="flex gap-2">✅ Experienced Mechanics</li>
                                <li className="flex gap-2">✅ Transparent Pricing</li>
                                <li className="flex gap-2">✅ Fast Turnaround</li>
                                <li className="flex gap-2">✅ Locally Owned</li>
                            </ul>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
