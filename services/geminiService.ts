import { GoogleGenAI, Type } from "@google/genai";
import { DiagnosticResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
Eres un guía experto en la metodología 'Talento y Consciencia'. 
Tu objetivo no es dar motivación superficial, sino identificar el nivel de consciencia profesional del usuario.
La metodología tiene 5 niveles:
1. Despertar (Ver dónde te desconectaste).
2. Limpieza (Soltar condicionamientos).
3. Claridad (Reconectar con esencia).
4. Creación (Construir alineado).
5. Expansión (Escalar impacto).

Basado en la entrada del usuario (su situación actual y dolor principal), debes devolver un diagnóstico JSON estructurado.
Sé directo, profundo y empático. No uses jerga corporativa vacía.
`;

export const runEvolutionaryDiagnosis = async (userInput: string): Promise<DiagnosticResult> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Situación del usuario: ${userInput}`,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            level: { type: Type.STRING, description: "El nivel de los 5 (ej: Despertar, Limpieza, etc.) donde se encuentra el usuario." },
            insight: { type: Type.STRING, description: "Una frase profunda que explique por qué está ahí. Usa un tono revelador." },
            recommendation: { type: Type.STRING, description: "El paso inmediato sugerido según la metodología." }
          },
          required: ["level", "insight", "recommendation"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    return JSON.parse(text) as DiagnosticResult;

  } catch (error) {
    console.error("Error in diagnosis:", error);
    return {
      level: "Análisis Pendiente",
      insight: "Hubo una interferencia en la conexión. Tu consciencia está lista, pero nuestros sistemas necesitan un momento.",
      recommendation: "Intenta nuevamente o agenda una sesión directa."
    };
  }
};