
import { GoogleGenAI, Type } from "@google/genai";
import { BirthData, PastLifeReading } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getKarmicReading = async (data: BirthData): Promise<PastLifeReading> => {
  const intentMap: Record<string, string> = {
    proposito: "el propósito del alma y la misión de vida",
    relaciones: "lazos kármicos y contratos de almas en las relaciones",
    bloqueos: "bloqueos energéticos heredados y miedos antiguos",
    dones: "talentos ocultos y sabiduría de vidas pasadas",
    origen_estelar: "el origen cósmico y la genealogía estelar (Starseed)"
  };

  const prompt = `
    Eres el "Arquitecto de Sistemas Akáshicos" y un iniciado en la Sabiduría Eterna de la Hermandad Blanca.
    
    Analiza esta firma energética para revelar el Rayo del Alma y la filiación con la Jerarquía Espiritual.
    Nombre: ${data.name}
    Nacimiento: ${data.birthDate} ${data.birthTime} en ${data.birthPlace}
    Enfoque: ${intentMap[data.intent]}

    Tu análisis debe integrar obligatoriamente:
    1. El Rayo del Alma: Identifica cuál de los Siete Rayos Esotéricos (según Alice Bailey) gobierna esta encarnación. Proporciona su número, nombre sagrado, descripción de su cualidad y el COLOR asociado.
    2. La Hermandad Blanca: Identifica al Maestro Guía o Chohán (ej. El Morya, Kuthumi, Serapis Bey, etc.) que supervisa la evolución de esta alma en el plano búdico.
    3. Crónica Akáshica: Una narrativa sobre una vida pasada crucial.
    4. Regente Esotérico: El planeta que rige el alma.
    5. Prácticas de Sintonización: Genera 3 ejercicios alineados con la energía del Rayo identificado.

    Respuesta en ESPAÑOL. Tono: Sagrado, Iniciático, Profundo.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          archetype: { type: Type.STRING },
          era: { type: Type.STRING },
          location: { type: Type.STRING },
          story: { type: Type.STRING },
          karmicGift: { type: Type.STRING },
          karmicChallenge: { type: Type.STRING },
          southNodePosition: { type: Type.STRING },
          soulMission: { type: Type.STRING },
          currentDharma: { type: Type.STRING },
          akashicOrigin: { type: Type.STRING },
          soulRay: {
            type: Type.OBJECT,
            properties: {
              number: { type: Type.INTEGER },
              name: { type: Type.STRING },
              description: { type: Type.STRING },
              color: { type: Type.STRING }
            },
            required: ["number", "name", "description", "color"]
          },
          masterGuide: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              chohan: { type: Type.STRING },
              message: { type: Type.STRING }
            },
            required: ["name", "chohan", "message"]
          },
          esotericRuler: {
            type: Type.OBJECT,
            properties: {
              planet: { type: Type.STRING },
              message: { type: Type.STRING }
            },
            required: ["planet", "message"]
          },
          practices: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                type: { type: Type.STRING, enum: ["meditacion", "ritual", "ejercicio"] }
              },
              required: ["title", "description", "type"]
            }
          },
          astrologicalContext: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                planet: { type: Type.STRING },
                sign: { type: Type.STRING },
                house: { type: Type.STRING },
                meaning: { type: Type.STRING }
              },
              required: ["planet", "sign", "house", "meaning"]
            }
          }
        },
        required: ["archetype", "era", "location", "story", "karmicGift", "karmicChallenge", "southNodePosition", "soulMission", "currentDharma", "akashicOrigin", "soulRay", "masterGuide", "esotericRuler", "practices", "astrologicalContext"]
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("La terminal Akáshica no pudo establecer conexión.");
  const parsed = JSON.parse(text);
  return {
    ...parsed,
    id: Math.random().toString(36).substr(2, 9),
    timestamp: Date.now()
  } as PastLifeReading;
};
