"use client";

import { Search } from "lucide-react";

interface HeroSectionProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedType: string;
  setSelectedType: (type: string) => void;
  selectedBhk: string;
  setSelectedBhk: (bhk: string) => void;
}

export function HeroSection({
  searchQuery,
  setSearchQuery,
  selectedType,
  setSelectedType,
  selectedBhk,
  setSelectedBhk
}: HeroSectionProps) {
  return (
    <div className="relative rounded-[var(--radius-lg)] overflow-hidden bg-gray-900 text-white mb-12 shadow-xl">
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=2000&auto=format&fit=crop" 
          alt="Modern Apartments" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>
      </div>
      
      <div className="relative px-6 py-16 sm:py-24 sm:px-12 text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
          Find Your Perfect <span className="text-[var(--color-primary)]">Stay</span>
        </h1>
        <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto mb-10">
          Discover premium flats and PGs with immersive 360° virtual tours. Experience your next home before you move in.
        </p>

        {/* Search Bar */}
        <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-md p-2 rounded-2xl border border-white/20 shadow-2xl flex flex-col sm:flex-row gap-2">
          
          <div className="flex-1 flex items-center bg-white rounded-xl px-4 py-3">
            <Search className="h-5 w-5 text-gray-400 mr-3" />
            <input 
              type="text" 
              placeholder="Search by location or name..." 
              className="w-full bg-transparent border-none outline-none text-gray-900 placeholder-gray-500 font-medium"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex gap-2">
            <select 
              value={selectedType} 
              onChange={(e) => setSelectedType(e.target.value)}
              className="bg-white text-gray-900 rounded-xl px-4 py-3 border-none outline-none font-medium cursor-pointer"
            >
              <option value="All">All Types</option>
              <option value="Flat">Flat</option>
              <option value="PG">PG</option>
            </select>

            <select 
              value={selectedBhk} 
              onChange={(e) => setSelectedBhk(e.target.value)}
              className="bg-white text-gray-900 rounded-xl px-4 py-3 border-none outline-none font-medium cursor-pointer"
            >
              <option value="All">All BHK</option>
              <option value="1BHK">1 BHK</option>
              <option value="2BHK">2 BHK</option>
              <option value="3BHK">3 BHK</option>
              <option value="4+BHK">4+ BHK</option>
              <option value="N/A">N/A (PG)</option>
            </select>
          </div>
          
        </div>
      </div>
    </div>
  );
}
