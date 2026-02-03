
export type ExplorationIntent = 'proposito' | 'relaciones' | 'bloqueos' | 'dones' | 'origen_estelar';
export type AppTab = 'inicio' | 'registros' | 'biblioteca' | 'cosmos' | 'diario';

export interface BirthData {
  name: string;
  birthDate: string;
  birthTime: string;
  birthPlace: string;
  intent: ExplorationIntent;
}

export interface FamousSoul {
  id: string;
  name: string;
  description: string;
  birthData: BirthData;
  category: 'ciencia' | 'arte' | 'espiritualidad' | 'liderazgo';
  avatar: string;
}

export interface PastLifeReading {
  id: string;
  timestamp: number;
  archetype: string;
  era: string;
  location: string;
  story: string;
  karmicGift: string;
  karmicChallenge: string;
  southNodePosition: string;
  soulMission: string;
  currentDharma: string;
  akashicOrigin: string;
  soulRay: {
    number: number;
    name: string;
    description: string;
    color: string;
  };
  masterGuide: {
    name: string;
    chohan: string;
    message: string;
  };
  esotericRuler: {
    planet: string;
    message: string;
  };
  practices: {
    title: string;
    description: string;
    type: 'meditacion' | 'ritual' | 'ejercicio';
  }[];
  astrologicalContext: {
    planet: string;
    sign: string;
    house: string;
    meaning: string;
  }[];
}

export interface AppState {
  activeTab: AppTab;
  step: 'input' | 'loading' | 'result';
  birthData: BirthData | null;
  reading: PastLifeReading | null;
  error: string | null;
  journal: PastLifeReading[];
}
