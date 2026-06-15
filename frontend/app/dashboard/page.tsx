"use client";

import React, { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { 
  Wallet, 
  Users, 
  MapPin, 
  Shirt, 
  Flower2, 
  Camera, 
  UtensilsCrossed, 
  CalendarDays,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  ExternalLink
} from 'lucide-react';

export default function JunoDashboard() {
  const [studioStates] = useState({
    coupleName: "Mikylla & Partner",
    budgetCeiling: 15000,
    
    venueCost: 3200,      
    attireCost: 1850,     
    floralCost: 840,      
    servicesCost: 3850,   
    cateringCost: 2100,   
    
    guestMetrics: {
      totalVIPs: 12,
      vipsResponded: 8,
      goldenDatesFound: 3
    },
    programMetrics: {
      totalSegments: 5,
      hasConflicts: true 
    }
  });

  const totalCalculatedSpent = 
    studioStates.venueCost + 
    studioStates.attireCost + 
    studioStates.floralCost + 
    studioStates.servicesCost + 
    studioStates.cateringCost;

  const budgetProgressPercent = Math.min((totalCalculatedSpent / studioStates.budgetCeiling) * 100, 100);
  const isOverBudget = totalCalculatedSpent > studioStates.budgetCeiling;

  return (
    <div className="flex h-screen bg-[#FDFBF7] font-serif antialiased text-stone-800">
      <Sidebar currentCouple={studioStates.coupleName} activeTab="overview" />
      
      <main className="flex-1 overflow-y-auto p-12 bg-[#FDFBF7]">
        
        {/* HEADER SECTION */}
        <header className="flex justify-between items-baseline mb-10 border-b border-stone-200/40 pb-6">
          <div>
            <h2 className="text-4xl font-light text-stone-900 tracking-wide">The Planning Suite</h2>
            <p className="text-stone-400 text-xs tracking-wider uppercase font-sans mt-2">
              A responsive command ledger aggregating your decentralized design workspaces.
            </p>
          </div>
          <a 
            href="/wedding"
            target="_blank"
            className="inline-flex items-center gap-1.5 font-sans text-xs uppercase tracking-widest bg-stone-900 text-[#FDFBF7] px-5 py-2.5 rounded hover:bg-stone-800 transition duration-300 shadow-2xs"
          >
            View Live Guest Card <ExternalLink className="w-3 h-3" />
          </a>
        </header>

        {/* TOP LEVEL AGGREGATED METRIC STRIPS */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* BUDGET SYNC CELL */}
          <div className="bg-[#FAF7F2] p-8 rounded border border-stone-200/60 flex flex-col justify-between">
            <div>
              <p className="font-sans text-[10px] uppercase tracking-widest text-stone-400 mb-2 flex items-center gap-1">
                <Wallet className="w-3 h-3 text-stone-500" /> Aggregated Live Ledger
              </p>
              <h3 className="text-3xl font-light text-stone-900 font-sans">
                ${totalCalculatedSpent.toLocaleString()} <span className="text-base text-stone-400 font-normal">of</span> ${studioStates.budgetCeiling.toLocaleString()}
              </h3>
            </div>
            <div className="mt-5">
              <div className="w-full bg-stone-200/60 h-[3px] rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-500 ${isOverBudget ? 'bg-rose-700' : 'bg-stone-800'}`} 
                  style={{ width: `${budgetProgressPercent}%` }}
                ></div>
              </div>
              <span className={`font-sans text-[10px] uppercase tracking-wider block mt-2 font-medium ${isOverBudget ? 'text-rose-700' : 'text-stone-500'}`}>
                {isOverBudget ? '⚠️ Target safety ceiling ruptured' : `${Math.round(budgetProgressPercent)}% allocated`}
              </span>
            </div>
          </div>

          {/* SQUAD / GUEST CELL */}
          <div className="bg-[#FAF7F2] p-8 rounded border border-stone-200/60 flex flex-col justify-between">
            <div>
              <p className="font-sans text-[10px] uppercase tracking-widest text-stone-400 mb-2 flex items-center gap-1">
                <Users className="w-3 h-3 text-stone-500" /> VIP Response Matrix
              </p>
              <h3 className="text-3xl font-light text-stone-900 font-sans">
                {studioStates.guestMetrics.vipsResponded} / {studioStates.guestMetrics.totalVIPs} RSVPs
              </h3>
            </div>
            <p className="font-sans text-[11px] tracking-wider text-emerald-800 bg-emerald-50 border border-emerald-100 px-2 py-1 rounded inline-block mt-4 font-medium w-fit">
              ✨ {studioStates.guestMetrics.goldenDatesFound} pristine dates match.
            </p>
          </div>

          {/* RUNTIME PROGRAM ENGINE STATUS */}
          <div className="bg-[#FAF7F2] p-8 rounded border border-stone-200/60 flex flex-col justify-between">
            <div>
              <p className="font-sans text-[10px] uppercase tracking-widest text-stone-400 mb-2 flex items-center gap-1">
                <CalendarDays className="w-3 h-3 text-stone-500" /> Operational Program
              </p>
              <h3 className="text-3xl font-light text-stone-900 font-sans">
                {studioStates.programMetrics.totalSegments} Shifts
              </h3>
            </div>
            <div className="mt-4">
              {studioStates.programMetrics.hasConflicts ? (
                <span className="inline-flex items-center gap-1 text-[11px] font-sans font-medium text-amber-800 bg-amber-50 px-2.5 py-1 rounded border border-amber-100">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-600" /> 1 Warning Active
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-[11px] font-sans font-medium text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded border border-emerald-100">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Timelines Clear
                </span>
              )}
            </div>
          </div>
        </section>

        {/* WORKSPACE SECTIONS: ACTIVE ATELIER DEPRECIATION BREAKDOWN */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* BUDGET CATEGORIES */}
          <div className="lg:col-span-2 bg-white p-8 rounded border border-stone-200/60 shadow-xs space-y-6">
            <div>
              <h4 className="text-xl font-light text-stone-900 tracking-wide">Studio Segment Cost Matrix</h4>
              <p className="text-stone-400 font-sans text-xs mt-1">Real-time breakdown parsed from individual modular workspaces.</p>
            </div>

            <div className="divide-y divide-stone-100 font-sans text-xs">
              <div className="flex justify-between items-center py-3.5 hover:bg-stone-50/40 px-2 transition">
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-stone-400" />
                  <div><span className="font-medium text-stone-900 block">Venue Selection</span></div>
                </div>
                <span className="font-semibold text-stone-800">${studioStates.venueCost.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center py-3.5 hover:bg-stone-50/40 px-2 transition">
                <div className="flex items-center gap-3">
                  <Shirt className="w-4 h-4 text-stone-400" />
                  <div><span className="font-medium text-stone-900 block">Attire Custom Lookbook</span></div>
                </div>
                <span className="font-semibold text-stone-800">${studioStates.attireCost.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center py-3.5 hover:bg-stone-50/40 px-2 transition">
                <div className="flex items-center gap-3">
                  <Flower2 className="w-4 h-4 text-stone-400" />
                  <div><span className="font-medium text-stone-900 block">Floral Wholesale Recipes</span></div>
                </div>
                <span className="font-semibold text-stone-800">${studioStates.floralCost.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center py-3.5 hover:bg-stone-50/40 px-2 transition text-rose-700 bg-rose-50/20 rounded">
                <div className="flex items-center gap-3 pl-2">
                  <Camera className="w-4 h-4 text-rose-600" />
                  <div><span className="font-medium block">Talent & Services</span></div>
                </div>
                <span className="font-bold pr-2">${studioStates.servicesCost.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center py-3.5 hover:bg-stone-50/40 px-2 transition">
                <div className="flex items-center gap-3">
                  <UtensilsCrossed className="w-4 h-4 text-stone-400" />
                  <div><span className="font-medium text-stone-900 block">Culinary Sourcing</span></div>
                </div>
                <span className="font-semibold text-stone-800">${studioStates.cateringCost.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* GEOGRAPHIC & LINK SIDEWAYS BAR */}
          <div className="space-y-6 flex flex-col justify-between">
            {/* LINK COMPONENT */}
            <div className="bg-stone-900 text-[#FDFBF7] p-6 rounded border border-stone-800 shadow-sm flex flex-col justify-between space-y-4">
              <div className="space-y-1">
                <h5 className="font-serif text-lg font-light tracking-wide">Live Invitation Card</h5>
                <p className="text-stone-400 font-sans text-xs leading-relaxed">
                  Review the exact custom portal setup that arriving guests see from their active communication feeds.
                </p>
              </div>
              <a 
                href="/wedding/mikylla-and-partner"
                target="_blank"
                className="w-full text-center py-2.5 bg-[#FDFBF7] text-stone-900 font-sans text-xs uppercase tracking-widest font-semibold rounded-xs hover:bg-stone-100 transition inline-flex items-center justify-center gap-2"
              >
                Launch Live Portal <ExternalLink className="w-3 h-3 text-stone-900" />
              </a>
            </div>

            {/* GEOGRAPHIC DUMMY PORTLET */}
            <div className="bg-white p-6 rounded border border-stone-200/60 shadow-xs flex-1 flex flex-col justify-between">
              <div className="space-y-1">
                <h4 className="text-sm font-sans font-semibold uppercase tracking-widest text-stone-900">Travel Optimization</h4>
                <p className="text-[#A19E95] font-sans text-xs leading-relaxed">Mapping coordinates to calculate optimal travel center points.</p>
              </div>
              <div className="flex flex-col items-center justify-center border border-dashed border-stone-200 rounded mt-4 bg-[#FDFBF7] p-4 text-center">
                <TrendingUp className="w-5 h-5 text-stone-300 mb-1" />
                <span className="text-stone-400 font-sans text-[10px] uppercase tracking-widest">Awaiting RSVP Climax</span>
              </div>
            </div>
          </div>

        </section>
      </main>
    </div>
  );
}