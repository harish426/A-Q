import Link from "next/link";
import { ArrowRight, Star, Shield, Clock, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";


export default function Home() {
  return (
    <div className="flex flex-col min-h-screen font-sans">

      {/* Hero Section - High Impact */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Abstract/Dark Background Image */}
        <div
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1542282088-fe8426682b8f?q=80&w=2000&auto=format&fit=crop')",
          }}
        >
          <div className="absolute inset-0 bg-slate-900/80 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
        </div>

        <div className="container relative z-10 px-4 pt-20 text-center text-white">
          <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-[var(--color-brand-red)]/20 border border-[var(--color-brand-red)]/50 backdrop-blur-sm">
            <span className="text-[var(--color-brand-red)] font-bold tracking-wider text-sm uppercase">St. Louis' Preferred Auto Shop</span>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black font-heading tracking-tighter mb-6 leading-[1.1]">
            DRIVE WITH <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-600">CONFIDENCE</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            Premium Tires. Custom Wheels. Expert Mechanics.
            <br className="hidden md:block" />
            <span className="text-white font-medium">Experience the difference today.</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Button asChild size="lg" className="h-14 px-8 text-lg rounded-full bg-[var(--color-brand-red)] hover:bg-red-600 shadow-xl shadow-red-900/20 border-0">
              <a href="tel:3143513377">
                <Phone className="w-5 h-5 mr-2 fill-current" />
                (314) 351-3377
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-14 px-8 text-lg rounded-full bg-white/10 hover:bg-white/20 text-white border-white/20 backdrop-blur-md">
              <Link href="/tires">Shop Tires Online</Link>
            </Button>
          </div>


        </div>
      </section>

      {/* Value Props - "Advertising" Style Icons */}
      <section className="bg-slate-50 pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Star, title: "Top Rated Service", desc: "5-Star reputation for honesty and quality in St. Louis." },
              { icon: Shield, title: "Warranty Included", desc: "Road hazard protection available on new tire purchases." },
              { icon: Clock, title: "Fast Turnaround", desc: "Same-day service on most tires and repairs." }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center p-6">
                <div className="w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center text-[var(--color-brand-red)] mb-6 transform rotate-3 hover:rotate-6 transition-transform duration-300">
                  <item.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 font-heading">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Services - Magazine Layout */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <span className="text-[var(--color-brand-red)] font-bold tracking-widest uppercase text-sm mb-2 block">Our Expertise</span>
              <h2 className="text-4xl md:text-5xl font-black font-heading text-slate-900 tracking-tight">
                MASTER MECHANICS
              </h2>
            </div>
            <Button asChild variant="ghost" className="text-slate-900 hover:bg-slate-100 group">
              <Link href="/services">
                View All Services <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: "Brakes", img: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=600", href: "/services#brakes" },
              { title: "Suspension", img: "https://images.unsplash.com/photo-1552857865-da2553b6fa75?auto=format&fit=crop&q=80&w=600", href: "/services#suspension" },
              { title: "Alignment", img: "https://images.unsplash.com/photo-1504222490345-c075b594ca9a?auto=format&fit=crop&q=80&w=600", href: "/services#alignment" },
              { title: "Wheels", img: "https://images.unsplash.com/photo-1594911772125-07fc7a2d8d9f?auto=format&fit=crop&q=80&w=600", href: "/wheels" },
            ].map((s, i) => (
              <Link key={i} href={s.href} className="group relative h-80 overflow-hidden rounded-2xl block">
                <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-slate-900/10 transition-colors z-10" />
                <img src={s.img} alt={s.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute bottom-0 left-0 right-0 p-6 z-20 bg-gradient-to-t from-slate-900/90 to-transparent">
                  <h3 className="text-2xl font-bold text-white font-heading">{s.title}</h3>
                  <p className="text-slate-300 text-sm mt-1 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    Learn More &rarr;
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / Map Section */}
      <section className="bg-slate-900 text-white py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 opacity-10">
          <Star className="w-96 h-96" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto bg-[var(--color-brand-red)] rounded-3xl p-10 md:p-16 shadow-2xl text-center transform hover:scale-[1.01] transition-transform duration-300">
            <h2 className="text-3xl md:text-5xl font-black font-heading tracking-tight mb-6">
              READY TO RIDE?
            </h2>
            <p className="text-xl text-red-100 mb-8 max-w-2xl mx-auto">
              Visit us today. No appointment needed for tire checks.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="h-14 px-8 bg-white text-[var(--color-brand-red)] hover:bg-slate-100 border-none font-bold text-lg rounded-full">
                <a href="https://maps.google.com/?q=A+and+Q+Custom+Wheels+and+Tires" target="_blank">
                  <MapPin className="w-5 h-5 mr-2" />
                  Get Directions
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-14 px-8 border-white text-white hover:bg-white/10 font-bold text-lg rounded-full">
                <a href="tel:3143513377">Call Us Now</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
