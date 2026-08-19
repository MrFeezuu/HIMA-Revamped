import type { Screen, Language } from '../types';
import { useTranslation } from '../locales';
import { careers, categoryColors } from '../data/careers';
import BottomNav from '../components/BottomNav';

interface Props {
  language: Language;
  careerId: string;
  savedCareerIds: string[];
  onToggleSave: (id: string) => void;
  onBuildPathway: (careerId: string) => void;
  onNavigate: (s: Screen) => void;
  onSelectCareer: (id: string) => void;
}

export default function CareerDetail({ language, careerId, savedCareerIds, onToggleSave, onBuildPathway, onNavigate, onSelectCareer }: Props) {
  const { t } = useTranslation(language);
  const career = careers.find(c => c.id === careerId);

  if (!career) {
    return (
      <div className="min-h-screen bg-[#EFF6FF] flex items-center justify-center">
        <p className="text-slate-500">{language === 'ha' ? 'Ba a sami sana\'a ba.' : 'Career not found.'}</p>
      </div>
    );
  }

  const isSaved = savedCareerIds.includes(career.id);
  const catColor = categoryColors[career.category] || 'bg-slate-100 text-slate-600';

  const related = career.relatedCareers
    .map(id => careers.find(c => c.id === id))
    .filter(Boolean)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-[#EFF6FF] max-w-[430px] mx-auto pb-24">
      {/* Hero */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-700 px-5 pt-10 pb-6">
        <button onClick={() => onNavigate('careers')} className="text-blue-200 text-sm font-medium mb-4 flex items-center gap-1 hover:text-white">
          {t.back}
        </button>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-4xl">
            {career.emoji}
          </div>
          <div>
            <span className={`text-xs font-bold px-2 py-1 rounded-full ${catColor}`}>{career.category}</span>
            <h1 className="text-xl font-bold text-white font-display mt-1">
              {language === 'ha' ? career.hausaName : career.name}
            </h1>
          </div>
        </div>

        <p className="text-blue-100 text-sm mt-3 leading-relaxed">
          {language === 'ha' ? career.hausaDescription : career.description}
        </p>

        <div className="flex gap-2 mt-4">
          <button
            onClick={() => onBuildPathway(career.id)}
            className="flex-1 bg-white text-blue-700 font-bold py-3 rounded-xl text-sm hover:bg-blue-50 transition-colors font-display"
          >
            🗺️ {t.buildMyPathway}
          </button>
          <button
            onClick={() => onToggleSave(career.id)}
            className={`px-5 py-3 rounded-xl font-semibold text-sm border-2 transition-all ${isSaved ? 'bg-orange-500 border-orange-500 text-white' : 'bg-white/20 border-white/40 text-white hover:bg-white/30'}`}
          >
            {isSaved ? '⭐' : '☆'}
          </button>
        </div>
      </div>

      <div className="px-5 py-5 flex flex-col gap-4">
        {/* What they do */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="font-bold text-slate-800 font-display mb-2">🎯 {t.whatTheyDo}</h2>
          <p className="text-slate-600 text-sm leading-relaxed">{career.whatTheyDo}</p>
        </div>

        {/* Why you may enjoy */}
        <div className="bg-blue-50 rounded-2xl p-5 border border-blue-100">
          <h2 className="font-bold text-blue-800 font-display mb-2">💡 {t.whyYouMayEnjoy}</h2>
          <p className="text-blue-700 text-sm leading-relaxed">{career.whyEnjoy}</p>
        </div>

        {/* Nigerian context */}
        <div className="bg-green-50 rounded-2xl p-4 border border-green-100">
          <p className="text-green-800 text-xs leading-relaxed">
            <span className="font-bold">🇳🇬 Nigeria context: </span>{career.nigeriaCTX}
          </p>
        </div>

        {/* Subjects */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="font-bold text-slate-800 font-display mb-3">📚 {t.usefulSubjects}</h2>
          <div className="flex flex-wrap gap-2">
            {career.subjects.map(s => (
              <span key={s} className="bg-indigo-50 text-indigo-700 text-xs font-semibold px-3 py-1.5 rounded-full border border-indigo-100">{s}</span>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="font-bold text-slate-800 font-display mb-3">⚡ {t.skillsToDevelop}</h2>
          <div className="flex flex-wrap gap-2">
            {career.skills.map(s => (
              <span key={s} className="bg-orange-50 text-orange-700 text-xs font-semibold px-3 py-1.5 rounded-full border border-orange-100">{s}</span>
            ))}
          </div>
        </div>

        {/* Pathway */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="font-bold text-slate-800 font-display mb-3">🗺️ {t.educationPathway}</h2>
          <div className="relative">
            {career.pathway.map((step, i) => (
              <div key={i} className="flex gap-3 pb-4 last:pb-0">
                <div className="flex flex-col items-center">
                  <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                    {i + 1}
                  </div>
                  {i < career.pathway.length - 1 && <div className="w-0.5 flex-1 bg-blue-200 mt-1" />}
                </div>
                <p className="text-sm text-slate-700 leading-snug pt-1">{step}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Related careers */}
        {related.length > 0 && (
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <h2 className="font-bold text-slate-800 font-display mb-3">🔗 {t.relatedCareers}</h2>
            <div className="flex flex-col gap-2">
              {related.map(rc => rc && (
                <button
                  key={rc.id}
                  onClick={() => { onSelectCareer(rc.id); }}
                  className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 hover:bg-blue-50 transition-colors text-left"
                >
                  <span className="text-xl">{rc.emoji}</span>
                  <div>
                    <p className="text-sm font-semibold text-slate-700">{language === 'ha' ? rc.hausaName : rc.name}</p>
                    <p className="text-xs text-slate-500">{rc.category}</p>
                  </div>
                  <span className="ml-auto text-slate-400">→</span>
                </button>
              ))}
            </div>
          </div>
        )}

        <button
          onClick={() => onBuildPathway(career.id)}
          className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl text-base shadow-lg hover:bg-blue-700 transition-all font-display"
        >
          🗺️ {t.buildMyPathway}
        </button>
      </div>

      <BottomNav current="career-detail" onNavigate={onNavigate} language={language} />
    </div>
  );
}
