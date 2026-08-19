import { useState } from 'react';
import type { StudentProfile, Language } from '../types';
import { useTranslation } from '../locales';

interface Props {
  language: Language;
  onComplete: (profile: StudentProfile) => void;
}

export default function Onboarding({ language, onComplete }: Props) {
  const { t } = useTranslation(language);
  const [name, setName] = useState('');
  const [age, setAge] = useState(13);
  const [cls, setCls] = useState<'JSS 1' | 'JSS 2' | 'JSS 3'>('JSS 2');
  const [school, setSchool] = useState('');

  const handleSubmit = () => {
    if (!name.trim()) return;
    onComplete({ name: name.trim(), age, class: cls, school: school.trim() || undefined });
  };

  const classes: Array<'JSS 1' | 'JSS 2' | 'JSS 3'> = ['JSS 1', 'JSS 2', 'JSS 3'];

  return (
    <div className="min-h-screen bg-[#EFF6FF] max-w-[430px] mx-auto px-6 py-10 flex flex-col">
      <div className="mb-8">
        <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-xl mb-4">👋</div>
        <h1 className="text-2xl font-bold text-slate-800 font-display">{t.onboardingHeading}</h1>
        <p className="text-slate-500 text-sm mt-1">
          {language === 'ha' ? 'Ba za mu raba bayananku ba.' : 'Only your name and class are needed. Your data stays private.'}
        </p>
      </div>

      <div className="flex flex-col gap-5 flex-1">
        {/* Name */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2" htmlFor="name">{t.nameLabel}</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder={t.namePlaceholder}
            className="w-full border-2 border-slate-200 rounded-xl px-4 py-3.5 text-slate-800 text-base focus:outline-none focus:border-blue-500 bg-white"
          />
        </div>

        {/* Age */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">{t.ageLabel}</label>
          <div className="flex items-center gap-4 bg-white border-2 border-slate-200 rounded-xl px-4 py-3 w-fit">
            <button
              onClick={() => setAge(a => Math.max(10, a - 1))}
              className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 flex items-center justify-center font-bold text-slate-600 transition-colors"
              aria-label="Decrease age"
            >−</button>
            <span className="text-2xl font-bold text-slate-800 w-8 text-center">{age}</span>
            <button
              onClick={() => setAge(a => Math.min(18, a + 1))}
              className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 flex items-center justify-center font-bold text-slate-600 transition-colors"
              aria-label="Increase age"
            >+</button>
          </div>
        </div>

        {/* Class */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">{t.classLabel}</label>
          <div className="flex gap-2">
            {classes.map(c => (
              <button
                key={c}
                onClick={() => setCls(c)}
                className={`flex-1 py-3.5 rounded-xl font-bold text-sm border-2 transition-all ${cls === c ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-slate-200 text-slate-700 hover:border-blue-300'}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* School - optional */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2" htmlFor="school">
            {t.schoolLabel}
          </label>
          <input
            id="school"
            type="text"
            value={school}
            onChange={e => setSchool(e.target.value)}
            placeholder={t.schoolPlaceholder}
            className="w-full border-2 border-slate-200 rounded-xl px-4 py-3.5 text-slate-800 text-base focus:outline-none focus:border-blue-500 bg-white"
          />
        </div>

        {/* Demo shortcut */}
        <button
          onClick={() => { setName('Aisha'); setAge(13); setCls('JSS 2'); setSchool('GSS Jalingo'); }}
          className="text-xs text-blue-500 underline self-start"
        >
          {language === 'ha' ? '⚡ Loda bayanin demo (Aisha)' : '⚡ Load demo profile (Aisha)'}
        </button>
      </div>

      <button
        onClick={handleSubmit}
        disabled={!name.trim()}
        className="mt-8 w-full bg-blue-600 text-white font-bold py-4 rounded-2xl text-lg shadow-lg hover:bg-blue-700 transition-all disabled:opacity-40 disabled:cursor-not-allowed font-display"
      >
        {t.continueBtn} →
      </button>
    </div>
  );
}
