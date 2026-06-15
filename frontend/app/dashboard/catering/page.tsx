"use client";

import React, { useState } from 'react';
import Sidebar from '@/components/Sidebar';

type CateringStrategy = 'dropoff' | 'grazing' | 'fullservice';

export default function CateringStudio() {
  const [weddingDetails] = useState({
    coupleName: "Mikylla & Partner",
    cateringBudgetCeiling: 4000,
    guestCount: 100 // Extracted from guest manager state
  });

  // Strategy profile definitions
  const [activeStrategy, setActiveStrategy] = useState<CateringStrategy>('dropoff');

  // Hardcoded parsed summary data simulating real-time returns from your public guest poll link
  const [dietaryMetrics] = useState({
    glutenFree: 4,
    vegan: 2,
    nutAllergies: 1
  });

  // Math variables per catering strategy archetype
  const financialMatrix = {
    dropoff: {
      label: "Food Truck / Restaurant Drop-Off",
      costPerHead: 18,
      hardwareBuffer: 300, // Chafing fuel, eco-plates, serving utensils
      description: "Local BBQ, tacos, or Italian drop-off pans. High volume, incredibly affordable, but requires setting up a self-serve station."
    },
    grazing: {
      label: "Bulk Grocery Grazing & Charcuterie",
      costPerHead: 12,
      hardwareBuffer: 150, // Wooden boards, tier stands, cocktail napkins
      description: "A gorgeous, self-curated spread sourced directly from wholesale clubs. Excellent for cocktail-style receptions."
    },
    fullservice: {
      label: "Traditional Full-Service Caterer",
      costPerHead: 65,
      hardwareBuffer: 1200, // Mandatory service staff, linens, real chinaware rentals
      description: "A traditional hired culinary team providing plated services or staffed buffets. Includes clean-up but carries steep operational overhead."
    }
  };

  // Live total ledger cost compute loops
  const currentStrategyData = financialMatrix[activeStrategy];
  const calculatedFoodCost = currentStrategyData.costPerHead * weddingDetails.guestCount;
  const grandTotalCateringCost = calculatedFoodCost + currentStrategyData.hardwareBuffer;

  return (
    <div className="flex bg-[#FDFBF7] font-serif antialiased text-stone-800 min-h-screen">
      <Sidebar currentCouple={weddingDetails.coupleName} activeTab="budget" />

      <main className="flex-1 p-12">
        {/* HEADER */}
        <header className="flex justify-between items-baseline mb-10 border-b border-stone-200/40 pb-6">
          <div>
            <h2 className="text-4xl font-light text-stone-900 tracking-wide">The Culinary Atelier</h2>
            <p className="text-stone-400 text-xs tracking-wider uppercase font-sans mt-2">
              Toggle raw sourcing models against guest counts to reveal hidden staff and hardware overhead parameters.
            </p>
          </div>
        </header>

        {/* FINANCIAL HEALTH OVERVIEW */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-[#FAF7F2] border border-stone-200/60 rounded p-6 mb-10">
          <div>
            <span className="font-sans text-[10px] text-stone-400 uppercase tracking-widest block mb-1">Target Allocation Cap</span>
            <span className="text-xl font-light text-stone-900 font-sans">${weddingDetails.cateringBudgetCeiling.toLocaleString()}</span>
          </div>
          <div>
            <span className="font-sans text-[10px] text-stone-400 uppercase tracking-widest block mb-1">Active Configuration Total</span>
            <span className={`text-2xl font-light font-sans ${grandTotalCateringCost > weddingDetails.cateringBudgetCeiling ? 'text-rose-700 font-medium' : 'text-stone-900'}`}>
              ${grandTotalCateringCost.toLocaleString()}
            </span>
          </div>
          <div className="flex items-center text-xs text-stone-500 italic md:justify-end">
            {grandTotalCateringCost <= weddingDetails.cateringBudgetCeiling 
              ? "✓ Strategy is securely within financial targets."
              : "⚠️ Current structural choices break your safety ceiling."}
          </div>
        </section>

        {/* MAIN STUDIO WORKSPACE */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* LEFT INTERACTIVE COLUMN: STRATEGY CHOICE BOXES */}
          <div className="lg:col-span-2 space-y-6">
            <h3 className="font-sans text-[11px] uppercase tracking-widest text-stone-400 font-semibold">Sourcing Strategy Profiles</h3>
            
            <div className="space-y-4">
              {(Object.keys(financialMatrix) as CateringStrategy[]).map((strategyKey) => {
                const item = financialMatrix[strategyKey];
                const isSelected = activeStrategy === strategyKey;
                const itemTotal = (item.costPerHead * weddingDetails.guestCount) + item.hardwareBuffer;

                return (
                  <div 
                    key={strategyKey}
                    onClick={() => setActiveStrategy(strategyKey)}
                    className={`bg-white border rounded p-6 cursor-pointer transition duration-200 flex justify-between items-start gap-4 ${
                      isSelected ? 'border-stone-900 ring-1 ring-stone-900/40' : 'border-stone-200/60 hover:border-stone-400'
                    }`}
                  >
                    <div className="space-y-1.5 max-w-xl">
                      <div className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded-full border flex items-center justify-center ${isSelected ? 'border-stone-900 bg-stone-900' : 'border-stone-300'}`}>
                          {isSelected && <div className="w-1 h-1 bg-white rounded-full" />}
                        </div>
                        <h4 className="font-serif text-lg font-medium text-stone-900">{item.label}</h4>
                      </div>
                      <p className="text-stone-500 font-sans text-xs leading-relaxed">{item.description}</p>
                      
                      <div className="flex gap-4 pt-1 font-sans text-[10px] uppercase tracking-wider text-stone-400">
                        <span>Base Food: ${item.costPerHead}/head</span>
                        <span>Logistics Cushion: ${item.hardwareBuffer}</span>
                      </div>
                    </div>

                    <div className="text-right font-sans">
                      <span className="text-stone-400 text-[10px] uppercase tracking-widest block">Est. Cost</span>
                      <span className="text-lg font-medium text-stone-800">${itemTotal.toLocaleString()}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT FIXED COLUMN: THE LIVE MANIFEST & REVENUE REQUIREMENTS */}
          <div className="space-y-6">
            
            {/* GUEST INTEGRATION METRICS PORTLET */}
            <div className="bg-white p-6 rounded border border-stone-200/60 shadow-xs">
              <h3 className="text-sm font-sans font-semibold uppercase tracking-widest text-stone-900 border-b border-stone-100 pb-2 mb-3">
                🔗 Guest Poll Ingestions
              </h3>
              <p className="text-[11px] text-stone-400 font-sans italic leading-relaxed mb-4">
                These dietary metrics are being automatically aggregated in real-time from your public-facing guest RSVP link:
              </p>
              <div className="space-y-2 font-sans text-xs">
                <div className="flex justify-between border-b border-stone-100/60 pb-1 text-stone-700">
                  <span>🌾 Gluten-Free Restrictions</span>
                  <span className="font-semibold text-stone-900">{dietaryMetrics.glutenFree} Guests</span>
                </div>
                <div className="flex justify-between border-b border-stone-100/60 pb-1 text-stone-700">
                  <span>🌱 Strict Vegan Requirements</span>
                  <span className="font-semibold text-stone-900">{dietaryMetrics.vegan} Guests</span>
                </div>
                <div className="flex justify-between text-stone-700">
                  <span>🥜 Severe Nut Allergies</span>
                  <span className="font-semibold text-rose-700">{dietaryMetrics.nutAllergies} Flagged</span>
                </div>
              </div>
            </div>

            {/* AUTOMATED HARDWARE MANIFEST */}
            <div className="bg-white p-6 rounded border border-stone-200/60 shadow-xs">
              <h3 className="text-sm font-sans font-semibold uppercase tracking-widest text-stone-900 border-b border-stone-100 pb-2 mb-3">
                📦 Logistic Supply Manifest
              </h3>
              <p className="text-[11px] text-stone-400 font-sans italic leading-relaxed mb-4">
                Because you chose a **{currentStrategyData.label}** blueprint, your operational equipment setup list requires:
              </p>

              <ul className="space-y-2 font-sans text-xs text-stone-700 list-disc list-inside">
                {activeStrategy === 'dropoff' && (
                  <>
                    <li>{Math.ceil(weddingDetails.guestCount / 15)} Wire Chafing Stands & Water Pans</li>
                    <li>{Math.ceil(weddingDetails.guestCount / 15) * 2} 2-Hour Sterno Fuel Cans</li>
                    <li>{weddingDetails.guestCount + 25} Heavy-Duty Compostable Plates & Fork Sets</li>
                  </>
                )}
                {activeStrategy === 'grazing' && (
                  <>
                    <li>3x Extra Large Bamboo Display Platters</li>
                    <li>{weddingDetails.guestCount * 2} Miniature Appetizer Tongs & Picks</li>
                    <li>{weddingDetails.guestCount + 50} Premium Linen Cocktail Napkins</li>
                  </>
                )}
                {activeStrategy === 'fullservice' && (
                  <>
                    <li>0x Equipment Needed (Supplied directly by catering merchant contract)</li>
                    <li>Verify setup table layout coordinates with venue staff</li>
                  </>
                )}
              </ul>
            </div>

          </div>

        </section>
      </main>
    </div>
  );
}