import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomBar } from "@/components/layout/MobileBottomBar";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: "A & Q Custom Wheels and Tires | Tires & Auto Repair in St. Louis, MO",
  description: "Your trusted St. Louis auto shop for affordable new & used tires, custom wheels, and full-service auto repair. Call (314) 351-3377 today!",
  keywords: [
    "custom wheels St. Louis",
    "tires St. Louis",
    "used tires St. Louis",
    "auto repair St. Louis",
    "wheel repair",
    "mechanic St. Louis",
    "A and Q tires",
    "rims St. Louis",
    "brakes",
    "alignment",
  ],
  openGraph: {
    title: "A & Q Custom Wheels and Tires - St. Louis",
    description: "Premium custom wheels, affordable tires, and expert auto repair in St. Louis, MO.",
    url: "https://aqtires.com",
    siteName: "A & Q Custom Wheels and Tires",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["AutoRepair", "TireShop"],
    "name": "A & Q Custom Wheels and Tires",
    "image": "https://aqtires.com/logo.png", // Placeholder or needs to be actual
    "url": "https://aqtires.com",
    "telephone": "(314) 351-3377",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "4036 S Grand",
      "addressLocality": "St. Louis",
      "addressRegion": "MO",
      "postalCode": "63118",
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 38.5866,
      "longitude": -90.2435
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday"
        ],
        "opens": "08:00",
        "closes": "18:00"
      }
    ]
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${outfit.variable} font-sans antialiased flex flex-col min-h-screen`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
        <MobileBottomBar />
      </body>
    </html>
  );
}
