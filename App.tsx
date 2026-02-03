
import React, { useState, useEffect } from 'react';
import { AppState, BirthData, PastLifeReading, AppTab, FamousSoul } from './types';
import { getKarmicReading } from './services/geminiService';
import BirthForm from './components/BirthForm';
import LoadingScreen from './components/LoadingScreen';
import ReadingResult from './components/ReadingResult';

const FAMOUS_SOULS: FamousSoul[] = [
  {
    id: 'tesla',
    name: 'Nikola Tesla',
    description: 'El visionario de la energía libre y la meta-tecnología.',
    category: 'ciencia',
    avatar: '⚡',
    birthData: { name: 'Nikola Tesla', birthDate: '1856-07-10', birthTime: '00:00', birthPlace: 'Smiljan, Croacia', intent: 'dones' }
  },
  {
    id: 'da-vinci',
    name: 'Leonardo da Vinci',
    description: 'El arquetipo del polímata y el iniciado en los misterios de la naturaleza.',
    category: 'arte',
    avatar: '🎨',
    birthData: { name: 'Leonardo da Vinci', birthDate: '1452-04-15', birthTime: '22:00', birthPlace: 'Vinci, Italia', intent: 'proposito' }
  },
  {
    id: 'gandhi',
    name: 'Mahatma Gandhi',
    description: 'El alma que encarnó la Ahimsa (no violencia) para liberar una nación.',
    category: 'liderazgo',
    avatar: '🕊️',
    birthData: { name: 'Mahatma Gandhi', birthDate: '1869-10-02', birthTime: '07:12', birthPlace: 'Porbandar, India', intent: 'proposito' }
  },
  {
    id: 'curie',
    name: 'Marie Curie',
    description: 'Pionera de la radioactividad y la transmutación de la materia.',
    category: 'ciencia',
    avatar: '☢️',
    birthData: { name: 'Marie Curie', birthDate: '1867-11-07', birthTime: '12:00', birthPlace: 'Varsovia, Polonia', intent: 'bloqueos' }
  },
  {
    id: 'jung',
    name: 'Carl Jung',
    description: 'Explorador del inconsciente colectivo y la alquimia del alma.',
    category: 'espiritualidad',
    avatar: '👁️',
    birthData: { name: 'Carl Jung', birthDate: '1875-07-26', birthTime: '19:29', birthPlace: 'Kesswil, Suiza', intent: 'origen_estelar' }
  },
  {
    id: 'blavatsky',
    name: 'Helena Blavatsky',
    description: 'Mensajera de la Sabiduría Eterna y fundadora de la Teosofía moderna.',
    category: 'espiritualidad',
    avatar: '📜',
    birthData: { name: 'Helena Blavatsky', birthDate: '1831-08-12', birthTime: '01:42', birthPlace: 'Dnepropetrovsk, Ucrania', intent: 'dones' }
  }
];

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    activeTab: 'inicio',
    step: 'input',
    birthData: null,
    reading: null,
    error: null,
    journal: []
  });

  useEffect(() => {
    const savedJournal = localStorage.getItem('karmastars_journal');
    if (savedJournal) {
      try {
        setState(prev => ({ ...prev, journal: JSON.parse(savedJournal) }));
      } catch (e) {
        console.error("Error loading journal", e);
      }
    }
  }, []);

  const handleFormSubmit = async (data: BirthData) => {
    setState(prev => ({ ...prev, step: 'loading', birthData: data, error: null }));
    try {
      const reading = await getKarmicReading(data);
      setState(prev => ({ ...prev, step: 'result', reading }));
    } catch (err) {
      console.error(err);
      setState(prev => ({ 
        ...prev, 
        step: 'input', 
        error: "Los servidores Akáshicos están saturados. Reintenta." 
      }));
    }
  };

  const saveReading = (reading: PastLifeReading) => {
    const newJournal = [reading, ...state.journal].slice(0, 20);
    setState(prev => ({ ...prev, journal: newJournal }));
    localStorage.setItem('karmastars_journal', JSON.stringify(newJournal));
  };

  const deleteSaved = (id: string) => {
    const newJournal = state.journal.filter(r => r.id !== id);
    setState(prev => ({ ...prev, journal: newJournal }));
    localStorage.setItem('karmastars_journal', JSON.stringify(newJournal));
  };

  const reset = () => {
    setState(prev => ({
      ...prev,
      step: 'input',
      birthData: null,
      reading: null,
      error: null
    }));
  };

  const setTab = (tab: AppTab) => setState(prev => ({ ...prev, activeTab: tab }));

  const renderTabContent = () => {
    switch (state.activeTab) {
      case 'inicio':
        return (
          <div className="animate-fadeIn max-w-2xl mx-auto text-center space-y-12 py-10">
            <header>
              <div className="text-7xl mb-6 drop-shadow-[0_0_30px_rgba(168,85,247,0.6)] animate-pulse">🌌</div>
              <h1 className="text-5xl md:text-7xl font-mystical text-white tracking-widest mb-4">KARMA<span className="text-purple-500">STARS</span></h1>
              <p className="text-indigo-300 uppercase tracking-[0.5em] text-xs font-bold">Iniciación en la Hermandad Blanca</p>
            </header>
            <div className="glass p-10 rounded-[2.5rem] border border-white/10 space-y-6">
              <h3 className="text-2xl font-mystical text-white">El Despertar del Alma</h3>
              <p className="text-slate-400 leading-relaxed text-lg">
                Esta herramienta ha sido diseñada para aquellos que buscan conectar con la Jerarquía Espiritual. Aquí descubrirás tu <strong>Rayo del Alma</strong> y el Maestro de la <strong>Hermandad Blanca</strong> que guía tus pasos hacia la ascensión.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button 
                  onClick={() => setTab('registros')}
                  className="px-10 py-4 bg-purple-600 hover:bg-purple-500 text-white font-mystical rounded-full transition-all uppercase tracking-[0.3em] text-[10px] shadow-[0_0_20px_rgba(168,85,247,0.3)]"
                >
                  Mi Registro
                </button>
                <button 
                  onClick={() => setTab('biblioteca')}
                  className="px-10 py-4 bg-slate-800 hover:bg-slate-700 text-white font-mystical rounded-full transition-all uppercase tracking-[0.3em] text-[10px] border border-white/10"
                >
                  Ashrams de Famosos
                </button>
              </div>
            </div>
          </div>
        );
      case 'registros':
        if (state.step === 'loading') return <LoadingScreen />;
        if (state.step === 'result' && state.reading) {
          return (
            <ReadingResult 
              reading={state.reading} 
              onReset={reset} 
              onSave={saveReading}
              isSaved={state.journal.some(r => r.id === state.reading?.id)}
            />
          );
        }
        return <BirthForm onSubmit={handleFormSubmit} />;
      case 'biblioteca':
        if (state.step === 'loading') return <LoadingScreen />;
        if (state.step === 'result' && state.reading) {
          return (
            <ReadingResult 
              reading={state.reading} 
              onReset={reset} 
              onSave={saveReading}
              isSaved={state.journal.some(r => r.id === state.reading?.id)}
            />
          );
        }
        return (
          <div className="animate-fadeIn space-y-12 pb-24">
             <div className="text-center">
                <h2 className="text-4xl font-mystical text-white mb-2 tracking-widest uppercase">Ashrams de Grandes Almas</h2>
                <p className="text-slate-500 text-xs uppercase tracking-[0.4em]">Estudio de Cartas Kármicas Pre-sintonizadas</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {FAMOUS_SOULS.map(soul => (
                  <div key={soul.id} className="glass rounded-[2rem] p-8 border border-white/5 hover:border-purple-500/30 transition-all group flex flex-col h-full">
                    <div className="text-5xl mb-6 bg-white/5 w-20 h-20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      {soul.avatar}
                    </div>
                    <div className="flex-grow">
                      <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-2 block">{soul.category}</span>
                      <h3 className="text-2xl font-mystical text-white mb-3">{soul.name}</h3>
                      <p className="text-slate-400 text-sm leading-relaxed italic mb-6">"{soul.description}"</p>
                    </div>
                    <button 
                      onClick={() => handleFormSubmit(soul.birthData)}
                      className="w-full py-4 bg-gradient-to-r from-slate-800 to-slate-900 border border-white/10 rounded-xl text-[10px] uppercase tracking-widest text-slate-300 hover:text-white hover:border-purple-500/50 transition-all font-bold"
                    >
                      Explorar Ashram
                    </button>
                  </div>
                ))}
              </div>
          </div>
        );
      case 'cosmos':
        if (!state.reading && state.journal.length === 0) {
          return (
            <div className="text-center py-20 glass rounded-3xl border border-white/5 max-w-lg mx-auto">
              <p className="text-slate-500 uppercase tracking-widest text-[10px]">Primero debes sintonizar una carta para ver la Jerarquía</p>
              <button onClick={() => setTab('registros')} className="mt-6 text-purple-400 text-xs uppercase tracking-widest font-mystical">Ir a Sintonizar</button>
            </div>
          );
        }
        const activeReading = state.reading || state.journal[0];
        return (
          <div className="animate-fadeIn space-y-12 pb-24">
            <h2 className="text-center font-mystical text-3xl text-white tracking-[0.2em] uppercase">Jerarquía de la Luz</h2>
            
            <div className="grid lg:grid-cols-2 gap-8">
              <div className="glass rounded-3xl p-10 border-t-4" style={{ borderTopColor: activeReading.soulRay.color }}>
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Esencia del Rayo</h4>
                <h3 className="text-3xl font-mystical mb-4" style={{ color: activeReading.soulRay.color }}>
                  {activeReading.soulRay.name}
                </h3>
                <p className="text-slate-300 text-lg leading-relaxed">{activeReading.soulRay.description}</p>
                <div className="mt-6 p-4 rounded-xl bg-white/5 border border-white/10 flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-full" style={{ backgroundColor: activeReading.soulRay.color }}></div>
                  <p className="text-xs text-slate-400 uppercase tracking-widest">Frecuencia Vibratoria Activa</p>
                </div>
              </div>

              <div className="glass rounded-3xl p-10 bg-slate-900/50 border border-white/10">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Chohán de la Hermandad Blanca</h4>
                <h3 className="text-3xl font-mystical text-white mb-2">{activeReading.masterGuide.name}</h3>
                <p className="text-indigo-400 text-xs font-bold uppercase tracking-[0.3em] mb-4">{activeReading.masterGuide.chohan}</p>
                <p className="text-slate-400 text-sm leading-relaxed mb-6 italic">"{activeReading.masterGuide.message}"</p>
                <div className="h-[1px] w-full bg-white/10 mb-6"></div>
                <div className="flex justify-between items-center text-[10px] text-slate-500 uppercase tracking-widest">
                  <span>Regente Esotérico: {activeReading.esotericRuler.planet}</span>
                  <span>Nodo Sur: {activeReading.southNodePosition}</span>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {activeReading.astrologicalContext.map((item, idx) => (
                <div key={idx} className="glass p-6 rounded-2xl border border-white/5 hover:bg-white/5 transition-all">
                  <div className="text-[10px] font-bold text-slate-500 mb-1">CASA {item.house}</div>
                  <h5 className="font-mystical text-indigo-200 text-sm mb-3">{item.planet} en {item.sign}</h5>
                  <p className="text-slate-400 text-[10px] leading-relaxed">{item.meaning}</p>
                </div>
              ))}
            </div>
            
            <div className="glass p-10 rounded-3xl text-center border border-white/10">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Misión para la Ascensión</h4>
              <p className="text-xl text-slate-300 italic max-w-2xl mx-auto leading-relaxed">
                {activeReading.soulMission}
              </p>
            </div>
          </div>
        );
      case 'diario':
        return (
          <div className="animate-fadeIn space-y-12 pb-24">
            <h2 className="text-4xl font-mystical text-white text-center tracking-widest uppercase">Mi Diario Akáshico</h2>
            {state.journal.length === 0 ? (
              <div className="text-center py-20 glass rounded-3xl border border-white/5 max-w-md mx-auto">
                <p className="text-slate-500 uppercase tracking-widest text-[10px]">No hay memorias guardadas aún</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {state.journal.map(reading => (
                  <div 
                    key={reading.id} 
                    className="glass rounded-2xl p-6 border border-white/5 hover:border-purple-500/30 transition-all group flex flex-col justify-between"
                    style={{ borderTop: `4px solid ${reading.soulRay.color}` }}
                  >
                    <div>
                      <div className="flex justify-between items-start mb-4">
                        <span className="text-[9px] text-slate-500 font-bold uppercase">{new Date(reading.timestamp).toLocaleDateString()}</span>
                        <button onClick={() => deleteSaved(reading.id)} className="text-slate-600 hover:text-red-400 text-xs">✕</button>
                      </div>
                      <h3 className="text-xl font-mystical text-white mb-1">{reading.archetype}</h3>
                      <p className="text-xs mb-4 tracking-wider font-bold" style={{ color: reading.soulRay.color }}>{reading.masterGuide.name}</p>
                    </div>
                    <button 
                      onClick={() => {
                        setState(prev => ({ ...prev, reading, step: 'result' }));
                        setTab('registros');
                      }}
                      className="mt-6 w-full py-3 bg-white/5 border border-white/10 rounded-xl text-[10px] uppercase tracking-widest text-slate-300 group-hover:bg-purple-500/10 transition-all"
                    >
                      Reabrir Registro
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#020617] text-slate-200">
      <div className="fixed inset-0 stars-bg pointer-events-none opacity-40"></div>
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-purple-900/10 via-transparent to-transparent pointer-events-none"></div>

      <div className="relative z-10 container mx-auto px-4 pt-12 max-w-7xl">
        <main className="min-h-[70vh]">
          {state.error && (
            <div className="max-w-md mx-auto mb-10 bg-red-900/20 border border-red-500/50 text-red-200 p-5 rounded-2xl text-center text-sm">
              <span className="mr-2">⚡</span> {state.error}
            </div>
          )}
          {renderTabContent()}
        </main>

        <footer className="mt-40 text-center pb-32 opacity-30 text-[9px] uppercase tracking-[0.5em] font-bold">
          KarmaStars • Sincronización Estelar v3.2
        </footer>
      </div>

      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-2xl print:hidden">
        <div className="glass rounded-full px-4 py-2 border border-white/10 flex justify-between items-center shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)] overflow-x-auto">
          <TabButton active={state.activeTab === 'inicio'} onClick={() => setTab('inicio')} label="Inicio" icon="🏰" />
          <TabButton active={state.activeTab === 'registros'} onClick={() => setTab('registros')} label="Tú" icon="📜" />
          <TabButton active={state.activeTab === 'biblioteca'} onClick={() => setTab('biblioteca')} label="Biblioteca" icon="📚" />
          <TabButton active={state.activeTab === 'cosmos'} onClick={() => setTab('cosmos')} label="Jerarquía" icon="☸️" />
          <TabButton active={state.activeTab === 'diario'} onClick={() => setTab('diario')} label="Diario" icon="📖" badge={state.journal.length > 0 ? state.journal.length : undefined} />
        </div>
      </nav>

      <div className="fixed -top-40 -left-40 w-96 h-96 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="fixed -bottom-40 -right-40 w-96 h-96 bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none"></div>
    </div>
  );
};

const TabButton: React.FC<{ active: boolean; onClick: () => void; label: string; icon: string; badge?: number }> = ({ active, onClick, label, icon, badge }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center justify-center min-w-[64px] px-2 py-1 rounded-full transition-all relative ${active ? 'text-purple-400 bg-white/5' : 'text-slate-500 hover:text-slate-300'}`}
  >
    <span className={`text-xl mb-1 ${active ? 'scale-110' : ''} transition-transform`}>{icon}</span>
    <span className="text-[9px] uppercase tracking-widest font-bold whitespace-nowrap">{label}</span>
    {badge && (
      <span className="absolute top-1 right-2 bg-purple-600 text-white text-[8px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center shadow-lg">
        {badge}
      </span>
    )}
  </button>
);

export default App;
