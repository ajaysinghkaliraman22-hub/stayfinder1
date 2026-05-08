"use client";

import { useState } from "react";
import { usePropertyStore } from "@/store/usePropertyStore";
import { useRouter } from "next/navigation";
import { PlusCircle, X } from "lucide-react";

export default function AdminPage() {
  const router = useRouter();
  const { addProperty } = usePropertyStore();

  const [name, setName] = useState("");
  const [type, setType] = useState<"Flat" | "PG">("Flat");
  const [price, setPrice] = useState("");
  const [bhk, setBhk] = useState("2BHK");
  const [location, setLocation] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [virtualTourUrl, setVirtualTourUrl] = useState("");
  const [videoWalkthroughUrl, setVideoWalkthroughUrl] = useState("");
  
  const [amenities, setAmenities] = useState<string[]>([]);
  const [newAmenity, setNewAmenity] = useState("");

  const handleAddAmenity = (e: React.MouseEvent | React.KeyboardEvent) => {
    e.preventDefault();
    if (newAmenity.trim() && !amenities.includes(newAmenity.trim())) {
      setAmenities([...amenities, newAmenity.trim()]);
      setNewAmenity("");
    }
  };

  const handleRemoveAmenity = (amenityToRemove: string) => {
    setAmenities(amenities.filter(a => a !== amenityToRemove));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    addProperty({
      name,
      type,
      price: Number(price),
      bhk: type === "PG" ? "N/A" : bhk,
      location,
      amenities,
      imageUrl: imageUrl || "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1973&auto=format&fit=crop", // Fallback image
      virtualTourUrl: virtualTourUrl || undefined,
      videoWalkthroughUrl: videoWalkthroughUrl || undefined,
    });

    router.push("/");
  };

  return (
    <div className="max-w-3xl mx-auto py-12">
      <div className="bg-[var(--color-card)] p-8 sm:p-12 rounded-[var(--radius-lg)] shadow-sm border border-[var(--color-border)]">
        
        <div className="flex items-center gap-3 mb-8 pb-6 border-b border-[var(--color-border)]">
          <div className="p-3 bg-[var(--color-primary)] text-white rounded-full">
            <PlusCircle className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-[var(--color-foreground)]">Add New Property</h1>
            <p className="text-[var(--color-muted-foreground)]">Fill in the details below to list a new property.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-[var(--color-foreground)]">Property Name *</label>
              <input required type="text" value={name} onChange={e => setName(e.target.value)} className="w-full p-3 rounded-md bg-[var(--color-muted)] border-none outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-shadow" placeholder="e.g., Skyline Apartment" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-[var(--color-foreground)]">Location *</label>
              <input required type="text" value={location} onChange={e => setLocation(e.target.value)} className="w-full p-3 rounded-md bg-[var(--color-muted)] border-none outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-shadow" placeholder="e.g., Bandra West, Mumbai" />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-bold text-[var(--color-foreground)]">Property Type</label>
              <select value={type} onChange={e => setType(e.target.value as "Flat" | "PG")} className="w-full p-3 rounded-md bg-[var(--color-muted)] border-none outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-shadow cursor-pointer">
                <option value="Flat">Flat</option>
                <option value="PG">PG</option>
              </select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-bold text-[var(--color-foreground)]">Monthly Price (₹) *</label>
              <input required type="number" value={price} onChange={e => setPrice(e.target.value)} className="w-full p-3 rounded-md bg-[var(--color-muted)] border-none outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-shadow" placeholder="45000" />
            </div>

            {type === "Flat" && (
              <div className="space-y-2">
                <label className="text-sm font-bold text-[var(--color-foreground)]">BHK Type</label>
                <select value={bhk} onChange={e => setBhk(e.target.value)} className="w-full p-3 rounded-md bg-[var(--color-muted)] border-none outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-shadow cursor-pointer">
                  <option value="1BHK">1 BHK</option>
                  <option value="2BHK">2 BHK</option>
                  <option value="3BHK">3 BHK</option>
                  <option value="4+BHK">4+ BHK</option>
                </select>
              </div>
            )}
          </div>

          <div className="space-y-4 pt-4 border-t border-[var(--color-border)]">
            <h3 className="text-lg font-bold">Media</h3>
            
            <div className="space-y-2">
              <label className="text-sm font-bold text-[var(--color-foreground)]">Main Image URL</label>
              <input type="url" value={imageUrl} onChange={e => setImageUrl(e.target.value)} className="w-full p-3 rounded-md bg-[var(--color-muted)] border-none outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-shadow" placeholder="https://..." />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-bold text-[var(--color-foreground)]">360° Virtual Tour (Iframe URL)</label>
              <input type="url" value={virtualTourUrl} onChange={e => setVirtualTourUrl(e.target.value)} className="w-full p-3 rounded-md bg-[var(--color-muted)] border-none outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-shadow" placeholder="https://..." />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-[var(--color-foreground)]">Video Walkthrough (YouTube Embed URL)</label>
              <input type="url" value={videoWalkthroughUrl} onChange={e => setVideoWalkthroughUrl(e.target.value)} className="w-full p-3 rounded-md bg-[var(--color-muted)] border-none outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-shadow" placeholder="https://www.youtube.com/embed/..." />
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-[var(--color-border)]">
            <h3 className="text-lg font-bold">Amenities</h3>
            
            <div className="flex gap-2">
              <input 
                type="text" 
                value={newAmenity} 
                onChange={e => setNewAmenity(e.target.value)} 
                className="flex-1 p-3 rounded-md bg-[var(--color-muted)] border-none outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-shadow" 
                placeholder="e.g., Wi-Fi, AC, Balcony" 
                onKeyDown={(e) => e.key === 'Enter' && handleAddAmenity(e)}
              />
              <button onClick={handleAddAmenity} className="bg-gray-800 hover:bg-gray-900 text-white px-6 py-3 rounded-md font-medium transition-colors">
                Add
              </button>
            </div>
            
            {amenities.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-4">
                {amenities.map(amenity => (
                  <span key={amenity} className="flex items-center gap-1 bg-blue-100 text-blue-800 px-3 py-1.5 rounded-full text-sm font-semibold">
                    {amenity}
                    <button type="button" onClick={() => handleRemoveAmenity(amenity)} className="text-blue-500 hover:text-blue-900 focus:outline-none">
                      <X className="h-4 w-4" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="pt-8">
            <button type="submit" className="w-full bg-[var(--color-primary)] hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg transition-all hover:shadow-xl hover:-translate-y-1 text-lg">
              Publish Listing
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
