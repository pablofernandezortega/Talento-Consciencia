import React, { useState } from 'react';
import { X, Sparkles, ArrowRight, BrainCircuit } from 'lucide-react';
import { runEvolutionaryDiagnosis } from '../services/geminiService';
import { DiagnosticResult } from '../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const DiagnosticModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DiagnosticResult | null>(null);

  if (!isOpen) return null;

  const handleAnalyze = async () => {
    if (!input.trim()) return;
    setLoading(true);
    const diagnosis = await runEvolutionaryDiagnosis(input);
    setResult(diagnosis);
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-purple/90 backdrop-blur-md animate-fade-in">
      <div className="bg-white w-full max-w-2xl shadow-2xl overflow-hidden relative border border-brand-gold/20">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-purple via-brand-gold to-brand-purple"></div>
        
        <button onClick={onClose} className="absolute top-6 right-6 text-gray-400 hover:text-brand-purple transition-colors">
          <X size={24} />
        </button>

        <div className="p-10">
          <div className="flex items-center gap-4 mb-8 border-b border-gray-100 pb-6">
            <div className="bg-brand-purple text-brand-gold p-3 rounded-sm">
              <BrainCircuit size={24} />
            </div>
            <div>
              <h3 className="text-2xl font-serif font-bold text-brand-purple">Diagnóstico Evolutivo</h3>
              <p className="text-xs uppercase tracking-widest text-gray-500">Inteligencia Artificial + Consciencia</p>
            </div>
          </div>

          {!result ? (
            <>
              <p className="text-brand-gray mb-6 leading-relaxed font-light text-lg">
                Cuéntanos brevemente tu situación actual. <br/>
                <span className="font-bold text-brand-purple block mt-2">¿Qué sientes que te bloquea profesionalmente hoy?</span>
              </p>
              
              <textarea
                className="w-full p-5 border border-gray-200 focus:border-brand-purple focus:ring-1 focus:ring-brand-purple outline-none min-h-[140px] mb-8 text-brand-gray bg-brand-white font-sans placeholder-gray-400 text-lg resize-none transition-all"
                placeholder="Ej: Tengo éxito en mi puesto, pero siento un vacío interno que no sé explicar. Me da miedo soltar la seguridad..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />

              <div className="flex justify-end">
                <button
                  onClick={handleAnalyze}
                  disabled={loading || !input.trim()}
                  className="bg-brand-purple text-white px-8 py-4 hover:bg-brand-purple/90 transition-all flex items-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-widest text-xs font-bold"
                >
                  {loading ? (
                    <>
                      <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></span>
                      Conectando...
                    </>
                  ) : (
                    <>
                      Revelar Nivel <Sparkles size={16} className="text-brand-gold" />
                    </>
                  )}
                </button>
              </div>
            </>
          ) : (
            <div className="animate-fade-in">
              <div className="bg-brand-purple/5 p-8 border-l-4 border-brand-gold mb-8">
                <p className="text-xs font-bold text-brand-purple uppercase tracking-widest mb-3">Tu Nivel Actual</p>
                <h4 className="text-4xl font-serif text-brand-purple mb-4">{result.level}</h4>
                <p className="text-brand-gray italic text-lg font-serif">"{result.insight}"</p>
              </div>
              
              <div className="mb-10">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">El camino sugerido</p>
                <p className="text-brand-gray leading-relaxed text-lg font-light">{result.recommendation}</p>
              </div>

              <div className="flex justify-end gap-6 items-center">
                <button onClick={() => setResult(null)} className="text-gray-400 hover:text-brand-purple px-4 py-2 text-sm uppercase tracking-widest font-bold">
                  Volver a preguntar
                </button>
                <a href="#contact" onClick={onClose} className="bg-brand-gold text-brand-purple px-8 py-4 hover:bg-brand-gold/80 flex items-center gap-3 font-bold uppercase tracking-widest text-xs transition-colors">
                  Profundizar <ArrowRight size={16} />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};