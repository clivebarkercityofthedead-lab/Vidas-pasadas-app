
import React, { useState } from 'react';
import { BirthData, ExplorationIntent } from '../types';

interface Props {
  onSubmit: (data: BirthData) => void;
}

const BirthForm: React.FC<Props> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<BirthData>({
    name: '',
    birthDate: '',
    birthTime: '',
    birthPlace: '',
    intent: 'proposito'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.birthDate && formData.birthPlace) {
      onSubmit(formData);
    }
  };

  const inputClasses = "w-full bg-slate-900/60 border border-slate-700/50 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-all placeholder:text-slate-600";
  const labelClasses = "block text-[10px] font-bold text-purple-400/80 uppercase tracking-widest mb-2 ml-1";

  return (
    <div className="max-w-xl mx-auto p-10 glass rounded-[2rem] shadow-2xl border border-white/5 relative overflow-hidden group">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-50"></div>
      
      <h2 className="text-3xl font-mystical text-center text-white mb-2 tracking-[0.2em]">SINTONIZADOR DE ALMA</h2>
      <p className="text-slate-500 text-center mb-10 text-xs uppercase tracking-widest font-medium">Iniciando interfaz de consulta akáshica</p>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <label className={labelClasses}>Identidad Terrenal (Nombre)</label>
            <input 
              type="text" 
              required
              className={inputClasses}
              placeholder="Ej. Alexander..."
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
            />
          </div>
          
          <div>
            <label className={labelClasses}>Fecha de Encarnación</label>
            <input 
              type="date" 
              required
              className={inputClasses}
              value={formData.birthDate}
              onChange={e => setFormData({...formData, birthDate: e.target.value})}
            />
          </div>
          
          <div>
            <label className={labelClasses}>Momento Exacto (Hora)</label>
            <input 
              type="time" 
              className={inputClasses}
              value={formData.birthTime}
              onChange={e => setFormData({...formData, birthTime: e.target.value})}
            />
          </div>

          <div className="md:col-span-2">
            <label className={labelClasses}>Coordenadas de Origen (Lugar)</label>
            <input 
              type="text" 
              required
              className={inputClasses}
              placeholder="Ciudad, País"
              value={formData.birthPlace}
              onChange={e => setFormData({...formData, birthPlace: e.target.value})}
            />
          </div>

          <div className="md:col-span-2">
            <label className={labelClasses}>Vector de Exploración (Intención)</label>
            <select 
              className={inputClasses}
              value={formData.intent}
              onChange={e => setFormData({...formData, intent: e.target.value as ExplorationIntent})}
            >
              <option value="proposito">Misión de Vida & Propósito</option>
              <option value="relaciones">Lazos & Contratos Kármicos</option>
              <option value="bloqueos">Sanación de Bloqueos Antiguos</option>
              <option value="dones">Dones & Sabiduría Heredada</option>
              <option value="origen_estelar">Origen Estelar (Starseed)</option>
            </select>
          </div>
        </div>

        <div className="pt-4">
          <button 
            type="submit"
            className="w-full py-5 bg-gradient-to-r from-purple-700 to-indigo-800 hover:from-purple-600 hover:to-indigo-700 text-white font-mystical rounded-2xl shadow-[0_0_30px_rgba(126,34,206,0.3)] transform hover:-translate-y-1 transition-all duration-300 uppercase tracking-[0.4em] text-xs border border-white/10"
          >
            Sincronizar con el Éter
          </button>
        </div>
      </form>

      <div className="mt-8 pt-6 border-t border-white/5">
        <p className="text-[9px] text-slate-600 text-center leading-relaxed uppercase tracking-tighter">
          Aviso: Esta consulta es de naturaleza espiritual y simbólica. Los Registros Akáshicos son herramientas de introspección para la evolución de la conciencia.
        </p>
      </div>
    </div>
  );
};

export default BirthForm;
