import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Star, Shield, Clock, MapPin, Phone, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { OffersMarquee } from "@/components/marketing/OffersMarquee";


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
          <div className="flex justify-center mb-10">
            <Image
              src="/uploads/logo4.jpeg"
              alt="A&Q Logo"
              width={600}
              height={300}
              className="h-64 w-auto object-contain drop-shadow-2xl"
              priority
            />
          </div>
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

      {/* Offers Marquee */}
      <OffersMarquee />

      {/* Value Props - "Advertising" Style Icons */}
      <section className="bg-black pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Star, title: "Top Rated Service", desc: "5-Star reputation for honesty and quality in St. Louis." },
              { icon: Shield, title: "Warranty Included", desc: "Road hazard protection available on new tire purchases." },
              { icon: Clock, title: "Fast Turnaround", desc: "Same-day service on most tires and repairs." }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center p-6">
                <div className="w-16 h-16 bg-slate-900 rounded-2xl shadow-lg border border-slate-800 flex items-center justify-center text-[var(--color-brand-red)] mb-6 transform rotate-3 hover:rotate-6 transition-transform duration-300">
                  <item.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2 font-heading">{item.title}</h3>
                <p className="text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Services - Magazine Layout */}
      <section className="py-20 bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <span className="text-[var(--color-brand-red)] font-bold tracking-widest uppercase text-sm mb-2 block">Our Expertise</span>
              <h2 className="text-4xl md:text-5xl font-black font-heading text-white tracking-tight">
                MASTER MECHANICS
              </h2>
            </div>
            <Button asChild variant="ghost" className="text-white hover:bg-slate-900 group">
              <Link href="/services">
                View All Services <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { title: "Brakes", img: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=600", href: "/services#brakes" },
              { title: "Suspension", img: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&q=80&w=600", href: "/services#suspension" },
              { title: "Alignment", img: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=600", href: "/services#alignment" },
              { title: "Wheels", img: "https://cdn11.bigcommerce.com/s-60u4maydte/images/stencil/1280x1280/products/1367/8904/CV65-18085-6550-26MB12-1__86865.1736864806.jpg?c=2", href: "/wheels" },
              { title: "Powder Coating", img: "/uploads/powdercoating.png", href: "/services#powder-coating" },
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
              <Button asChild size="lg" variant="outline" className="h-14 px-8 bg-transparent border-white text-white hover:bg-white/10 font-bold text-lg rounded-full">
                <a href="tel:3143513377">Call Us Now</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Info Grid Section */}
      <section className="bg-black py-20 border-t border-slate-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {/* History Card - Wide */}
            <div className="col-span-1 md:col-span-2 lg:col-span-2 bg-slate-900 p-8 rounded-2xl border border-slate-800 hover:border-[var(--color-brand-red)] hover:shadow-lg transition-all duration-300 group">
              <h3 className="text-2xl font-bold font-heading mb-4 text-white group-hover:text-[var(--color-brand-red)] transition-colors">Since 2012</h3>
              <p className="text-slate-400 text-lg leading-relaxed">
                We have been providing quality tires, wheels and service since 2012. We host the largest wheel display in St. Louis with over 400 wheels from 20+ manufacturers. The friendly faces of our family business are available to serve you.
              </p>
            </div>

            {/* Layaway Card */}
            <div className="bg-[var(--color-brand-red)] p-8 rounded-2xl text-white transform hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
              <h3 className="text-2xl font-black font-heading mb-2 uppercase tracking-tight">ACIMA AVAILABLE!</h3>
              <div className="text-4xl font-black mb-1">FINANCE</div>
              <div className="text-xl opacity-90">for 90 Days</div>
            </div>

            {/* Tesla Card */}
            <Link href="/services" className="bg-slate-900 p-8 rounded-2xl text-white group hover:shadow-xl transition-all duration-300 relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-2xl font-bold font-heading mb-2">Tesla & EV Service</h3>
                <p className="text-slate-300 mb-6">Tire Installation And Repair Available</p>
                <span className="inline-flex items-center font-bold text-[var(--color-brand-red)] group-hover:text-white transition-colors">
                  Click Here <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <Sparkles className="w-24 h-24" />
              </div>
            </Link>

            {/* Specialty Tires */}
            <Link href="/tires" className="bg-slate-900 p-8 rounded-2xl border border-slate-800 hover:border-[var(--color-brand-red)] hover:shadow-lg transition-all duration-300 group">
              <h3 className="text-xl font-bold font-heading mb-2 text-white">Specialty Tires</h3>
              <p className="text-slate-400 mb-6">Trailer, ATV, & Lawn tires available.</p>
              <span className="inline-flex items-center font-bold text-[var(--color-brand-red)]">
                Learn more <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>

            {/* Hiring
            <Link href="/contact" className="bg-slate-50 p-8 rounded-2xl border-2 border-dashed border-slate-200 hover:border-[var(--color-brand-red)] hover:bg-red-50 transition-all duration-300 group text-center flex flex-col items-center justify-center">
              <h3 className="text-xl font-black font-heading mb-2 text-slate-900 uppercase">Now Hiring!</h3>
              <p className="text-slate-600 mb-4 font-medium">For 2 Full Time Positions</p>
              <span className="inline-flex items-center px-4 py-2 rounded-full bg-slate-900 text-white text-sm font-bold group-hover:bg-[var(--color-brand-red)] transition-colors">
                Click Here Or Call To Apply!
              </span>
            </Link> */}

            {/* Benefits */}
            <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 hover:border-[var(--color-brand-red)] hover:shadow-lg transition-all duration-300 group">
              <h3 className="text-xl font-bold font-heading mb-4 text-white">Why Choose Us?</h3>
              <ul className="space-y-3">
                {[
                  "New and used tires from major manufacturers",
                  "We support local unions and family businesses",
                  "75% of our customers are repeat business"
                ].map((item, i) => (
                  <li key={i} className="flex items-start text-slate-400">
                    <Star className="w-5 h-5 mr-3 text-[var(--color-brand-red)] shrink-0" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services List */}
            <div className="md:col-span-2 bg-slate-900 p-8 rounded-2xl border border-slate-800 hover:border-[var(--color-brand-red)] hover:shadow-lg transition-all duration-300 group">
              <h3 className="text-xl font-bold font-heading mb-4 text-white">Our Services Include</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Brake installation",
                  "Shock and strut installation",
                  "Suspension and alignments",
                  "State inspections",
                  "Wheel Curb Rash Repair",
                  "Custom Wheel Coloring",
                  "Wheel Refurbishing",
                  "Wheel Straightening",
                  "Powder Coating",
                  "Rust & Corrosion Repair"
                ].map((item, i) => (
                  <div key={i} className="flex items-center text-slate-300 font-medium p-3 bg-black rounded-lg border border-slate-800 hover:border-slate-700 transition-colors">
                    <div className="w-2 h-2 rounded-full bg-[var(--color-brand-red)] mr-3" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
