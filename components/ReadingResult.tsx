
import React from 'react';
import { PastLifeReading } from '../types';

interface Props {
  reading: PastLifeReading;
  onReset: () => void;
  onSave: (reading: PastLifeReading) => void;
  isSaved?: boolean;
}

export const ReadingResult: React.FC<Props> = ({ reading, onReset, onSave, isSaved }) => {
  return (
    <div className="space-y-12 animate-fadeIn pb-24">
      {/* Akashic Identity Core */}
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
        <div className="relative glass rounded-3xl p-12 text-center border border-white/10">
          <div className="mb-6 flex justify-center space-x-2">
            <span 
              className="px-4 py-1 rounded-full border text-[9px] uppercase tracking-[0.4em]"
              style={{ borderColor: reading.soulRay.color, color: reading.soulRay.color, backgroundColor: `${reading.soulRay.color}11` }}
            >
              RAYO: {reading.soulRay.name} (#{reading.soulRay.number})
            </span>
            <span className="px-4 py-1 rounded-full bg-slate-800/50 border border-white/10 text-slate-400 text-[9px] uppercase tracking-[0.4em]">
              ORIGEN: {reading.akashicOrigin}
            </span>
          </div>
          <h2 className="text-5xl font-mystical text-white mb-6 tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-purple-400">
            {reading.archetype}
          </h2>
          <div className="flex flex-wrap justify-center gap-4 text-slate-400 font-medium">
            <span className="flex items-center">◈ {reading.era}</span>
            <span className="flex items-center">◈ {reading.location}</span>
          </div>
        </div>
      </div>

      {/* The Master Guide - White Brotherhood Section */}
      <div className="glass rounded-3xl p-10 border-l-8 bg-gradient-to-br from-slate-900 to-slate-950 border-white/20" style={{ borderLeftColor: reading.soulRay.color }}>
        <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8">
          <div className="w-20 h-20 rounded-full flex items-center justify-center text-3xl glass border border-white/10" style={{ color: reading.soulRay.color }}>
            🕯️
          </div>
          <div className="flex-1 text-center md:text-left">
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Filiación: La Gran Hermandad Blanca</h4>
            <h3 className="text-2xl font-mystical text-white mb-3">Maestro {reading.masterGuide.name}</h3>
            <p className="text-indigo-300 text-sm mb-4 font-bold tracking-widest uppercase">{reading.masterGuide.chohan}</p>
            <p className="text-slate-300 italic leading-relaxed text-lg">"{reading.masterGuide.message}"</p>
          </div>
        </div>
      </div>

      {/* Main Narrative - The Akashic Scroll */}
      <div className="glass rounded-3xl p-10 bg-slate-900/60 relative overflow-hidden border border-white/5">
        <h4 className="text-2xl font-mystical text-purple-200 mb-8 flex items-center">
           MEMORIAS DEL TIEMPO <span className="ml-4 h-[1px] flex-grow bg-gradient-to-r from-purple-500/50 to-transparent"></span>
        </h4>
        <p className="text-slate-300 leading-relaxed text-xl font-light italic first-letter:text-6xl first-letter:font-mystical first-letter:text-purple-500 first-letter:mr-4 first-letter:float-left">
          {reading.story}
        </p>
      </div>

      {/* Dharma & Mission */}
      <div className="glass rounded-3xl p-12 bg-gradient-to-r from-purple-900/20 via-slate-900/40 to-indigo-900/20 border border-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-[10px] font-bold text-indigo-400 uppercase tracking-[0.5em] mb-4">Dharma de la Encarnación</div>
          <p className="text-lg text-slate-300 leading-relaxed">
            {reading.currentDharma}
          </p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex flex-wrap justify-center gap-6 pt-10 print:hidden">
        <button 
          onClick={() => onSave(reading)}
          disabled={isSaved}
          className={`px-10 py-4 rounded-full font-mystical transition-all uppercase tracking-[0.3em] text-[10px] border ${
            isSaved 
              ? 'bg-emerald-900/40 border-emerald-500/50 text-emerald-300 cursor-default'
              : 'bg-purple-700 hover:bg-purple-600 border-purple-500/50 text-white shadow-[0_0_20px_rgba(168,85,247,0.3)]'
          }`}
        >
          {isSaved ? '✓ Guardado' : 'Guardar en Diario'}
        </button>
        <button 
          onClick={onReset}
          className="px-8 py-4 rounded-full bg-slate-800/50 text-slate-400 font-mystical border border-slate-700 hover:text-white transition-all uppercase tracking-[0.3em] text-[10px]"
        >
          Nueva Sintonización
        </button>
      </div>
    </div>
  );
};

export default ReadingResult;
