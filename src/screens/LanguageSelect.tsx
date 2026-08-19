import type { Language } from '../types';

interface Props {
  selected: Language;
  onSelect: (lang: Language) => void;
  onContinue: () => void;
}

export default function LanguageSelect({ selected, onSelect, onContinue }: Props) {
  return (
    <div className="min-h-screen bg-[#EFF6FF] flex flex-col max-w-[430px] mx-auto">
      <div className="flex-1 flex flex-col justify-center px-6 py-12">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-blue-600 mb-4">
            <span className="text-2xl font-black text-white font-display">H</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-800 font-display">HIMA</h1>
        </div>

        <h2 className="text-xl font-bold text-slate-800 text-center mb-2 font-display">
          How would you like to use HIMA?
        </h2>
        <p className="text-slate-500 text-center text-sm mb-8">Zabi yaren da kake so:</p>

        {/* Hausa option - featured */}
        <button
          onClick={() => onSelect('ha')}
          className={`w-full mb-3 p-5 rounded-2xl border-2 text-left transition-all ${selected === 'ha' ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-200 bg-white text-slate-800 hover:border-blue-300'}`}
        >
          <div className="flex items-center gap-3">
            <span className="text-3xl">🇳🇬</span>
            <div className="flex-1">
              <div className={`font-bold text-lg font-display ${selected === 'ha' ? 'text-white' : 'text-slate-800'}`}>
                Hausa
                <span className="ml-2 text-xs font-normal px-2 py-0.5 rounded-full bg-white/20 border border-white/30 align-middle">
                  A shawarce
                </span>
              </div>
              <div className={`text-sm mt-0.5 ${selected === 'ha' ? 'text-blue-100' : 'text-slate-500'}`}>
                Wanda aka fi ba da shawarar amfani da shi
              </div>
            </div>
            {selected === 'ha' && <span className="text-xl">✓</span>}
          </div>
        </button>

        {/* English option */}
        <button
          onClick={() => onSelect('en')}
          className={`w-full mb-8 p-5 rounded-2xl border-2 text-left transition-all ${selected === 'en' ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-200 bg-white text-slate-800 hover:border-blue-300'}`}
        >
          <div className="flex items-center gap-3">
            <span className="text-3xl">🌐</span>
            <div className="flex-1">
              <div className={`font-bold text-lg font-display ${selected === 'en' ? 'text-white' : 'text-slate-800'}`}>English</div>
              <div className={`text-sm mt-0.5 ${selected === 'en' ? 'text-blue-100' : 'text-slate-500'}`}>Standard English version</div>
            </div>
            {selected === 'en' && <span className="text-xl">✓</span>}
          </div>
        </button>

        <div className="text-center text-xs text-slate-400 mb-6">
          More languages coming soon: Yoruba • Igbo • Fulfulde
        </div>

        <button
          onClick={onContinue}
          className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl text-lg shadow-lg hover:bg-blue-700 transition-all font-display"
        >
          Continue / Tafi →
        </button>
      </div>
    </div>
  );
}
