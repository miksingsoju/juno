"use client";

import React, { useState } from 'react';
// Note: If you want to use Google fonts via Tailwind, you can add them to your tailwind.config.ts. 
// For now, we will inline standard system serif fonts ("Georgia", "Playfair Display") to keep it functional instantly!

import Sidebar from '../../components/Sidebar';

export default function JunoDashboard() {
  const [weddingDetails] = useState({
    coupleName: "Mikylla & Partner",
    budgetCeiling: 15000,
    currentSpent: 4200,
    vipGuestsCount: 12,
    vipsResponded: 8,
    goldenDatesFound: 3
  });

  return (
    <div className="flex h-screen bg-[#FDFBF7] font-serif antialiased text-stone-800">
        <Sidebar currentCouple={weddingDetails.coupleName} activeTab="overview" />
      {/* MAIN PLATFORM AREA */}
      <main className="flex-1 overflow-y-auto p-12 bg-[#FDFBF7]">
        {/* Header Section */}
        <header className="flex justify-between items-baseline mb-12 border-b border-stone-200/40 pb-6">
          <div>
            <h2 className="text-4xl font-light text-stone-900 tracking-wide">The Planning Suite</h2>
            <p className="text-stone-400 text-xs tracking-wider uppercase font-sans mt-2">A data-driven canvas for the intentional bride.</p>
          </div>
          <button className="px-5 py-2.5 bg-stone-900 text-[#FDFBF7] font-sans text-xs uppercase tracking-widest rounded shadow-sm hover:bg-stone-800 transition duration-300">
            Send Invitation Link
          </button>
        </header>

        {/* ELEGANT METRICS CARDS */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Budget Registry Card */}
          <div className="bg-[#FAF7F2] p-8 rounded border border-stone-200/60 shadow-sm/50">
            <p className="font-sans text-[10px] uppercase tracking-widest text-stone-400 mb-2">The Allocation</p>
            <h3 className="text-3xl font-light text-stone-900">${weddingDetails.currentSpent} <span className="text-lg text-stone-400">of</span> ${weddingDetails.budgetCeiling}</h3>
            {/* Elegant thin progress bar */}
            <div className="w-full bg-stone-200/60 h-[3px] rounded-full mt-5 overflow-hidden">
              <div 
                className="bg-stone-800 h-full rounded-full transition-all duration-500" 
                style={{ width: `${(weddingDetails.currentSpent / weddingDetails.budgetCeiling) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Guest Matrix Card */}
          <div className="bg-[#FAF7F2] p-8 rounded border border-stone-200/60 shadow-sm/50">
            <p className="font-sans text-[10px] uppercase tracking-widest text-stone-400 mb-2">VIP Coordination</p>
            <h3 className="text-3xl font-light text-stone-900">{weddingDetails.vipsResponded} / {weddingDetails.vipGuestsCount} Inquiries</h3>
            <p className="font-sans text-[11px] tracking-wider text-stone-500 italic mt-3">
              ✨ {weddingDetails.goldenDatesFound} pristine dates match your circle.
            </p>
          </div>

          {/* Geography Calculator Card */}
          <div className="bg-[#FAF7F2] p-8 rounded border border-stone-200/60 shadow-sm/50">
            <p className="font-sans text-[10px] uppercase tracking-widest text-stone-400 mb-2">Travel Gravity</p>
            <h3 className="text-2xl font-light text-stone-400 italic">Awaiting Registry Data</h3>
            <p className="font-sans text-[11px] tracking-wider text-stone-400 mt-3">Mapping guest coordinates for optimal transit.</p>
          </div>
        </section>

        {/* WORKSPACE SECTIONS */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Venue Curator Framework */}
          <div className="bg-white p-8 rounded border border-stone-200/60 shadow-sm h-[26rem] flex flex-col justify-between">
            <div>
              <h4 className="text-xl font-light text-stone-900 tracking-wide mb-1">Curated Open Venues</h4>
              <p className="text-stone-400 font-sans text-xs tracking-wide">Filtering exclusively for blank-canvas properties allowing outside ateliers.</p>
            </div>
            <div className="flex-1 flex items-center justify-center border border-dashed border-stone-200 rounded mt-6 bg-[#FDFBF7] text-stone-400 font-sans text-xs tracking-wider uppercase">
              No venues matched yet
            </div>
          </div>

          {/* Map Framework */}
          <div className="bg-white p-8 rounded border border-stone-200/60 shadow-sm h-[26rem] flex flex-col justify-between">
            <div>
              <h4 className="text-xl font-light text-stone-900 tracking-wide mb-1">Geographic Alignment</h4>
              <p className="text-stone-400 font-sans text-xs tracking-wide">Visual alignment of guest concentrations to minimize overall carbon & travel costs.</p>
            </div>
            <div className="flex-1 flex items-center justify-center border border-dashed border-stone-200 rounded mt-6 bg-[#FDFBF7] text-stone-400 font-sans text-xs tracking-wider uppercase">
              Map Canvas Initialization Pending
            </div>
          </div>
        </section>
      </main>

    </div>
  );
}