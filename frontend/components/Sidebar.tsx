"use client";

import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  MapPin, 
  Shirt, 
  Flower2, 
  Camera, 
  UtensilsCrossed, 
  Wallet,
  ClipboardClock,
} from 'lucide-react';

interface SidebarProps {
  currentCouple: string;
  activeTab: 'overview' | 'poll' | 'venue' | 'budget' | 'attire' | 'floral' | 'services' | 'catering';
}

export default function Sidebar({ currentCouple, activeTab }: SidebarProps) {
  
  // A helper to style the active link vs inactive links elegantly
  const linkStyle = (tabName: string) => {
    const baseStyle = "flex items-center gap-3 px-3 py-2.5 rounded transition duration-200 font-sans text-xs uppercase tracking-widest";
    if (activeTab === tabName) {
      return `${baseStyle} border border-stone-200 bg-white text-stone-900 font-medium`;
    }
    return `${baseStyle} text-stone-600 hover:bg-stone-100/50 hover:text-stone-900`;
  };

  return (
    <aside className="w-66 bg-[#FAF7F2] border-r border-stone-200/60 p-8 flex flex-col justify-between tracking-wide h-screen sticky top-0">
      <div>
        {/* Brand Logo */}
        <div className="flex flex-col mb-10">
          <h1 className="text-3xl font-light tracking-widest text-stone-900 font-serif">JUNO</h1>
          <span className="text-xs italic text-stone-400 font-sans tracking-widest uppercase mt-1">
            DIY Wedding Atelier
          </span>
        </div>
        
        {/* Navigation Links */}
        <nav className="space-y-1.5">
          <a href="/dashboard" className={linkStyle('overview')}>
            <LayoutDashboard className="w-3.5 h-3.5 stroke-[1.5]" />
            Overview
          </a>
          
          <a href="/dashboard/guests" className={linkStyle('poll')}>
            <Users className="w-3.5 h-3.5 stroke-[1.5]" />
            Guest Manager
          </a>
          
          <a href="/dashboard/venue" className={linkStyle('venue')}>
            <MapPin className="w-3.5 h-3.5 stroke-[1.5]" />
            Venue Curation
          </a>

          <a href="/dashboard/attire" className={linkStyle('attire')}>
            <Shirt className="w-3.5 h-3.5 stroke-[1.5]" />
            Attire Studio
          </a>

          <a href="/dashboard/floral" className={linkStyle('floral')}>
            <Flower2 className="w-3.5 h-3.5 stroke-[1.5]" />
            Floral Atelier
          </a>

          <a href="/dashboard/services" className={linkStyle('services')}>
            <Camera className="w-3.5 h-3.5 stroke-[1.5]" />
            Talent & Services
          </a>

          <a href="/dashboard/catering" className={linkStyle('catering')}>
            <UtensilsCrossed className="w-3.5 h-3.5 stroke-[1.5]" />
            Culinary Atelier
          </a>

          <a href="/dashboard/budget" className={linkStyle('budget')}>
            <Wallet className="w-3.5 h-3.5 stroke-[1.5]" />
            Budget Master
          </a>

          <a href="/dashboard/program" className={linkStyle('program')}>
            <ClipboardClock className="w-3.5 h-3.5 stroke-[1.5]" />
            Program Planner
          </a>
        </nav>
      </div>
      
      {/* Footer Profile element */}
      <div className="font-sans text-[10px] tracking-widest uppercase text-stone-400 border-t border-stone-200/60 pt-4">
        Unveiling {currentCouple}
      </div>
    </aside>
  );
}