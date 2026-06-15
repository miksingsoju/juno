"use client";

import React, { useState } from 'react';
import Sidebar from '@/components/Sidebar';

interface FloralRecipe {
  id: number;
  styleName: string;
  estimatedCostPerTable: number;
  imageUrl: string;
  notes: string;
  // The recipe blueprint formula per table
  stemsPerTable: {
    roses: number;
    eucalyptus: number;
    hydrangeas: number;
  };
}

export default function FloralAtelier() {
  const [weddingDetails, setWeddingDetails] = useState({
    coupleName: "Mikylla & Partner",
    floralBudgetCeiling: 1000,
    tableCount: 15, // Dynamic input variable
    chosenRecipeId: null as number | null
  });

  const [recipes] = useState<FloralRecipe[]>([
    {
      id: 1,
      styleName: "The Minimalist Monochromatic",
      estimatedCostPerTable: 25,
      imageUrl: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?q=80&w=600&auto=format&fit=crop",
      notes: "Clean, editorial look utilizing heavy greenery and single-focus white roses.",
      stemsPerTable: { roses: 3, eucalyptus: 4, hydrangeas: 0 }
    },
    {
      id: 2,
      styleName: "The Romantic Grand Bloom",
      estimatedCostPerTable: 55,
      imageUrl: "https://images.unsplash.com/photo-1561181286-d3fee7d55364?q=80&w=600&auto=format&fit=crop",
      notes: "Plump, lush tablescapes anchored by massive cloud-like hydrangeas.",
      stemsPerTable: { roses: 6, eucalyptus: 2, hydrangeas: 3 }
    }
  ]);

  // Handle recipe lock selection
  const handleSelectRecipe = (id: number) => {
    setWeddingDetails(prev => ({
      ...prev,
      chosenRecipeId: id
    }));
  };

  // Live calculations based on current inputs
  const selectedRecipe = recipes.find(r => r.id === weddingDetails.chosenRecipeId);
  const totalProjectedFloralCost = selectedRecipe 
    ? selectedRecipe.estimatedCostPerTable * weddingDetails.tableCount 
    : 0;

  // Stem Calculator Multiplier Logic
  const totalStemsNeeded = {
    roses: selectedRecipe ? selectedRecipe.stemsPerTable.roses * weddingDetails.tableCount : 0,
    eucalyptus: selectedRecipe ? selectedRecipe.stemsPerTable.eucalyptus * weddingDetails.tableCount : 0,
    hydrangeas: selectedRecipe ? selectedRecipe.stemsPerTable.hydrangeas * weddingDetails.tableCount : 0
  };

  return (
    <div className="flex bg-[#FDFBF7] font-serif antialiased text-stone-800 min-h-screen">
      <Sidebar currentCouple={weddingDetails.coupleName} activeTab="budget" />

      <main className="flex-1 p-12">
        {/* HEADER */}
        <header className="flex justify-between items-baseline mb-10 border-b border-stone-200/40 pb-6">
          <div>
            <h2 className="text-4xl font-light text-stone-900 tracking-wide">The Floral Atelier</h2>
            <p className="text-stone-400 text-xs tracking-wider uppercase font-sans mt-2">
              Transform high-end inspiration pegs into a strict raw stem bulk grocery shopping list.
            </p>
          </div>
        </header>

        {/* INPUT & FINANCIAL MATRIX STRIP */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10 bg-[#FAF7F2] border border-stone-200/60 rounded p-6">
          {/* Dynamic Variable: Table Input */}
          <div className="flex flex-col justify-center">
            <label className="font-sans text-[10px] uppercase tracking-widest text-stone-500 mb-2">Total Reception Tables</label>
            <input 
              type="number" min="1" max="100"
              className="bg-white border border-stone-200 p-2.5 rounded font-sans text-sm focus:outline-none focus:border-stone-400 w-full max-w-[12rem]"
              value={weddingDetails.tableCount}
              onChange={(e) => setWeddingDetails({...weddingDetails, tableCount: Math.max(1, parseInt(e.target.value) || 0)})}
            />
          </div>

          {/* Allocation Threshold Counter */}
          <div className="flex flex-col justify-center text-center lg:text-left">
            <span className="font-sans text-[10px] text-stone-400 uppercase tracking-widest block mb-1">Floral Budget Limit</span>
            <span className="text-xl font-light text-stone-900 font-sans">${weddingDetails.floralBudgetCeiling}</span>
          </div>

          {/* Computed Live Cost Ledger Status */}
          <div className="flex flex-col justify-center text-center lg:text-right border-t lg:border-t-0 lg:border-l border-stone-200/60 pt-4 lg:pt-0 lg:pl-6">
            <span className="font-sans text-[10px] text-stone-400 uppercase tracking-widest block mb-1">Calculated Bulk Cost</span>
            <span className={`text-2xl font-light font-sans ${totalProjectedFloralCost > weddingDetails.floralBudgetCeiling ? 'text-rose-700 font-medium' : 'text-stone-900'}`}>
              ${totalProjectedFloralCost.toLocaleString()}
            </span>
            <span className="text-[10px] text-stone-400 font-sans italic mt-1">
              {totalProjectedFloralCost === 0 
                ? "Select a look to calculate ledger impact" 
                : totalProjectedFloralCost > weddingDetails.floralBudgetCeiling ? "⚠️ Exceeds cap targets" : "✓ Within parameters"}
            </span>
          </div>
        </section>

        {/* WORKSPACE CONTENT SPLIT */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* LEFT: THE INSPIRATION RECIPE TILES */}
          <div className="lg:col-span-2 space-y-6">
            <h3 className="font-sans text-[11px] uppercase tracking-widest text-stone-400 font-semibold">Aesthetic Lookbook Pegs</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {recipes.map((recipe) => {
                const isSelected = weddingDetails.chosenRecipeId === recipe.id;
                return (
                  <div 
                    key={recipe.id}
                    className={`bg-white border rounded overflow-hidden flex flex-col justify-between transition duration-300 ${
                      isSelected ? 'border-stone-900 ring-1 ring-stone-900/40' : 'border-stone-200/60 hover:border-stone-400'
                    }`}
                  >
                    <div className="h-48 bg-stone-100 overflow-hidden relative">
                      <img src={recipe.imageUrl} alt={recipe.styleName} className="w-full h-full object-cover" />
                      <span className="absolute bottom-3 right-3 bg-white/90 text-stone-900 font-sans text-[10px] px-2 py-0.5 rounded border border-stone-200">
                        Est. ${recipe.estimatedCostPerTable} / table
                      </span>
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <h4 className="font-serif font-medium text-stone-900 text-lg tracking-wide mb-1">{recipe.styleName}</h4>
                        <p className="text-stone-500 font-sans text-xs leading-relaxed italic">"{recipe.notes}"</p>
                        
                        {/* Recipe Formula Preview */}
                        <div className="mt-3 border-t border-stone-100 pt-3 font-sans text-[10px] text-stone-400 tracking-wider space-y-0.5">
                          <div>🌹 Roses per table: {recipe.stemsPerTable.roses}</div>
                          <div>🌿 Eucalyptus branches: {recipe.stemsPerTable.eucalyptus}</div>
                          <div>☁️ Hydrangeas: {recipe.stemsPerTable.hydrangeas}</div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleSelectRecipe(recipe.id)}
                        className={`w-full py-2 font-sans text-xs uppercase tracking-widest rounded transition ${
                          isSelected ? 'bg-stone-100 text-stone-400 cursor-default' : 'bg-stone-900 text-[#FDFBF7] hover:bg-stone-800'
                        }`}
                      >
                        {isSelected ? 'Recipe Active' : 'Lock This Peg'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT: THE LIVE INVENTORY SHOPPING LIST BLUEPRINT */}
          <div className="bg-white p-8 rounded border border-stone-200/60 shadow-xs h-fit">
            <h3 className="text-md font-light text-stone-900 tracking-wide border-b border-stone-200 pb-3 mb-4">Bulk Order Target</h3>
            
            {weddingDetails.chosenRecipeId === null ? (
              <p className="text-xs text-stone-400 font-sans italic text-center py-8">
                Lock an aesthetic recipe card to construct your wholesale merchant stem manifest.
              </p>
            ) : (
              <div className="space-y-6">
                <p className="text-[11px] text-stone-400 font-sans italic leading-relaxed">
                  Juno multiplied your {weddingDetails.tableCount} reception tables against the design matrix blueprint to generate your precise shopping list:
                </p>

                <div className="space-y-3 font-sans text-sm border-b border-stone-100 pb-4">
                  <div className="flex justify-between items-baseline border-b border-stone-100/60 pb-1">
                    <span className="text-stone-700">🌹 Premium White Roses</span>
                    <span className="font-semibold text-stone-900">{totalStemsNeeded.roses} stems</span>
                  </div>
                  <div className="flex justify-between items-baseline border-b border-stone-100/60 pb-1">
                    <span className="text-stone-700">🌿 Silver Dollar Eucalyptus</span>
                    <span className="font-semibold text-stone-900">{totalStemsNeeded.eucalyptus} bunches</span>
                  </div>
                  <div className="flex justify-between items-baseline pb-1">
                    <span className="text-stone-700">☁️ White Hydrangeas</span>
                    <span className="font-semibold text-stone-900">{totalStemsNeeded.hydrangeas} stems</span>
                  </div>
                </div>

                {/* LOGISTICAL ATELIER TIP */}
                <div className="bg-[#FAF7F2] p-4 border border-stone-200/40 rounded text-[11px] text-stone-600 leading-relaxed space-y-1">
                  <strong className="text-stone-900 block font-sans uppercase tracking-widest text-[9px]">🕊️ Juno Ingestion Protocol:</strong>
                  <p>Order these raw stems exactly 3-4 days before your timeline target. Trim stems at an angle, remove underwater leaves, and store in clean buckets of cool water in a dark room to open beautifully for setup morning.</p>
                </div>
              </div>
            )}
          </div>

        </div>
      </main>
    </div>
  );
}