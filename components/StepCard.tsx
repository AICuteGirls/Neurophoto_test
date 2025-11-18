import React from 'react';
import { Step } from '../types';
import { Copy } from 'lucide-react';

interface StepCardProps {
  step: Step;
}

export const StepCard: React.FC<StepCardProps> = ({ step }) => {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // Ideally show a toast here, but for simplicity keeping it minimal
  };

  return (
    <div className="group relative pl-8 md:pl-0">
      {/* Timeline line for mobile */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-indigo-500/50 to-transparent md:hidden" />
      
      <div className="md:flex gap-8 items-start">
        {/* Number/Icon Desktop */}
        <div className="hidden md:flex flex-col items-center gap-4 sticky top-24">
           <div className="w-12 h-12 rounded-full bg-slate-900 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shadow-[0_0_20px_rgba(99,102,241,0.15)] z-10 group-hover:scale-110 transition-transform duration-500">
             {step.icon}
           </div>
           <div className="w-px h-64 bg-gradient-to-b from-indigo-500/30 to-transparent" />
        </div>

        {/* Content Card */}
        <div className="flex-1 mb-16 relative">
          {/* Number Mobile */}
          <div className="absolute -left-[42px] top-0 w-8 h-8 rounded-full bg-slate-900 border border-indigo-500/50 flex items-center justify-center text-indigo-400 md:hidden z-10">
            <span className="text-xs font-bold">{step.id}</span>
          </div>

          <div className="p-6 md:p-8 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm hover:bg-white/[0.07] transition-colors duration-300">
            <h3 className="text-xl md:text-2xl font-serif text-indigo-100 mb-2">
              <span className="text-indigo-400 mr-2 font-sans text-sm tracking-widest uppercase opacity-70">Шаг {step.id}</span>
              <br />
              {step.title}
            </h3>
            
            <p className="text-slate-300 mb-6 font-light leading-relaxed border-l-2 border-indigo-500/50 pl-4">
              {step.description}
            </p>

            <div className="space-y-4 mb-6">
              {step.details.map((detail, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-2 shrink-0" />
                  <span className="text-slate-400 text-sm md:text-base" dangerouslySetInnerHTML={{ __html: detail }} />
                </div>
              ))}
            </div>

            {step.examplePrompt && (
              <div className="mt-6 bg-black/30 rounded-lg p-4 border border-indigo-500/20 relative group/prompt">
                 <div className="text-xs text-indigo-300 uppercase tracking-widest mb-2 flex justify-between items-center">
                    <span>Пример промпта</span>
                    <button 
                      onClick={() => copyToClipboard(step.examplePrompt!)}
                      className="text-slate-500 hover:text-white transition-colors"
                      title="Копировать"
                    >
                      <Copy size={14} />
                    </button>
                 </div>
                 <p className="font-mono text-xs md:text-sm text-slate-300 leading-relaxed opacity-80 italic">
                   "{step.examplePrompt}"
                 </p>
              </div>
            )}

            {step.tip && (
              <div className="mt-6 p-4 rounded-lg bg-gradient-to-r from-indigo-900/20 to-transparent border-t border-indigo-500/20">
                <p className="text-sm text-indigo-200">
                  <span className="font-bold text-indigo-400 uppercase text-xs tracking-wider mr-2">Совет:</span>
                  {step.tip}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};