"use client";

import React, { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { Clock, AlertCircle, CheckCircle2, Sliders, CalendarDays, Plus, Trash2 } from 'lucide-react';

interface ProgramEvent {
  id: number;
  time: string;
  title: string;
  durationMinutes: number;
  isPublic: boolean; // True = goes on guest itinerary card, False = backstage crew view only
  notes: string;
}

export default function ProgramStudio() {
  const [weddingDetails] = useState({
    coupleName: "Mikylla & Partner",
    venueCurfew: "10:00 PM",
    cateringArrival: "5:30 PM"
  });

  // Dynamic program itinerary array state
  const [events, setEvents] = useState<ProgramEvent[]>([
    {
      id: 1,
      time: "3:30 PM",
      title: "Guest Arrival & Pre-Ceremony Music",
      durationMinutes: 30,
      isPublic: true,
      notes: "Background instrumental music stream. Ushers direct guests to seating zones."
    },
    {
      id: 2,
      time: "4:00 PM",
      title: "The Processional & Ceremony",
      durationMinutes: 30,
      isPublic: true,
      notes: "Procession starts exactly at 4:02 PM. Keep ceremony message punchy."
    },
    {
      id: 3,
      time: "4:30 PM",
      title: "Cocktail Hour & Couple Portraiture",
      durationMinutes: 60,
      isPublic: true,
      notes: "Self-serve grazing table opens. Photographer clears formal wedding family checklist."
    },
    {
      id: 4,
      time: "5:30 PM",
      title: "Grand Entrance & Drop-Off Buffet Open",
      durationMinutes: 45,
      isPublic: true,
      notes: "Crucial transition checkpoint. Food pans must arrive and be lit under sterno heat."
    },
    {
      id: 5,
      time: "9:30 PM",
      title: "Grand Sparkler Spark Exit & Cleanup Shift",
      durationMinutes: 30,
      isPublic: true,
      notes: "Entourage crew initiates clean-up protocol checklist immediately after departure."
    }
  ]);

  // Handle appending new operational events to the stack
  const handleAddEvent = () => {
    const newId = events.length > 0 ? Math.max(...events.map(e => e.id)) + 1 : 1;
    const newEvent: ProgramEvent = {
      id: newId,
      time: "6:30 PM",
      title: "New Program Segment Element",
      durationMinutes: 30,
      isPublic: true,
      notes: "Add logistics execution parameters here."
    };
    setEvents([...events, newEvent]);
  };

  // Remove elements smoothly from layout row state tracking
  const handleDeleteEvent = (id: number) => {
    setEvents(events.filter(e => e.id !== id));
  };

  // Simple configuration switcher helper for toggling public/crew states
  const togglePublicStatus = (id: number) => {
    setEvents(events.map(e => e.id === id ? { ...e, isPublic: !e.isPublic } : e));
  };

  return (
    <div className="flex bg-[#FDFBF7] font-serif antialiased text-stone-800 min-h-screen">
      {/* Dynamic Sidebar with active index parameters */}
      <Sidebar currentCouple={weddingDetails.coupleName} activeTab="overview" />

      <main className="flex-1 p-12">
        {/* DASHBOARD HEADER */}
        <header className="flex justify-between items-baseline mb-10 border-b border-stone-200/40 pb-6">
          <div>
            <h2 className="text-4xl font-light text-stone-900 tracking-wide">The Program Atelier</h2>
            <p className="text-stone-400 text-xs tracking-wider uppercase font-sans mt-2">
              Sequence your order of events and verify day-of timelines against systemic constraints.
            </p>
          </div>
          
          <button
            type="button"
            onClick={handleAddEvent}
            className="inline-flex items-center gap-1.5 font-sans text-xs uppercase tracking-widest bg-stone-900 text-[#FDFBF7] px-4 py-2.5 rounded hover:bg-stone-800 transition shadow-xs"
          >
            <Plus className="w-3.5 h-3.5" /> Append Segment
          </button>
        </header>

        {/* TOP LAYER: THE AUTOMATED OPERATIONAL CRITIQUE ALERT ENGINE */}
        <section className="bg-stone-50 border border-stone-200 p-6 rounded mb-10 space-y-4">
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest font-sans text-stone-500 font-semibold">
            <Sliders className="w-4 h-4 text-stone-700" />
            Juno Operational Schedule Verification Node
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
            {/* ALERT BOX 1: CATERING SYNC CHECKPOINT */}
            <div className="bg-amber-50/60 border border-amber-200 p-4 rounded flex gap-3 items-start">
              <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <strong className="text-amber-900 block font-medium mb-0.5">Drop-Off Temperature Sync</strong>
                <p className="text-amber-700 leading-relaxed">
                  Your buffet segment is pinned for **5:30 PM**. Ensure your food drop-off delivery window is locked for exactly **5:15 PM** to avoid heat dissipation before the grand entrance concludes.
                </p>
              </div>
            </div>

            {/* ALERT BOX 2: OUTSIDE VENUE CURFEW THRESHOLD */}
            <div className="bg-emerald-50/60 border border-emerald-200 p-4 rounded flex gap-3 items-start">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <strong className="text-emerald-900 block font-medium mb-0.5">Venue Curfew Buffer Integrity</strong>
                <p className="text-emerald-700 leading-relaxed">
                  Grand Exit set for **9:30 PM**. This gives your crew a clean **30-minute window** to clear out decorations before the venue's strict **{weddingDetails.venueCurfew}** penalty clause activates.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* MAIN ITINERARY WORKSPACE LIST */}
        <section className="bg-white border border-stone-200/60 rounded overflow-hidden shadow-xs">
          <div className="bg-stone-50/60 px-6 py-3 border-b border-stone-200 text-stone-400 font-sans text-[10px] uppercase tracking-wider font-medium grid grid-cols-12 gap-4">
            <div className="col-span-2 flex items-center gap-1"><Clock className="w-3 h-3" /> Start Time</div>
            <div className="col-span-4">Itinerary Segment Label</div>
            <div className="col-span-2">Span (Mins)</div>
            <div className="col-span-3">Visibility Profile</div>
            <div className="col-span-1 text-right">Delete</div>
          </div>

          <div className="divide-y divide-stone-100">
            {events.map((event) => (
              <div key={event.id} className="px-6 py-5 grid grid-cols-12 gap-4 items-center hover:bg-stone-50/30 transition duration-150">
                
                {/* TIME COL */}
                <div className="col-span-2">
                  <input 
                    type="text" 
                    className="font-sans font-medium text-stone-900 focus:outline-none focus:border-stone-400 border border-transparent hover:border-stone-200 p-1 rounded text-sm w-20"
                    value={event.time}
                    onChange={(e) => setEvents(events.map(ev => ev.id === event.id ? {...ev, time: e.target.value} : ev))}
                  />
                </div>

                {/* TITLE & DESCRIPTION DETAILS COL */}
                <div className="col-span-4 space-y-1">
                  <input 
                    type="text" 
                    className="font-serif font-medium text-stone-900 focus:outline-none focus:border-stone-400 border border-transparent hover:border-stone-200 p-1 rounded text-base w-full tracking-wide"
                    value={event.title}
                    onChange={(e) => setEvents(events.map(ev => ev.id === event.id ? {...ev, title: e.target.value} : ev))}
                  />
                  <input 
                    type="text" 
                    className="font-sans text-stone-400 focus:outline-none focus:border-stone-400 border border-transparent hover:border-stone-200 p-1 rounded text-xs w-full italic"
                    value={event.notes}
                    onChange={(e) => setEvents(events.map(ev => ev.id === event.id ? {...ev, notes: e.target.value} : ev))}
                  />
                </div>

                {/* DURATION RUNNING TRACK COL */}
                <div className="col-span-2">
                  <div className="flex items-center gap-1.5 font-sans text-xs text-stone-600">
                    <input 
                      type="number" 
                      className="w-12 bg-stone-50 border border-stone-200 p-1 rounded text-center font-medium focus:outline-none"
                      value={event.durationMinutes}
                      onChange={(e) => setEvents(events.map(ev => ev.id === event.id ? {...ev, durationMinutes: parseInt(e.target.value) || 0} : ev))}
                    />
                    <span>min</span>
                  </div>
                </div>

                {/* VISIBILITY MODE TOGGLE SELECTION */}
                <div className="col-span-3">
                  <button
                    type="button"
                    onClick={() => togglePublicStatus(event.id)}
                    className={`font-sans text-[10px] uppercase tracking-wider px-3 py-1.5 rounded-full border transition ${
                      event.isPublic 
                        ? 'bg-stone-900 text-[#FDFBF7] border-stone-900' 
                        : 'bg-white text-stone-500 border-stone-200 hover:border-stone-400'
                    }`}
                  >
                    {event.isPublic ? '👥 Public Guest Card' : '🕵️ Backstage Crew Only'}
                  </button>
                </div>

                {/* DELETION BUTTON CELL */}
                <div className="col-span-1 text-right">
                  <button 
                    type="button"
                    onClick={() => handleDeleteEvent(event.id)}
                    className="text-stone-300 hover:text-rose-700 transition p-1 inline-block"
                  >
                    <Trash2 className="w-4 h-4 stroke-[1.5]" />
                  </button>
                </div>

              </div>
            ))}
          </div>
        </section>

        {/* LOGISTICAL PRINTS EXPORT CARD */}
        <section className="mt-8 flex justify-between items-center bg-[#FAF7F2] border border-stone-200/60 p-6 rounded">
          <div className="font-sans text-xs text-stone-500 leading-relaxed max-w-xl">
            <span className="font-semibold text-stone-900 uppercase tracking-wider text-[10px] block mb-0.5">🖨️ Public Program Generation:</span>
            Items flagged as **"Public Guest Card"** will be rendered automatically on your public registry website interface link so your attendees can monitor event schedules from their devices.
          </div>
          <button 
            type="button" 
            className="font-sans text-xs uppercase tracking-widest border border-stone-300 bg-white px-5 py-2.5 rounded hover:border-stone-400 transition font-medium text-stone-700 shadow-2xs"
          >
            Preview Live Card Page
          </button>
        </section>

      </main>
    </div>
  );
}