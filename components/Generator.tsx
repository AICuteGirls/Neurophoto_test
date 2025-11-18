import React, { useState } from 'react';
import { Loader2, Wand2, Image as ImageIcon, Download, AlertCircle } from 'lucide-react';
import { generateNeuroImage, AspectRatio } from '../services/genai';

export const Generator: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('1:1');
  const [isLoading, setIsLoading] = useState(false);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setIsLoading(true);
    setError(null);
    setResultImage(null);

    try {
      const result = await generateNeuroImage(prompt, aspectRatio);
      if (result.error) {
        setError(result.error);
      } else {
        setResultImage(result.imageUrl);
      }
    } catch (e) {
      setError("Непредвиденная ошибка системы.");
    } finally {
      setIsLoading(false);
    }
  };

  const ratios: { value: AspectRatio; label: string }[] = [
    { value: '1:1', label: 'Квадрат (1:1)' },
    { value: '3:4', label: 'Портрет (3:4)' },
    { value: '4:3', label: 'Пейзаж (4:3)' },
    { value: '9:16', label: 'Stories (9:16)' },
    { value: '16:9', label: 'Кино (16:9)' },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto my-16 p-1 rounded-2xl bg-gradient-to-br from-indigo-500/30 via-purple-500/30 to-pink-500/30 shadow-2xl backdrop-blur-sm">
      <div className="bg-slate-950/90 rounded-xl p-6 md:p-8 border border-white/10">
        
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-indigo-500/20 rounded-full text-indigo-400">
            <Wand2 size={24} />
          </div>
          <div>
            <h3 className="text-2xl font-serif text-white font-medium">Нейро-Лаборатория</h3>
            <p className="text-slate-400 text-sm">Попробуйте создать магию прямо сейчас (Imagen 4.0)</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Prompt Input */}
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-slate-500 font-semibold ml-1">
              Ваш промпт
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Например: A futuristic city floating in the clouds, golden hour lighting, cyberpunk aesthetics..."
              className="w-full bg-slate-900/50 border border-white/10 rounded-lg p-4 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all min-h-[120px] resize-none font-light"
            />
          </div>

          {/* Aspect Ratio Selector */}
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-slate-500 font-semibold ml-1">
              Формат кадра
            </label>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
              {ratios.map((r) => (
                <button
                  key={r.value}
                  onClick={() => setAspectRatio(r.value)}
                  className={`px-3 py-2 rounded-lg text-sm border transition-all duration-300 ${
                    aspectRatio === r.value
                      ? 'bg-indigo-600/20 border-indigo-500 text-indigo-200 shadow-[0_0_15px_rgba(99,102,241,0.3)]'
                      : 'bg-slate-900/50 border-white/5 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          {/* Generate Button */}
          <button
            onClick={handleGenerate}
            disabled={isLoading || !prompt.trim()}
            className="w-full py-4 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium tracking-wide shadow-lg hover:shadow-indigo-500/25 hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex justify-center items-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                <span>Творим магию...</span>
              </>
            ) : (
              <>
                <Wand2 size={20} />
                <span>Сгенерировать изображение</span>
              </>
            )}
          </button>

          {/* Error State */}
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 flex items-start gap-3 text-red-200 text-sm">
              <AlertCircle className="shrink-0 mt-0.5" size={16} />
              <p>{error}</p>
            </div>
          )}

          {/* Result Display */}
          {resultImage && (
            <div className="mt-8 animate-fade-in">
              <div className="relative group rounded-lg overflow-hidden border border-white/10 shadow-2xl">
                <img 
                  src={resultImage} 
                  alt="Generated Art" 
                  className="w-full h-auto object-contain max-h-[600px] bg-black/50"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-6">
                  <a 
                    href={resultImage} 
                    download="neuro-art.jpg"
                    className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white px-6 py-3 rounded-full transition-all transform translate-y-4 group-hover:translate-y-0"
                  >
                    <Download size={18} />
                    <span>Скачать оригинал</span>
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
