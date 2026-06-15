"use client";

import React, { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { Users, ShieldCheck, CheckCircle, Clock, AlertTriangle } from 'lucide-react';

interface EntourageMember {
  id: number;
  name: string;
  role: string;
  isEntourage: boolean;
  assignedTask: string;
  taskStatus: 'pending' | 'completed';
  attireStatus: 'not-ordered' | 'ordered' | 'altered';
}

export default function GuestAndEntourageManager() {
  const [weddingDetails] = useState({ coupleName: "Mikylla & Partner" });
  
  // Tab control to switch views within the same layout context
  const [currentView, setCurrentView] = useState<'all' | 'entourage'>('entourage');

  // Unified Guest/Entourage state
  const [squad, setSquad] = useState<EntourageMember[]>([
    {
      id: 1,
      name: "Chloe Rodriguez",
      role: "Maid of Honor",
      isEntourage: true,
      assignedTask: "Coordinate morning centerpiece table placement",
      taskStatus: 'pending',
      attireStatus: 'altered'
    },
    {
      id: 2,
      name: "Marcus Chen",
      role: "Best Man",
      isEntourage: true,
      assignedTask: "Hold rings & cue Spotify ceremony playlist at 3:55 PM",
      taskStatus: 'completed',
      attireStatus: 'ordered'
    },
    {
      id: 3,
      name: "Hannah Wells",
      role: "Bridesmaid",
      isEntourage: true,
      assignedTask: "Direct catering drop-off drivers to kitchen entrance",
      taskStatus: 'pending',
      attireStatus: 'not-ordered'
    },
    {
      id: 4,
      name: "Dave Miller",
      role: "Groomsman",
      isEntourage: true,
      assignedTask: "Pack leftover alcohol supply boxes into vehicles post-exit",
      taskStatus: 'pending',
      attireStatus: 'altered'
    },
    {
      id: 5,
      name: "Aunt Sarah",
      role: "Guest",
      isEntourage: false,
      assignedTask: "None",
      taskStatus: 'completed',
      attireStatus: 'altered'
    }
  ]);

  // Handle task checkbox toggles instantly
  const toggleTaskStatus = (id: number) => {
    setSquad(squad.map(member => 
      member.id === id 
        ? { ...member, taskStatus: member.taskStatus === 'completed' ? 'pending' : 'completed' }
        : member
    ));
  };

  // Filter view parameters
  const entourageMembers = squad.filter(m => m.isEntourage);
  const displayedMembers = currentView === 'all' ? squad : entourageMembers;

  return (
    <div className="flex bg-[#FDFBF7] font-serif antialiased text-stone-800 min-h-screen">
      <Sidebar currentCouple={weddingDetails.coupleName} activeTab="poll" />

      <main className="flex-1 p-12">
        {/* HEADER */}
        <header className="flex justify-between items-baseline mb-10 border-b border-stone-200/40 pb-6">
          <div>
            <h2 className="text-4xl font-light text-stone-900 tracking-wide">Guest & Entourage Hub</h2>
            <p className="text-stone-400 text-xs tracking-wider uppercase font-sans mt-2">
              Track standard invitations or dive into your core entourage operational workforce matrix.
            </p>
          </div>

          {/* VIEW SWITCHER INNER TOGGLES */}
          <div className="flex bg-stone-100 p-1 rounded gap-1 font-sans text-[11px] uppercase tracking-wider">
            <button 
              type="button"
              onClick={() => setCurrentView('all')}
              className={`px-4 py-1.5 rounded transition ${currentView === 'all' ? 'bg-white text-stone-900 font-medium shadow-xs' : 'text-stone-500 hover:text-stone-900'}`}
            >
              All Guests ({squad.length})
            </button>
            <button 
              type="button"
              onClick={() => setCurrentView('entourage')}
              className={`px-4 py-1.5 rounded transition ${currentView === 'entourage' ? 'bg-white text-stone-900 font-medium shadow-xs' : 'text-stone-500 hover:text-stone-900'}`}
            >
              Core Entourage ({entourageMembers.length})
            </button>
          </div>
        </header>

        {/* WORKSPACE LAYER */}
        {currentView === 'entourage' ? (
          <div className="space-y-6">
            <div className="flex justify-between items-baseline">
              <h3 className="font-sans text-[11px] uppercase tracking-widest text-stone-400 font-semibold">
                Active Entourage Task & Attire Status
              </h3>
            </div>

            {/* ENTOURAGE MATRIX BOARD */}
            <div className="grid grid-cols-1 gap-4">
              {displayedMembers.map((member) => (
                <div key={member.id} className="bg-white border border-stone-200/60 rounded p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-xs hover:border-stone-400 transition">
                  
                  {/* LEFT: NAME AND OFFICIAL ROLE BADGE */}
                  <div className="space-y-1.5 min-w-[14rem]">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-stone-700 stroke-[1.5]" />
                      <h4 className="font-serif text-lg font-medium text-stone-900 tracking-wide">{member.name}</h4>
                    </div>
                    <span className="inline-block font-sans text-[9px] uppercase tracking-widest bg-stone-100 border border-stone-200 text-stone-600 px-2 py-0.5 rounded">
                      {member.role}
                    </span>
                  </div>

                  {/* CENTER: THE LOGISTICAL DELEGATION TASK */}
                  <div className="flex-1 max-w-xl space-y-1 font-sans">
                    <span className="text-[9px] uppercase tracking-widest text-stone-400 block">Day-of Assigned Assignment</span>
                    <div className="flex items-start gap-2.5">
                      <input 
                        type="checkbox" 
                        checked={member.taskStatus === 'completed'}
                        onChange={() => toggleTaskStatus(member.id)}
                        className="mt-0.5 w-4 h-4 accent-stone-900 cursor-pointer rounded"
                      />
                      <p className={`text-xs ${member.taskStatus === 'completed' ? 'line-through text-stone-400' : 'text-stone-700'}`}>
                        {member.assignedTask}
                      </p>
                    </div>
                  </div>

                  {/* RIGHT: ATTIRE LEDGER SYNC */}
                  <div className="text-left md:text-right font-sans min-w-[10rem]">
                    <span className="text-[9px] uppercase tracking-widest text-stone-400 block mb-1">Attire Status Tracker</span>
                    
                    {member.attireStatus === 'altered' && (
                      <span className="inline-flex items-center gap-1 text-xs text-emerald-700 font-medium bg-emerald-50 px-2.5 py-1 rounded border border-emerald-100">
                        <CheckCircle className="w-3 h-3" /> Altered & Ready
                      </span>
                    )}
                    {member.attireStatus === 'ordered' && (
                      <span className="inline-flex items-center gap-1 text-xs text-amber-700 font-medium bg-amber-50 px-2.5 py-1 rounded border border-amber-100">
                        <Clock className="w-3 h-3" /> Ordered / Shipped
                      </span>
                    )}
                    {member.attireStatus === 'not-ordered' && (
                      <span className="inline-flex items-center gap-1 text-xs text-rose-700 font-medium bg-rose-50 px-2.5 py-1 rounded border border-rose-100">
                        <AlertTriangle className="w-3 h-3" /> Not Ordered Yet
                      </span>
                    )}
                  </div>

                </div>
              ))}
            </div>
          </div>
        ) : (
          /* STANDARD GUEST ROSTER ALTERNATE VIEW */
          <div className="bg-white border border-stone-200/60 p-12 text-center rounded font-sans text-xs uppercase tracking-widest text-stone-400">
            🛋️ Displaying basic guest roster information. Use the header filter to return to your delegation toolkit.
          </div>
        )}
      </main>
    </div>
  );
}