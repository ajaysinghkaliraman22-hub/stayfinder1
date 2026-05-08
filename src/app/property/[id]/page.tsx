"use client";

import { usePropertyStore } from "@/store/usePropertyStore";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { MapPin, BedDouble, ArrowLeft, CheckCircle2 } from "lucide-react";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import Link from "next/link";

export default function PropertyDetail() {
  const params = useParams();
  const router = useRouter();
  const { properties } = usePropertyStore();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return <div className="h-screen flex items-center justify-center animate-pulse">Loading...</div>;

  const property = properties.find(p => p.id === params.id);

  if (!property) {
    return (
      <div className="text-center py-32">
        <h1 className="text-4xl font-bold mb-4">Property Not Found</h1>
        <p className="text-[var(--color-muted-foreground)] mb-8">The property you are looking for does not exist.</p>
        <Link href="/" className="bg-[var(--color-primary)] text-white px-6 py-3 rounded-full hover:bg-blue-700 transition-colors">
          Return Home
        </Link>
      </div>
    );
  }

  return (
    <div className="pb-24">
      <button 
        onClick={() => router.back()}
        className="flex items-center gap-2 text-[var(--color-muted-foreground)] hover:text-[var(--color-foreground)] mb-6 transition-colors"
      >
        <ArrowLeft className="h-5 w-5" /> Back to Listings
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          
          <div className="relative h-[400px] sm:h-[500px] rounded-[var(--radius-lg)] overflow-hidden shadow-md">
            <img 
              src={property.imageUrl} 
              alt={property.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider text-[var(--color-foreground)] shadow-sm">
              {property.type}
            </div>
          </div>

          <div className="bg-[var(--color-card)] p-8 rounded-[var(--radius-lg)] shadow-sm border border-[var(--color-border)]">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
              <div>
                <h1 className="text-3xl font-extrabold mb-2 text-[var(--color-foreground)]">{property.name}</h1>
                <p className="text-lg text-[var(--color-muted-foreground)] flex items-center gap-2">
                  <MapPin className="h-5 w-5" /> {property.location}
                </p>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-sm text-[var(--color-muted-foreground)] uppercase tracking-wider font-semibold">Monthly Rent</p>
                <p className="text-4xl font-black text-[var(--color-primary)]">
                  ₹{property.price.toLocaleString('en-IN')}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 mt-6 pt-6 border-t border-[var(--color-border)]">
              <div className="bg-[var(--color-muted)] px-4 py-2 rounded-lg flex items-center gap-2 font-medium">
                <BedDouble className="h-5 w-5 text-[var(--color-primary)]" />
                {property.bhk}
              </div>
            </div>
          </div>

          {property.virtualTourUrl && (
            <div className="bg-[var(--color-card)] p-8 rounded-[var(--radius-lg)] shadow-sm border border-[var(--color-border)]">
              <h2 className="text-2xl font-bold mb-6">360° Virtual Tour</h2>
              <div className="aspect-video w-full rounded-lg overflow-hidden bg-[var(--color-muted)]">
                <iframe 
                  src={property.virtualTourUrl} 
                  className="w-full h-full border-none"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          )}

          {property.videoWalkthroughUrl && (
            <div className="bg-[var(--color-card)] p-8 rounded-[var(--radius-lg)] shadow-sm border border-[var(--color-border)]">
              <h2 className="text-2xl font-bold mb-6">Video Walkthrough</h2>
              <div className="aspect-video w-full rounded-lg overflow-hidden bg-black">
                <iframe 
                  src={property.videoWalkthroughUrl} 
                  className="w-full h-full border-none"
                  allowFullScreen
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                ></iframe>
              </div>
            </div>
          )}

        </div>

        <div className="space-y-8">
          
          <div className="bg-[var(--color-card)] p-8 rounded-[var(--radius-lg)] shadow-sm border border-[var(--color-border)] sticky top-28">
            <h3 className="text-xl font-bold mb-6">Amenities</h3>
            <ul className="space-y-4">
              {property.amenities.map((amenity, index) => (
                <li key={index} className="flex items-center gap-3 text-[var(--color-foreground)]">
                  <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="font-medium text-lg">{amenity}</span>
                </li>
              ))}
            </ul>
            
            <div className="mt-8 pt-8 border-t border-[var(--color-border)]">
              <p className="text-sm text-[var(--color-muted-foreground)] mb-4">
                Interested in this property? Tap the WhatsApp button to contact the owner directly!
              </p>
            </div>
          </div>

        </div>
      </div>

      <WhatsAppButton message={`Hi! I'm interested in the ${property.name} (${property.bhk} ${property.type}) located in ${property.location}. Is it still available?`} />
    </div>
  );
}
