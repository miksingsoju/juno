"use client";

import React, { useState } from 'react';
import Sidebar from '@/components/Sidebar';

export default function VenueCuration() {
  const [weddingDetails] = useState({ coupleName: "Mikylla & Partner" });
  
  // Frontend State for Filters
  const [maxBudget, setMaxBudget] = useState(15000);
  const [requireOpenCatering, setRequireOpenCatering] = useState(false);
  const [requireBYOB, setRequireBYOB] = useState(false);

  // Seed data representing different venue archetypes
  const [venues] = useState([
    {
      id: 1,
      name: "The Heirloom Glasshouse",
      baseRent: 4500,
      allowsOutsideCatering: true,
      allowsBYOB: true,
      estCateringPerHead: 35, // Low because you can bring your own food truck/Costco taco bar
      description: "A breathtaking blank-canvas greenhouse. Total creative freedom.",
    },
    {
      id: 2,
      name: "Grand Ballroom Atelier",
      baseRent: 8000,
      allowsOutsideCatering: false, // Forces their in-house caterer
      allowsBYOB: false,
      estCateringPerHead: 110, // High professional vendor fees
      description: "Elegant, but requires their internal premium dining packages.",
    },
    {
      id: 3,
      name: "The Woodland Orchard Barn",
      baseRent: 3200,
      allowsOutsideCatering: true,
      allowsBYOB: false, // Must use their bartender, but food is open
      estCateringPerHead: 50,
      description: "Rustic property with an open food setup, but alcohol is restricted.",
    },
    {
      id: 4,
      name: "Industrial Foundry Vault",
      baseRent: 5500,
      allowsOutsideCatering: true,
      allowsBYOB: true,
      estCateringPerHead: 35,
      description: "An urban loft space allowing full DIY curation from catering to beverages.",
    }
  ]);

  // A quick client-side helper to compute "True Estimated Cost" assuming a modest 100-guest count
  const calculateTrueCost = (baseRent: number, costPerHead: number) => {
    const guestCount = 100; 
    return baseRent + (costPerHead * guestCount);
  };

  // The Live Frontend Filtering Logic
  const filteredVenues = venues.filter(venue => {
    const trueCost = calculateTrueCost(venue.baseRent, venue.estCateringPerHead);
    
    // Condition 1: Must be under the bride's current slider budget
    if (trueCost > maxBudget) return false;
    
    // Condition 2: If toggle is active, venue must allow outside catering
    if (requireOpenCatering && !venue.allowsOutsideCatering) return false;
    
    // Condition 3: If toggle is active, venue must allow BYOB alcohol
    if (requireBYOB && !venue.allowsBYOB) return false;
    
    return true;
  });

  return (
    <div className="flex bg-[#FDFBF7] font-serif antialiased text-stone-800 min-h-screen">
      <Sidebar currentCouple={weddingDetails.coupleName} activeTab="venue" />

      <main className="flex-1 p-12">
        <header className="flex justify-between items-baseline mb-10 border-b border-stone-200/40 pb-6">
          <div>
            <h2 className="text-4xl font-light text-stone-900 tracking-wide">Venue Curation</h2>
            <p className="text-stone-400 text-xs tracking-wider uppercase font-sans mt-2">
              Calculating true venue costs based on open policies versus mandatory vendors.
            </p>
          </div>
          <span className="font-sans text-[10px] tracking-widest uppercase text-stone-400 border border-stone-200 px-3 py-1.5 rounded bg-white">
            Simulated Math: 100 Guests
          </span>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* LEFT COLUMN: THE INTENTIONAL CONTROLS PANEL */}
          <div className="bg-[#FAF7F2] p-8 rounded border border-stone-200/60 shadow-sm space-y-8 h-fit">
            <h3 className="text-lg font-light text-stone-900 tracking-wide border-b border-stone-200 pb-3">Filters</h3>
            
            {/* BUDGET SLIDER */}
            <div className="space-y-2">
              <div className="flex justify-between font-sans text-[10px] uppercase tracking-widest text-stone-500">
                <span>Max Target Investment</span>
                <span className="font-semibold text-stone-900">${maxBudget.toLocaleString()}</span>
              </div>
              <input 
                type="range" min="5000" max="25000" step="500"
                className="w-full accent-stone-900 cursor-pointer"
                value={maxBudget} onChange={(e) => setMaxBudget(Number(e.target.value))}
              />
              <span className="text-[10px] text-stone-400 block font-sans italic">Includes rental fee + baseline food projections.</span>
            </div>

            {/* POLICY TOGGLES */}
            <div className="space-y-4 pt-2">
              <div className="flex items-center justify-between">
                <div>
                  <label className="font-sans text-xs uppercase tracking-wider text-stone-700 block font-medium">Open Food Policy</label>
                  <span className="text-[10px] text-stone-400 font-sans">Allows self-catering or local food trucks.</span>
                </div>
                <input 
                  type="checkbox" className="w-4 h-4 rounded accent-stone-900 cursor-pointer"
                  checked={requireOpenCatering} onChange={(e) => setRequireOpenCatering(e.target.checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <label className="font-sans text-xs uppercase tracking-wider text-stone-700 block font-medium">BYOB Beverage Plan</label>
                  <span className="text-[10px] text-stone-400 font-sans">Allows purchasing bulk supply alcohol.</span>
                </div>
                <input 
                  type="checkbox" className="w-4 h-4 rounded accent-stone-900 cursor-pointer"
                  checked={requireBYOB} onChange={(e) => setRequireBYOB(e.target.checked)}
                />
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: REVENUE RESULTS TARGET */}
          <div className="lg:col-span-2 space-y-6">
            <h3 className="font-sans text-[11px] uppercase tracking-widest text-stone-400 font-semibold mb-4">
              Showing {filteredVenues.length} Architectural Matches
            </h3>

            {filteredVenues.length === 0 ? (
              <div className="bg-white border border-dashed border-stone-200 p-12 text-center rounded text-stone-400 font-sans text-xs uppercase tracking-widest">
                No ateliers found matching this specific threshold. Try adjusting your policy restraints.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredVenues.map((venue) => {
                  const trueCost = calculateTrueCost(venue.baseRent, venue.estCateringPerHead);
                  return (
                    <div key={venue.id} className="bg-white border border-stone-200/60 rounded p-6 shadow-xs flex flex-col justify-between hover:border-stone-400 transition duration-300">
                      <div>
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="text-xl font-light text-stone-900 tracking-wide">{venue.name}</h4>
                        </div>
                        <p className="text-stone-500 font-sans text-xs leading-relaxed mb-4">{venue.description}</p>
                        
                        {/* TAG BADGES */}
                        <div className="flex flex-wrap gap-2 mb-6 font-sans text-[9px] uppercase tracking-wider">
                          <span className={`px-2 py-0.5 rounded ${venue.allowsOutsideCatering ? 'bg-stone-50 text-stone-600 border border-stone-200' : 'bg-rose-50 text-rose-700'}`}>
                            {venue.allowsOutsideCatering ? "✓ Open Catering" : "✖ Exclusive Caterer"}
                          </span>
                          <span className={`px-2 py-0.5 rounded ${venue.allowsBYOB ? 'bg-stone-50 text-stone-600 border border-stone-200' : 'bg-rose-50 text-rose-700'}`}>
                            {venue.allowsBYOB ? "✓ BYOB Friendly" : "✖ Hired Bar Only"}
                          </span>
                        </div>
                      </div>

                      {/* TRUE PRICE METRIC MATRIC */}
                      <div className="border-t border-stone-100 pt-4 flex justify-between items-baseline">
                        <div>
                          <span className="font-sans text-[9px] text-stone-400 uppercase tracking-widest block">Base Rental</span>
                          <span className="text-sm font-medium text-stone-600 font-sans">${venue.baseRent}</span>
                        </div>
                        <div className="text-right">
                          <span className="font-sans text-[9px] text-stone-400 uppercase tracking-widest block">Projected True Cost</span>
                          <span className="text-xl font-light text-stone-900 font-sans">${trueCost.toLocaleString()}</span>
                        </div>
                      </div>

                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>
      </main>
    </div>
  );
}