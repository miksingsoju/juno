"use client";

import React, { useState } from 'react';
import Sidebar from '@/components/Sidebar';

interface DressPeg {
  id: number;
  designer: string;
  price: number;
  imageUrl: string;
  isChosen: boolean;
  notes: string;
}

export default function AttireStudio() {
  const [weddingDetails, setWeddingDetails] = useState({
    coupleName: "Mikylla & Partner",
    attireBudgetCeiling: 2000,
    currentSpentOnDress: 0
  });

  // Sample initial pegs to simulate the layout
  const [pegs, setPegs] = useState<DressPeg[]>([
    {
      id: 1,
      designer: "The Editorial Slip Dress (House of CB)",
      price: 850,
      imageUrl: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=600&auto=format&fit=crop",
      isChosen: false,
      notes: "Clean silk lines, minimal. Minimal alterations needed."
    },
    {
      id: 2,
      designer: "Bespoke Lace A-Line (Pre-Loved Marketplace)",
      price: 1400,
      imageUrl: "https://images.unsplash.com/photo-1546193430-c2d20e1fbf45?q=80&w=600&auto=format&fit=crop",
      isChosen: false,
      notes: "Vintage look. Might need a $300 buffer for local tailor fitting."
    },
    {
      id: 3,
      designer: "The Modern Column Dress (Anthropologie Wed)",
      price: 1800,
      imageUrl: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=600&auto=format&fit=crop",
      isChosen: false,
      notes: "Structured crepe fabric, stunning square neckline. Right at budget threshold."
    }
  ]);

  // Handle choosing the perfect dress
  const handleChooseDress = (id: number) => {
    // 1. Mark the chosen dress in our pegs array
    const updatedPegs = pegs.map(peg => ({
      ...peg,
      isChosen: peg.id === id // Only the clicked dress can be true
    }));
    
    setPegs(updatedPegs);

    // 2. Find the selected dress details
    const selectedDress = pegs.find(peg => peg.id === id);
    
    if (selectedDress) {
      // 3. Inject this dress's price into the master budget calculation ledger
      setWeddingDetails(prev => ({
        ...prev,
        currentSpentOnDress: selectedDress.price
      }));
    }
  };

  return (
    <div className="flex bg-[#FDFBF7] font-serif antialiased text-stone-800 min-h-screen">
      <Sidebar currentCouple={weddingDetails.coupleName} activeTab="budget" />

      <main className="flex-1 p-12">
        {/* HEADER */}
        <header className="flex justify-between items-baseline mb-10 border-b border-stone-200/40 pb-6">
          <div>
            <h2 className="text-4xl font-light text-stone-900 tracking-wide">The Attire Atelier</h2>
            <p className="text-stone-400 text-xs tracking-wider uppercase font-sans mt-2">
              Curate lookbook pegs against your cap threshold. Choosing a look pushes costs directly into your financial ledger.
            </p>
          </div>
        </header>

        {/* TOP LAYER: FINANCIAL STATUS STRIP */}
        <section className="bg-[#FAF7F2] border border-stone-200/60 rounded p-6 mb-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="font-sans text-xs uppercase tracking-widest text-stone-500">
            Attire Allocation Ceiling: <strong className="text-stone-900">${weddingDetails.attireBudgetCeiling.toLocaleString()}</strong>
          </div>
          
          <div className="text-center md:text-right">
            <span className="font-sans text-[10px] text-stone-400 uppercase tracking-widest block">Committed Dress Cost</span>
            <span className="text-2xl font-light text-stone-900 font-sans">
              ${weddingDetails.currentSpentOnDress.toLocaleString()}
            </span>
          </div>

          {/* Elegant Status Message */}
          <div className="text-xs italic text-stone-500">
            {weddingDetails.currentSpentOnDress === 0 
              ? "✨ Select a canvas piece below to finalize budget impact."
              : weddingDetails.currentSpentOnDress <= weddingDetails.attireBudgetCeiling 
                ? "✓ Comfortably within your design allocation."
                : "⚠️ This curation exceeds your initial safety threshold."}
          </div>
        </section>

        {/* MAIN STUDIO GRID */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* UPLOAD CONTAINER BUTTON */}
          <div className="border border-dashed border-stone-300 rounded p-8 bg-white flex flex-col items-center justify-center text-center h-[28rem] hover:border-stone-400 transition cursor-pointer">
            <span className="text-2xl mb-2 text-stone-400">📷</span>
            <p className="font-sans text-xs uppercase tracking-wider text-stone-700 font-medium">Upload Lookbook Peg</p>
            <p className="text-[11px] text-stone-400 max-w-[12rem] mt-1">Drop design snapshots, price caps, or vendor screenshots here.</p>
          </div>

          {/* DYNAMIC CARD MATRIX */}
          {pegs.map((peg) => (
            <div 
              key={peg.id} 
              className={`bg-white border rounded overflow-hidden shadow-xs flex flex-col justify-between transition duration-300 ${
                peg.isChosen ? 'border-stone-900 ring-1 ring-stone-900/40' : 'border-stone-200/60 hover:border-stone-400'
              }`}
            >
              {/* PEG IMAGE */}
              <div className="h-56 relative bg-stone-100 overflow-hidden">
                <img 
                  src={peg.imageUrl} 
                  alt={peg.designer} 
                  className="w-full h-full object-cover transition duration-500 hover:scale-105"
                />
                {peg.isChosen && (
                  <span className="absolute top-3 right-3 bg-stone-900 text-[#FDFBF7] font-sans text-[9px] uppercase tracking-widest px-2 py-1 rounded">
                    👑 Chosen Canvas
                  </span>
                )}
              </div>

              {/* DETAILS CONTENT */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex justify-between items-baseline mb-1">
                    <h4 className="font-serif font-medium text-stone-900 text-lg tracking-wide">{peg.designer}</h4>
                  </div>
                  <p className="font-sans font-medium text-stone-600 text-sm mb-3">${peg.price.toLocaleString()}</p>
                  <p className="text-stone-500 font-sans text-xs leading-relaxed italic">"{peg.notes}"</p>
                </div>

                {/* INTERACTIVE ACTION LOOP BUTTON */}
                <button
                  type="button"
                  onClick={() => handleChooseDress(peg.id)}
                  className={`w-full py-2.5 font-sans text-xs uppercase tracking-widest rounded transition duration-200 ${
                    peg.isChosen
                      ? 'bg-stone-100 text-stone-400 cursor-default'
                      : 'bg-stone-900 text-[#FDFBF7] hover:bg-stone-800 shadow-xs'
                  }`}
                >
                  {peg.isChosen ? 'Lock as Chosen' : 'Choose This Piece'}
                </button>
              </div>
            </div>
          ))}

        </section>
      </main>
    </div>
  );
}