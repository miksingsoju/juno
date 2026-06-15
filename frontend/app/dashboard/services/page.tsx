"use client";

import React, { useState } from 'react';
import Sidebar from '@/components/Sidebar';

export default function ServicesStudio() {
  const [weddingDetails] = useState({
    coupleName: "Mikylla & Partner",
    servicesBudgetCeiling: 3500,
  });

  // PHOTOGRAPHY STATE: Track how many hours the bride actually needs
  const [photoHours, setPhotoHours] = useState(6);
  const [includeFirstLook, setIncludeFirstLook] = useState(false);
  const hourlyPhotoRate = 350; // Premium hourly independent shooter rate

  // BEAUTY STATE: Track how many people need professional makeup/hair
  const [beautyAttendants, setBeautyAttendants] = useState(4);
  const costPerAttendant = 150; // Standard independent artist rate per face/hair
  const bridePremiumRate = 300; // Standard elevated rate for the bride's detailed package

  // LIVE CALCULATIONS
  const totalPhotoCost = photoHours * hourlyPhotoRate;
  const totalBeautyCost = bridePremiumRate + (beautyAttendants * costPerAttendant);
  const combinedServicesCost = totalPhotoCost + totalBeautyCost;

  // Dynamic Timeline Optimizer Hint logic
  const getPhotoRecommendation = () => {
    if (includeFirstLook && photoHours > 6) {
      return "💡 Juno Optimization Tip: Since you are doing a 'First Look', all formal bridal party portraits can happen *before* the ceremony. You can safely drop your coverage package down to 6 hours and save on dinner-hour idle time.";
    }
    if (!includeFirstLook && photoHours < 8) {
      return "⚠️ Logistical Risk: Skipping a 'First Look' means all family and couple portraits must happen during cocktail hour. 6 hours might squeeze your schedule too tightly between ceremony exit and reception entrance.";
    }
    return "✨ Your photography timeline looks perfectly balanced for smooth day-of logistics.";
  };

  return (
    <div className="flex bg-[#FDFBF7] font-serif antialiased text-stone-800 min-h-screen">
      <Sidebar currentCouple={weddingDetails.coupleName} activeTab="budget" />

      <main className="flex-1 p-12">
        {/* HEADER */}
        <header className="flex justify-between items-baseline mb-10 border-b border-stone-200/40 pb-6">
          <div>
            <h2 className="text-4xl font-light text-stone-900 tracking-wide">Talent & Services Atelier</h2>
            <p className="text-stone-400 text-xs tracking-wider uppercase font-sans mt-2">
              Optimize photography coverage matrices and backward-mapped beauty time slots to protect your cash reserves.
            </p>
          </div>
        </header>

        {/* FINANCIAL SUMMARY STRIP */}
        <section className="bg-[#FAF7F2] border border-stone-200/60 rounded p-6 mb-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="font-sans text-xs uppercase tracking-widest text-stone-500">
            Combined Talent Budget Ceiling: <strong className="text-stone-900">${weddingDetails.servicesBudgetCeiling.toLocaleString()}</strong>
          </div>
          
          <div className="text-center md:text-right">
            <span className="font-sans text-[10px] text-stone-400 uppercase tracking-widest block">Committed Service Total</span>
            <span className={`text-2xl font-light font-sans ${combinedServicesCost > weddingDetails.servicesBudgetCeiling ? 'text-rose-700 font-medium' : 'text-stone-900'}`}>
              ${combinedServicesCost.toLocaleString()}
            </span>
          </div>

          <div className="text-xs italic text-stone-500">
            {combinedServicesCost <= weddingDetails.servicesBudgetCeiling 
              ? "✓ Active talent allocations match structural targets."
              : "⚠️ Combined packages currently breach the target safety cap."}
          </div>
        </section>

        {/* WORKSPACE DIVIDER GRID */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          
          {/* LEFT CONTAINER: PHOTOGRAPHY COVERAGE MATRIX */}
          <div className="bg-white border border-stone-200/60 rounded p-8 shadow-xs flex flex-col justify-between space-y-6">
            <div>
              <div className="flex justify-between items-start border-b border-stone-100 pb-3 mb-4">
                <h3 className="text-xl font-light text-stone-900 tracking-wide">1. Photography Footprint</h3>
                <span className="text-sm font-sans font-medium text-stone-600">${totalPhotoCost.toLocaleString()}</span>
              </div>

              <div className="space-y-6 font-sans">
                {/* FIRST LOOK TOGGLE */}
                <div className="flex items-center justify-between bg-[#FAF7F2]/60 p-3 rounded border border-stone-200/40">
                  <div>
                    <label className="text-xs uppercase tracking-wider text-stone-700 block font-medium">Incorporate 'First Look' Portraiture</label>
                    <span className="text-[10px] text-stone-400 block mt-0.5">Seeing each other before the ceremony to clear the photo checklist early.</span>
                  </div>
                  <input 
                    type="checkbox" className="w-4 h-4 accent-stone-900 cursor-pointer"
                    checked={includeFirstLook} onChange={(e) => setIncludeFirstLook(e.target.checked)}
                  />
                </div>

                {/* HOURS SLIDER */}
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] uppercase tracking-widest text-stone-500">
                    <span>Hourly Coverage Window</span>
                    <span className="font-semibold text-stone-900">{photoHours} Hours</span>
                  </div>
                  <input 
                    type="range" min="4" max="12" step="1"
                    className="w-full accent-stone-900 cursor-pointer"
                    value={photoHours} onChange={(e) => setPhotoHours(Number(e.target.value))}
                  />
                  <div className="flex justify-between text-[9px] text-stone-400 italic">
                    <span>4 Hours (Ceremony + Portraits Only)</span>
                    <span>12 Hours (Full Day Documentation)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* LIVE OPTIMIZATION INSTRUCTION ALERT BLOCK */}
            <div className="bg-stone-50 border border-stone-200 p-4 rounded text-[11px] text-stone-600 font-sans leading-relaxed italic">
              {getPhotoRecommendation()}
            </div>
          </div>

          {/* RIGHT CONTAINER: MAKEUP & HAIR REGISTRY */}
          <div className="bg-white border border-stone-200/60 rounded p-8 shadow-xs flex flex-col justify-between space-y-6">
            <div>
              <div className="flex justify-between items-start border-b border-stone-100 pb-3 mb-4">
                <h3 className="text-xl font-light text-stone-900 tracking-wide">2. Beauty Party Allocation</h3>
                <span className="text-sm font-sans font-medium text-stone-600">${totalBeautyCost.toLocaleString()}</span>
              </div>

              <div className="space-y-6 font-sans">
                {/* ATTENDANT NUMBER COUNTER */}
                <div className="flex flex-col">
                  <label className="text-[10px] uppercase tracking-widest text-stone-500 mb-2">Attendants Requiring Services (Moms / Bridesmaids)</label>
                  <div className="flex gap-3 items-center">
                    <input 
                      type="number" min="0" max="20"
                      className="bg-white border border-stone-200 p-2.5 rounded text-sm focus:outline-none focus:border-stone-400 w-24 text-center font-medium"
                      value={beautyAttendants}
                      onChange={(e) => setBeautyAttendants(Math.max(0, parseInt(e.target.value) || 0))}
                    />
                    <span className="text-xs text-stone-400 italic">x ${costPerAttendant} base rate per person + $300 Bridal Master Profile</span>
                  </div>
                </div>

                {/* TIMELINE COMPUTE LAYER */}
                <div className="border-t border-stone-100 pt-4">
                  <label className="text-[10px] uppercase tracking-widest text-stone-500 block mb-2">Calculated Morning Prep Window</label>
                  <div className="space-y-2 font-sans text-xs text-stone-700">
                    <div className="flex justify-between border-b border-stone-100/60 pb-1">
                      <span>Total Service Chairs Needed (Assuming 1 Artist)</span>
                      <span className="font-semibold text-stone-900">{beautyAttendants + 1} Services</span>
                    </div>
                    <div className="flex justify-between border-b border-stone-100/60 pb-1">
                      <span>Estimated Duration Required</span>
                      <span className="font-semibold text-stone-900">{(beautyAttendants + 1) * 45} Minutes Total</span>
                    </div>
                    <div className="flex justify-between bg-stone-50 p-2 rounded text-stone-600 italic text-[11px]">
                      <span>⏰ Morning Call Time Blueprint:</span>
                      <span className="font-semibold text-stone-900 font-sans">
                        {Math.ceil(((beautyAttendants + 1) * 45) / 60)} Hours Backwards from Photos
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* CONCIERGE BEAUTY PROTOCOL WARNING */}
            <div className="bg-[#FAF7F2] p-4 border border-stone-200/40 rounded text-[11px] text-stone-600 font-sans leading-relaxed">
              <strong className="text-stone-900 block uppercase tracking-widest text-[9px] mb-1">🕊️ Beauty Execution Warning:</strong>
              If morning prep time exceeds 5 hours, you will need to pay a second artist setup fee or require your party to arrive with base hair pre-curated to prevent timeline bleed.
            </div>
          </div>

        </section>
      </main>
    </div>
  );
}