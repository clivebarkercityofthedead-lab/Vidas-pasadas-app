
import React, { useState, useEffect } from 'react';

const messages = [
  "Consultando las crónicas Akáshicas...",
  "Alineando el Nodo Sur con tu presente...",
  "Decodificando memorias estelares...",
  "Observando las mareas del tiempo...",
  "Escuchando el susurro de Saturno...",
  "Buscando tu rastro en vidas olvidadas..."
];

const LoadingScreen: React.FC = () => {
  const [msgIdx, setMsgIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setMsgIdx(prev => (prev + 1) % messages.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-8">
      <div className="relative">
        <div className="w-24 h-24 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin"></div>
        <div className="absolute top-0 left-0 w-24 h-24 border-4 border-transparent border-b-indigo-500 rounded-full animate-pulse"></div>
      </div>
      <div className="text-center space-y-2">
        <p className="text-purple-300 font-mystical animate-pulse text-xl tracking-widest">
          {messages[msgIdx]}
        </p>
        <p className="text-slate-500 text-xs uppercase tracking-[0.2em]">Cargando energía cósmica</p>
      </div>
    </div>
  );
};

export default LoadingScreen;
