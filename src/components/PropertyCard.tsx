"use client";

import { Property } from "@/store/usePropertyStore";
import { MapPin, BedDouble, View } from "lucide-react";
import Link from "next/link";

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  return (
    <Link href={`/property/${property.id}`} className="group block h-full">
      <div className="bg-[var(--color-card)] rounded-[var(--radius-lg)] overflow-hidden border border-[var(--color-border)] shadow-sm hover:shadow-xl transition-all duration-300 h-full flex flex-col group-hover:-translate-y-1">
        
        {/* Image Container */}
        <div className="relative h-64 overflow-hidden">
          <img 
            src={property.imageUrl} 
            alt={property.name} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide text-gray-900">
            {property.type}
          </div>
          
          {property.virtualTourUrl && (
            <div className="absolute top-4 right-4 bg-blue-500/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-sm">
              <View className="h-3.5 w-3.5" /> 360° Tour
            </div>
          )}
        </div>

        {/* Content Container */}
        <div className="p-6 flex flex-col flex-1">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-bold text-[var(--color-foreground)] line-clamp-1 group-hover:text-[var(--color-primary)] transition-colors">
              {property.name}
            </h3>
          </div>
          
          <p className="text-[var(--color-muted-foreground)] flex items-center gap-1.5 text-sm mb-4">
            <MapPin className="h-4 w-4" /> {property.location}
          </p>

          <div className="mt-auto pt-4 border-t border-[var(--color-border)] flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-xs text-[var(--color-muted-foreground)] font-semibold uppercase tracking-wider">Monthly</span>
              <span className="text-2xl font-black text-[var(--color-primary)]">₹{property.price.toLocaleString('en-IN')}</span>
            </div>
            
            <div className="bg-[var(--color-muted)] px-3 py-1.5 rounded-md flex items-center gap-1.5 text-sm font-semibold text-[var(--color-foreground)]">
              <BedDouble className="h-4 w-4 text-[var(--color-primary)]" />
              {property.bhk}
            </div>
          </div>
        </div>

      </div>
    </Link>
  );
}
