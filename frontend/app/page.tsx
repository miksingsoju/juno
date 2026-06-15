"use client";

import React from 'react';
import { 
  Wallet, 
  MapPin, 
  Sparkles, 
  Check, 
  X, 
  ArrowRight, 
  Users, 
  UtensilsCrossed 
} from 'lucide-react';

export default function JunoLandingPage() {
  return (
    <div className="bg-[#FDFBF7] font-serif antialiased text-stone-800 min-h-screen selection:bg-stone-200">
      
      {/* GLOBAL NAVIGATION HEADER */}
      <header className="border-b border-stone-200/40 bg-[#FDFBF7]/80 backdrop-blur-md sticky top-0 z-50 px-8 py-5 flex justify-between items-center">
        <div className="flex flex-col">
          <span className="text-2xl font-light tracking-widest text-stone-900">JUNO</span>
          <span className="text-[9px] tracking-widest uppercase text-stone-400 font-sans -mt-0.5">DIY Wedding Atelier</span>
        </div>
        <nav className="hidden md:flex gap-8 font-sans text-xs uppercase tracking-widest text-stone-600">
          <a href="#philosophy" className="hover:text-stone-900 transition">Philosophy</a>
          <a href="#features" className="hover:text-stone-900 transition">The Atelier Modules</a>
          <a href="#comparison" className="hover:text-stone-900 transition">The Gap</a>
          <a href="#pricing" className="hover:text-stone-900 transition">Investment</a>
        </nav>
        <div>
          <a 
            href="/dashboard" 
            className="font-sans text-xs uppercase tracking-widest bg-stone-900 text-[#FDFBF7] px-5 py-2.5 rounded hover:bg-stone-800 transition shadow-xs"
          >
            Enter Studio
          </a>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="max-w-6xl mx-auto px-8 pt-20 pb-24 text-center md:pt-28 md:pb-36 flex flex-col items-center">
        <span className="font-sans text-[11px] uppercase tracking-widest text-stone-400 font-medium bg-stone-100 px-3 py-1 rounded border border-stone-200/60 mb-6">
          ✨ Rebuilding the Wedding Planner Architecture
        </span>
        <h1 className="text-5xl md:text-7xl font-light text-stone-900 tracking-tight leading-tight max-w-4xl">
          Design your wedding without the vendor tax.
        </h1>
        <p className="text-stone-500 text-base md:text-xl font-sans max-w-2xl mt-8 leading-relaxed font-light">
          Traditional registries hide policies to protect vendor commissions. Juno gives hands-on couples the calculation engines, cargo manifests, and blueprints to self-curate with confidence.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <a 
            href="/dashboard" 
            className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-widest bg-stone-900 text-[#FDFBF7] px-8 py-4 rounded hover:bg-stone-800 transition shadow-md group"
          >
            Begin Free Curation
            <ArrowRight className="w-3.5 h-3.5 transition group-hover:translate-x-1" />
          </a>
          <a 
            href="#features" 
            className="font-sans text-xs uppercase tracking-widest border border-stone-300 px-8 py-4 rounded hover:bg-stone-100/50 hover:border-stone-400 transition text-stone-700"
          >
            Explore Blueprint Tools
          </a>
        </div>
      </section>

      {/* CORE PHILOSOPHY / PROBLEM STRIP */}
      <section id="philosophy" className="bg-[#FAF7F2] border-y border-stone-200/60 py-16 px-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left">
          <div className="space-y-2">
            <h3 className="font-serif text-xl text-stone-900 font-medium">True Cost Discovery</h3>
            <p className="font-sans text-xs text-stone-500 leading-relaxed">
              Our venue algorithm calculates mandatory catering and bar bundles automatically. No surprise invoices, ever.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="font-serif text-xl text-stone-900 font-medium">Bulk Cargo Calculators</h3>
            <p className="font-sans text-xs text-stone-500 leading-relaxed">
              Convert styling lookup pegs instantly into wholesale grocery and floral stem shopping manifests down to the branch.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="font-serif text-xl text-stone-900 font-medium">Operational Workforce</h3>
            <p className="font-sans text-xs text-stone-500 leading-relaxed">
              Map and delegate setup shifts directly to your core entourage crew with custom, responsive timeline tracking links.
            </p>
          </div>
        </div>
      </section>

      {/* PRODUCT FEATURES GRID */}
      <section id="features" className="max-w-6xl mx-auto px-8 py-24 md:py-32">
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <h2 className="text-3xl md:text-4xl font-light text-stone-900 tracking-wide">The Hands-On Toolkit</h2>
          <p className="text-stone-400 font-sans text-xs tracking-wider uppercase mt-3">
            Every layer designed to fight luxury price inflation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* VENUE CALC CARD */}
          <div className="bg-white border border-stone-200/60 p-6 rounded shadow-xs flex flex-col justify-between h-64 hover:border-stone-400 transition">
            <div className="space-y-3">
              <MapPin className="w-5 h-5 text-stone-700 stroke-[1.5]" />
              <h4 className="font-serif text-lg text-stone-900 font-medium">Venue Curation</h4>
              <p className="font-sans text-xs text-stone-500 leading-relaxed">
                Filter properties by BYOB permissions and outside catering allowances rather than surface-level rent parameters.
              </p>
            </div>
            <a href="/dashboard/venue" className="font-sans text-[10px] uppercase tracking-wider text-stone-400 font-medium hover:text-stone-900 flex items-center gap-1 transition">
              Launch Engine →
            </a>
          </div>

          {/* FLORAL CALCULATOR */}
          <div className="bg-white border border-stone-200/60 p-6 rounded shadow-xs flex flex-col justify-between h-64 hover:border-stone-400 transition">
            <div className="space-y-3">
              <Sparkles className="w-5 h-5 text-stone-700 stroke-[1.5]" />
              <h4 className="font-serif text-lg text-stone-900 font-medium">Floral Recipes</h4>
              <p className="font-sans text-xs text-stone-500 leading-relaxed">
                Input your guest table array count and output an automated raw wholesale stem inventory list instantly.
              </p>
            </div>
            <a href="/dashboard/floral" className="font-sans text-[10px] uppercase tracking-wider text-stone-400 font-medium hover:text-stone-900 flex items-center gap-1 transition">
              Open Studio →
            </a>
          </div>

          {/* CATERING ENGINE */}
          <div className="bg-white border border-stone-200/60 p-6 rounded shadow-xs flex flex-col justify-between h-64 hover:border-stone-400 transition">
            <div className="space-y-3">
              <UtensilsCrossed className="w-5 h-5 text-stone-700 stroke-[1.5]" />
              <h4 className="font-serif text-lg text-stone-900 font-medium">Culinary Atelier</h4>
              <p className="font-sans text-xs text-stone-500 leading-relaxed">
                Toggle seamlessly between food trucks, restaurant drop-off pans, or grazing grids to minimize staffing fees.
              </p>
            </div>
            <a href="/dashboard/catering" className="font-sans text-[10px] uppercase tracking-wider text-stone-400 font-medium hover:text-stone-900 flex items-center gap-1 transition">
              Balance Strategy →
            </a>
          </div>

          {/* MASTER BUDGET */}
          <div className="bg-white border border-stone-200/60 p-6 rounded shadow-xs flex flex-col justify-between h-64 hover:border-stone-400 transition">
            <div className="space-y-3">
              <Wallet className="w-5 h-5 text-stone-700 stroke-[1.5]" />
              <h4 className="font-serif text-lg text-stone-900 font-medium">Budget Atelier</h4>
              <p className="font-sans text-xs text-stone-500 leading-relaxed">
                A mathematical model connected directly to attire choice lookbooks and dynamic services timeline vectors.
              </p>
            </div>
            <a href="/dashboard" className="font-sans text-[10px] uppercase tracking-wider text-stone-400 font-medium hover:text-stone-900 flex items-center gap-1 transition">
              Verify Thresholds →
            </a>
          </div>
        </div>
      </section>

      {/* MATRIX GAP COMPARISON */}
      <section id="comparison" className="bg-[#FAF7F2] border-y border-stone-200/60 py-24 px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-light text-stone-900 tracking-wide">The Juno Shift</h2>
            <p className="text-stone-400 font-sans text-xs tracking-wider uppercase mt-2">
              Why traditional platforms don't want you to DIY.
            </p>
          </div>

          <div className="border border-stone-200/80 bg-white rounded overflow-hidden shadow-xs">
            <table className="w-full font-sans text-xs text-left border-collapse">
              <thead>
                <tr className="bg-stone-50 border-b border-stone-200 text-stone-400 uppercase tracking-wider font-medium text-[10px]">
                  <th className="p-5">Capability Model</th>
                  <th className="p-5 border-x border-stone-200">The Commission Competitors</th>
                  <th className="p-5 text-stone-900 bg-[#FAF7F2]/50 font-semibold">Juno Architecture</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 text-stone-700">
                <tr>
                  <td className="p-5 font-medium text-stone-900">Revenue Sourcing</td>
                  <td className="p-5 border-x border-stone-200 flex items-center gap-2 text-rose-700">
                    <X className="w-3.5 h-3.5 text-rose-400 shrink-0" /> Hidden Vendor Commissions
                  </td>
                  <td className="p-5 bg-[#FAF7F2]/20 text-emerald-800 font-medium">
                    <Check className="w-3.5 h-3.5 text-emerald-600 inline mr-2 shrink-0" /> 100% Transparent Toolkit
                  </td>
                </tr>
                <tr>
                  <td className="p-5 font-medium text-stone-900">Venue Cost Accuracy</td>
                  <td className="p-5 border-x border-stone-200 text-stone-500">
                    Shows door base-rent only
                  </td>
                  <td className="p-5 bg-[#FAF7F2]/20 font-medium text-stone-800">
                    Flags inclusive service tie-ins
                  </td>
                </tr>
                <tr>
                  <td className="p-5 font-medium text-stone-900">Logistical Blueprints</td>
                  <td className="p-5 border-x border-stone-200 flex items-center gap-2 text-stone-500">
                    <X className="w-3.5 h-3.5 text-stone-300 shrink-0" /> "Hire a florist" buttons
                  </td>
                  <td className="p-5 bg-[#FAF7F2]/20 text-emerald-800 font-medium">
                    <Check className="w-3.5 h-3.5 text-emerald-600 inline mr-2 shrink-0" /> Precise bulk material lists
                  </td>
                </tr>
                <tr>
                  <td className="p-5 font-medium text-stone-900">Entourage Integration</td>
                  <td className="p-5 border-x border-stone-200 text-stone-500">
                    Simple aesthetic list names
                  </td>
                  <td className="p-5 bg-[#FAF7F2]/20 font-medium text-stone-800">
                    Assigns setup shift cards via SMS
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* INVESTMENT PRICING TIER */}
      <section id="pricing" className="max-w-4xl mx-auto px-8 py-24 md:py-32 text-center">
        <div className="max-w-xl mx-auto mb-16">
          <h2 className="text-3xl font-light text-stone-900 tracking-wide">Clean Pricing. No Kickbacks.</h2>
          <p className="text-stone-500 font-sans text-xs leading-relaxed mt-3">
            Because we don't take money from expensive vendor listings, we offer an open, honest framework.
          </p>
        </div>

        <div className="max-w-md mx-auto bg-white border border-stone-900 rounded p-10 shadow-lg text-left flex flex-col justify-between space-y-8 relative">
          <span className="absolute -top-3 left-1/3 bg-stone-900 text-[#FDFBF7] font-sans text-[9px] uppercase tracking-widest px-3 py-1 rounded">
            The Digital Workspace
          </span>
          <div className="space-y-2">
            <h4 className="font-serif text-2xl text-stone-900 font-medium">The Studio Pass</h4>
            <p className="text-stone-400 font-sans text-xs">Full system architecture access for a single wedding initialization.</p>
            <div className="pt-4 flex items-baseline gap-1 font-sans">
              <span className="text-5xl font-light text-stone-900">$49</span>
              <span className="text-xs text-stone-400 uppercase tracking-wider">/ Lifetime Access</span>
            </div>
          </div>

          <ul className="space-y-3 font-sans text-xs text-stone-600 border-t border-stone-100 pt-6">
            <li className="flex items-center gap-2">
              <Check className="w-4 h-4 text-stone-900 shrink-0" /> Unlimited lookbook pegs and budget sync logs
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-4 h-4 text-stone-900 shrink-0" /> Venue formula dynamic pricing matrix filters
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-4 h-4 text-stone-900 shrink-0" /> Automated floral grocery stem tally generation
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-4 h-4 text-stone-900 shrink-0" /> Public guest polling RSVP integration pipeline
            </li>
          </ul>

          <a 
            href="/dashboard" 
            className="w-full text-center py-3.5 font-sans text-xs uppercase tracking-widest bg-stone-900 text-[#FDFBF7] rounded hover:bg-stone-800 transition shadow-sm font-medium"
          >
            Access the Atelier
          </a>
        </div>
      </section>

      {/* STRUCTURAL LANDING FOOTER */}
      <footer className="border-t border-stone-200/60 bg-[#FAF7F2] py-12 px-8 text-center font-sans text-[10px] uppercase tracking-widest text-stone-400">
        <div>© 2026 JUNO PLATFORMS LLC. ALL RIGHTS RESERVED.</div>
        <div className="mt-2 text-stone-400/60 italic font-serif text-xs normal-case">Engineered strictly for the bold, self-guided couple.</div>
      </footer>

    </div>
  );
}