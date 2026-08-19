import type { AccessibilityPrefs, Language } from '../types';
import { useTranslation } from '../locales';

interface Props {
  prefs: AccessibilityPrefs;
  language: Language;
  onChange: (prefs: AccessibilityPrefs) => void;
  onContinue: () => void;
}

export default function Accessibility({ prefs, language, onChange, onContinue }: Props) {
  const { t } = useTranslation(language);

  const toggle = (key: keyof AccessibilityPrefs) => {
    if (key === 'captions' || key === 'screenReader' || key === 'highContrast' || key === 'voiceInstructions' || key === 'largerText') {
      onChange({ ...prefs, [key]: !prefs[key] });
    }
  };

  const options = [
    { key: 'largerText' as const, emoji: '🔍', label: t.largerText, desc: language === 'ha' ? 'Haruffa mafi girma' : 'Larger, easier to read text' },
    { key: 'voiceInstructions' as const, emoji: '🔊', label: t.voiceInstructions, desc: language === 'ha' ? 'Saurara umarni' : 'Listen to instructions' },
    { key: 'highContrast' as const, emoji: '🌗', label: t.highContrast, desc: language === 'ha' ? 'Bambanci mafi yawa' : 'Higher contrast colours' },
    { key: 'screenReader' as const, emoji: '⚡', label: t.screenReaderSupport, desc: language === 'ha' ? 'Goyon bayan mai karanta allon' : 'Optimised for screen readers' },
    { key: 'captions' as const, emoji: '💬', label: t.captions, desc: language === 'ha' ? 'Rubutun lafazi' : 'Text captions for audio' },
  ];

  return (
    <div className="min-h-screen bg-[#EFF6FF] flex flex-col max-w-[430px] mx-auto px-6 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800 font-display mb-2">{t.accessibilityHeading}</h1>
        <p className="text-slate-500 text-sm leading-relaxed">{t.accessibilitySubtext}</p>
      </div>

      <div className="flex flex-col gap-3 flex-1">
        {options.map(opt => {
          const checked = prefs[opt.key];
          return (
            <button
              key={opt.key}
              onClick={() => toggle(opt.key)}
              aria-pressed={checked}
              className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 text-left transition-all ${checked ? 'border-blue-600 bg-blue-50' : 'border-slate-200 bg-white hover:border-blue-200'}`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0 ${checked ? 'bg-blue-600' : 'bg-slate-100'}`}>
                <span>{opt.emoji}</span>
              </div>
              <div className="flex-1">
                <p className={`font-semibold ${checked ? 'text-blue-700' : 'text-slate-700'}`}>{opt.label}</p>
                <p className="text-xs text-slate-500 mt-0.5">{opt.desc}</p>
              </div>
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${checked ? 'bg-blue-600 border-blue-600' : 'border-slate-300'}`}>
                {checked && <span className="text-white text-xs font-bold">✓</span>}
              </div>
            </button>
          );
        })}

        {/* Standard mode note */}
        <p className="text-center text-xs text-slate-400 mt-2">
          {language === 'ha' ? 'Ba ka zaɓa ba? Za ka sami yanayin yau da kullum.' : 'Not selecting anything gives you the standard mode.'}
        </p>
      </div>

      <button
        onClick={onContinue}
        className="mt-6 w-full bg-blue-600 text-white font-bold py-4 rounded-2xl text-lg shadow-lg hover:bg-blue-700 transition-all font-display"
      >
        {t.saveAndContinue}
      </button>
    </div>
  );
}
