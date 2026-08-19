import type { Screen, Language } from '../types';
import { useTranslation } from '../locales';
import { careers } from '../data/careers';
import BottomNav from '../components/BottomNav';

interface Props {
  language: Language;
  selectedCareerId: string | null;
  savedCareerIds: string[];
  onNavigate: (s: Screen) => void;
  onSavePlan: () => void;
}

export default function Pathway({ language, selectedCareerId, savedCareerIds, onNavigate, onSavePlan }: Props) {
  const { t } = useTranslation(language);
  const career = selectedCareerId ? careers.find(c => c.id === selectedCareerId) : null;

  if (!career) {
    return (
      <div className="min-h-screen bg-[#EFF6FF] max-w-[430px] mx-auto pb-24 flex flex-col">
        <div className="bg-blue-600 px-5 pt-10 pb-6">
          <h1 className="text-2xl font-bold text-white font-display">{t.pathwayHeading}</h1>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 text-center">
          <div className="text-6xl mb-4">🗺️</div>
          <p className="text-slate-600 font-medium text-lg mb-2">{t.pathwayEmpty}</p>
          <p className="text-slate-400 text-sm mb-6">{language === 'ha' ? 'Bincika sana\'o\'i kuma zaɓi ɗaya don gina hanyarka.' : 'Explore careers and choose one to build your pathway.'}</p>
          <button
            onClick={() => onNavigate('careers')}
            className="bg-blue-600 text-white font-bold px-8 py-3 rounded-2xl shadow hover:bg-blue-700 transition-all font-display"
          >
            {t.browseCareersCta}
          </button>
        </div>
        <BottomNav current="pathway" onNavigate={onNavigate} language={language} />
      </div>
    );
  }

  const pathwaySteps = [
    {
      label: language === 'ha' ? 'Kana nan: Makarantar JSS' : 'You are here: JSS School',
      detail: language === 'ha' ? `Ajin Karatu — Gina Tushen Ka` : `Current class — Building your foundation`,
      icon: '📍',
      current: true,
    },
    {
      label: language === 'ha' ? 'Gina Tushen Darussa' : 'Build subject foundations',
      detail: career.subjects.slice(0, 3).join(' • '),
      icon: '📚',
    },
    {
      label: language === 'ha' ? 'SSS 1–3: Makarantar Sakandare' : 'SSS 1–3: Senior Secondary',
      detail: language === 'ha' ? 'Ci gaba da karatu a yankin da ya dace' : 'Continue in the relevant track',
      icon: '🏫',
    },
    {
      label: language === 'ha' ? 'Bincika Ƙwarewa' : 'Explore skills',
      detail: career.skills.slice(0, 3).join(' • '),
      icon: '⚡',
    },
    {
      label: language === 'ha' ? 'Ilimi/Horo Na Gaba' : 'Further education/training',
      detail: career.pathway[career.pathway.length - 2] || '',
      icon: '🎓',
    },
    {
      label: language === 'ha' ? 'Shirya Aikin Sana\'a' : 'Career preparation',
      detail: language === 'ha' ? 'Gina kwarewa da hanyar sadarwa' : 'Build experience and network',
      icon: '💼',
    },
    {
      label: language === 'ha' ? career.hausaName : career.name,
      detail: language === 'ha' ? '🌟 Nan gaba ka!' : '🌟 Your future career!',
      icon: career.emoji,
      final: true,
    },
  ];

  const nextSteps = [
    language === 'ha' ? `Ƙarfafa ${career.subjects[0]}` : `Strengthen ${career.subjects[0]}`,
    language === 'ha' ? `Bincika ${career.skills[0]}` : `Explore ${career.skills[0]}`,
    language === 'ha' ? 'Yi magana da malami game da wannan sana\'a' : 'Talk to a teacher about this career',
  ];

  return (
    <div className="min-h-screen bg-[#EFF6FF] max-w-[430px] mx-auto pb-24">
      <div className="bg-gradient-to-br from-blue-600 to-emerald-600 px-5 pt-10 pb-6">
        <h1 className="text-2xl font-bold text-white font-display">{t.pathwayHeading}</h1>
        <div className="flex items-center gap-3 mt-3">
          <span className="text-3xl">{career.emoji}</span>
          <div>
            <p className="text-white font-semibold text-lg">{language === 'ha' ? career.hausaName : career.name}</p>
            <span className="text-blue-100 text-xs">{career.category}</span>
          </div>
        </div>
      </div>

      <div className="px-5 py-5 flex flex-col gap-4">
        {/* Pathway steps */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="font-bold text-slate-800 font-display mb-5">
            {language === 'ha' ? '🗺️ Hanyar Sana\'arka' : '🗺️ SOFTWARE DEVELOPER PATHWAY'}
          </h2>
          <div className="relative">
            {pathwaySteps.map((step, i) => (
              <div key={i} className="flex gap-3 pb-5 last:pb-0">
                <div className="flex flex-col items-center">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center text-base flex-shrink-0 border-2 ${step.current ? 'bg-blue-600 border-blue-600 text-white' : step.final ? 'bg-green-500 border-green-500 text-white' : 'bg-white border-slate-200 text-slate-500'}`}>
                    {step.current ? '📍' : step.icon}
                  </div>
                  {i < pathwaySteps.length - 1 && (
                    <div className={`w-0.5 flex-1 mt-1 ${i === 0 ? 'bg-blue-400' : 'bg-slate-200'} min-h-[20px]`} />
                  )}
                </div>
                <div className="flex-1 pt-1.5">
                  <p className={`font-semibold text-sm leading-tight ${step.current ? 'text-blue-700' : step.final ? 'text-green-700' : 'text-slate-700'}`}>
                    {step.label}
                    {step.current && <span className="ml-2 bg-blue-100 text-blue-600 text-[10px] font-bold px-2 py-0.5 rounded-full">{t.youAreHere}</span>}
                  </p>
                  {step.detail && (
                    <p className="text-xs text-slate-500 mt-0.5 leading-snug">{step.detail}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Relevant subjects */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="font-bold text-slate-800 font-display mb-3">📚 {t.relevantSubjects}</h2>
          <div className="flex flex-wrap gap-2">
            {career.subjects.map(s => (
              <span key={s} className="bg-indigo-50 text-indigo-700 text-xs font-semibold px-3 py-1.5 rounded-full border border-indigo-100">{s}</span>
            ))}
          </div>
        </div>

        {/* Skills to explore */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="font-bold text-slate-800 font-display mb-3">⚡ {t.skillsToExplore}</h2>
          <div className="flex flex-wrap gap-2">
            {career.skills.map(s => (
              <span key={s} className="bg-orange-50 text-orange-700 text-xs font-semibold px-3 py-1.5 rounded-full border border-orange-100">{s}</span>
            ))}
          </div>
        </div>

        {/* Next steps */}
        <div className="bg-blue-50 rounded-2xl p-5 border border-blue-100">
          <h2 className="font-bold text-blue-800 font-display mb-3">🎯 {t.nextSteps}</h2>
          <ol className="flex flex-col gap-2">
            {nextSteps.map((step, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-blue-700">
                <span className="font-bold text-blue-400 flex-shrink-0">{i + 1}.</span>
                <span className="font-medium">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <button
          onClick={() => { onSavePlan(); onNavigate('plan'); }}
          className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl text-base shadow-lg hover:bg-blue-700 transition-all font-display"
        >
          ✅ {t.saveMyPlan}
        </button>

        <button
          onClick={() => onNavigate('plan')}
          className="w-full bg-white text-slate-600 font-semibold py-3 rounded-2xl border border-slate-200 hover:bg-slate-50 transition-all"
        >
          {language === 'ha' ? '📋 Duba Shirin Aikata' : '📋 View My Action Plan'}
        </button>
      </div>

      <BottomNav current="pathway" onNavigate={onNavigate} language={language} />
    </div>
  );
}
