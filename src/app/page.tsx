"use client";

import { useState, useEffect } from "react";
import { usePropertyStore } from "@/store/usePropertyStore";
import { HeroSection } from "@/components/HeroSection";
import { PropertyCard } from "@/components/PropertyCard";

export default function Home() {
  const { properties } = usePropertyStore();
  const [isMounted, setIsMounted] = useState(false);
  
  // Search and Filter State
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [selectedBhk, setSelectedBhk] = useState("All");

  // Prevent hydration mismatch for zustand persist
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const filteredProperties = properties.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === "All" || p.type === selectedType;
    const matchesBhk = selectedBhk === "All" || p.bhk === selectedBhk;
    return matchesSearch && matchesType && matchesBhk;
  });

  return (
    <div>
      <HeroSection 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedType={selectedType}
        setSelectedType={setSelectedType}
        selectedBhk={selectedBhk}
        setSelectedBhk={setSelectedBhk}
      />

      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-2xl font-bold">Discover Properties</h2>
        <span className="text-[var(--color-muted-foreground)] text-sm font-medium">
          {isMounted ? filteredProperties.length : 0} results found
        </span>
      </div>

      {!isMounted ? (
        // Loading Shimmer
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map(i => (
            <div key={i} className="bg-[var(--color-card)] rounded-[var(--radius-lg)] h-96 animate-pulse border border-[var(--color-border)]">
              <div className="h-64 bg-gray-200 rounded-t-[var(--radius-lg)]"></div>
              <div className="p-6 space-y-4">
                <div className="h-6 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                <div className="h-8 bg-gray-200 rounded w-1/3 mt-4"></div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        // Discovery Grid
        <>
          {filteredProperties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProperties.map(property => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-[var(--color-card)] rounded-[var(--radius-lg)] border border-[var(--color-border)]">
              <h3 className="text-xl font-bold mb-2">No properties found</h3>
              <p className="text-[var(--color-muted-foreground)]">Try adjusting your search or filters.</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
