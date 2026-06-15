"use client";

import React, { useState } from 'react';
import { 
  Calendar, 
  MapPin, 
  Clock, 
  Gift, 
  Shirt, 
  Sparkles, 
  Heart 
} from 'lucide-react';

export default function PublicGuestPortal() {
  const [weddingDetails] = useState({
    couple: "Mikylla & Partner",
    date: "Saturday, October 17, 2026",
    time: "3:30 PM Reception Ingress",
    venueName: "The Glass Greenhouse Pavilion",
    venueAddress: "1482 Willow Creek Road, Austin, TX",
    dressCodeTitle: "Warm Earthy Minimalist",
    dressCodeNotes: "We kindly request our loved ones dress in warm neutrals, terracottas, sands, or muted sage. Formal attire requested.",
    registryLink: "https://www.target.com", // Simulated bulk cash/registry fund route
    program: [
      { time: "3:30 PM", title: "Arrival & Pre-Ceremony Ambient Music" },
      { time: "4:00 PM", title: "The Processional & Vows Exchange" },
      { time: "4:30 PM", title: "Al Fresco Cocktail & Grazing Hour" },
      { time: "5:30 PM", title: "Grand Entrance & Shared Dinner Buffet" },
      { time: "9:30 PM", title: "Sparkler Exit & Farewell Sendoff" }
    ]
  });

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-stone-800 antialiased font-serif py-16 px-4 flex flex-col items-center justify-center selection:bg-stone-200">
      
      {/* OUTER STATIONERY CONTAINER BOX */}
      <div className="max-w-2xl w-full bg-[#FCFAF5] border border-stone-200 p-8 sm:p-16 rounded-xs shadow-[0_8px_30px_rgb(0,0,0,0.02)] relative overflow-hidden text-center space-y-12">
        
        {/* Subtle Ornamental Header Line */}
        <div className="flex items-center justify-center gap-3">
          <div className="w-12 h-[1px] bg-stone-200" />
          <Heart className="w-3 h-3 text-stone-400 stroke-[1.2]" />
          <div className="w-12 h-[1px] bg-stone-200" />
        </div>

        {/* HERO NAMES */}
        <div className="space-y-4">
          <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-stone-400 block font-medium">
            Together With Their Families
          </span>
          <h1 className="text-4xl sm:text-5xl font-light text-stone-900 tracking-wide lowercase">
            {weddingDetails.couple}
          </h1>
          <p className="font-sans text-xs italic text-stone-500 tracking-wide pt-2 max-w-sm mx-auto">
            Invite you to share in a celebration of design, community, and commitment.
          </p>
        </div>

        {/* TIME & DATE FRAME */}
        <div className="border-y border-stone-200/60 py-6 my-8 grid grid-cols-1 sm:grid-cols-2 gap-4 divide-y sm:divide-y-0 sm:divide-x divide-stone-200/60 font-sans text-xs tracking-wider uppercase text-stone-700">
          <div className="flex flex-col items-center justify-center p-2 gap-1.5">
            <Calendar className="w-4 h-4 text-stone-400 stroke-[1.5]" />
            <span>{weddingDetails.date}</span>
          </div>
          <div className="flex flex-col items-center justify-center p-2 gap-1.5 pt-4 sm:pt-2">
            <Clock className="w-4 h-4 text-stone-400 stroke-[1.5]" />
            <span>{weddingDetails.time}</span>
          </div>
        </div>

        {/* THE LOCATION DETAIL BLOCK */}
        <div className="space-y-2">
          <span className="font-sans text-[10px] uppercase tracking-widest text-stone-400 block font-semibold">
            The Location
          </span>
          <div className="inline-flex items-center gap-1.5 text-stone-900 text-lg font-medium tracking-wide">
            <MapPin className="w-4 h-4 text-stone-500 stroke-[1.5]" />
            <h4>{weddingDetails.venueName}</h4>
          </div>
          <p className="font-sans text-xs text-stone-500 tracking-wide">
            {weddingDetails.venueAddress}
          </p>
        </div>

        {/* DRESS CODE MATRICES */}
        <div className="bg-stone-50 border border-stone-200/60 p-6 rounded-xs max-w-md mx-auto space-y-2.5">
          <div className="flex items-center justify-center gap-1.5 font-sans text-[10px] uppercase tracking-widest text-stone-900 font-semibold">
            <Shirt className="w-3.5 h-3.5 text-stone-600" />
            <span>Dress Code: {weddingDetails.dressCodeTitle}</span>
          </div>
          <p className="text-xs text-stone-600 leading-relaxed italic px-2">
            "{weddingDetails.dressCodeNotes}"
          </p>
        </div>

        {/* THE CEREMONY PROGRAM / ORDER OF EVENTS */}
        <div className="space-y-6 pt-4 max-w-md mx-auto">
          <div className="text-center">
            <span className="font-sans text-[10px] uppercase tracking-widest text-stone-400 block font-semibold mb-1">
              The Order of Events
            </span>
            <div className="w-6 h-[1px] bg-stone-300 mx-auto" />
          </div>

          <div className="space-y-4 text-left">
            {weddingDetails.program.map((item, index) => (
              <div key={index} className="flex gap-4 font-sans text-xs border-b border-stone-100 pb-2.5 last:border-0">
                <span className="font-medium text-stone-900 min-w-[5.5rem] tracking-wider text-right">{item.time}</span>
                <span className="text-stone-600 tracking-wide flex-1">{item.title}</span>
              </div>
            ))}
          </div>
        </div>

        {/* REGISTRY INCENTIVE TIER */}
        <div className="pt-6 space-y-3 border-t border-stone-200/60">
          <span className="font-sans text-[10px] uppercase tracking-widest text-stone-400 block font-semibold">
            Gift Registry
          </span>
          <p className="font-sans text-xs text-stone-500 max-w-sm mx-auto leading-relaxed">
            Your presence is our primary asset. However, if you wish to contribute to our curated house foundation fund:
          </p>
          <a 
            href={weddingDetails.registryLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-sans text-xs uppercase tracking-widest bg-stone-900 text-[#FDFBF7] px-6 py-3 rounded-xs hover:bg-stone-800 transition shadow-2xs mt-1"
          >
            <Gift className="w-3.5 h-3.5" /> Access Contribution Fund
          </a>
        </div>

      </div>

      {/* FOOTER SUBTEXT */}
      <footer className="mt-8 font-sans text-[9px] uppercase tracking-[0.3em] text-stone-400">
        Powered beautifully by Juno Atelier
      </footer>

    </div>
  );
}