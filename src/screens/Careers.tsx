import { useState } from 'react';
import type { Screen, Language, AssessmentResults } from '../types';
import { useTranslation } from '../locales';
import { careers, matchCareerScore, getMatchLabel, categoryColors } from '../data/careers';
import BottomNav from '../components/BottomNav';

interface Props {
  language: Language;
  results: AssessmentResults | null;
  savedCareerIds: string[];
  onSelectCareer: (id: string) => void;
  onNavigate: (s: Screen) => void;
  onToggleSave: (id: string) => void;
}

const categories = ['All', 'Technology', 'Health', 'Engineering', 'Agriculture', 'Creative Arts', 'Business', 'Education', 'Environment', 'Social'];

const matchBadge = {
  strong: { label: { en: 'Strong match', ha: 'Daidai ƙwarai' }, color: 'bg-green-100 text-green-700 border-green-200' },
  good: { label: { en: 'Good match', ha: 'Dacewa mai kyau' }, color: 'bg-blue-100 text-blue-700 border-blue-200' },
  explore: { label: { en: 'Worth exploring', ha: 'Cancanta bincikawa' }, color: 'bg-slate-100 text-slate-600 border-slate-200' },
};

export default function Careers({ language, results, savedCareerIds, onSelectCareer, onNavigate, onToggleSave }: Props) {
  const { t } = useTranslation(language);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [showSaved, setShowSaved] = useState(false);

  const filtered = careers.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === 'All' || c.category === activeCategory;
    const matchesSaved = !showSaved || savedCareerIds.includes(c.id);
    return matchesSearch && matchesCategory && matchesSaved;
  });

  // Sort by match score if we have results
  const sorted = results
    ? [...filtered].sort((a, b) => matchCareerScore(b, results.topInterests, results.topTraits) - matchCareerScore(a, results.topInterests, results.topTraits))
    : filtered;

  return (
    <div className="min-h-screen bg-[#EFF6FF] max-w-[430px] mx-auto pb-24">
      {/* Header */}
      <div className="bg-blue-600 px-5 pt-10 pb-4">
        <h1 className="text-2xl font-bold text-white font-display mb-3">{t.careersHeading}</h1>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">🔍</span>
          <input
            type="search"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder={t.searchCareers}
            className="w-full pl-9 pr-4 py-3 rounded-xl bg-white text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
        </div>
      </div>

      {/* Category tabs */}
      <div className="bg-white border-b border-slate-100 overflow-x-auto">
        <div className="flex gap-1 px-3 py-2 min-w-max">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${activeCategory === cat ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
            >
              {cat}
            </button>
          ))}
          <button
            onClick={() => setShowSaved(s => !s)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${showSaved ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
          >
            ⭐ {t.savedCareers} {savedCareerIds.length > 0 ? `(${savedCareerIds.length})` : ''}
          </button>
        </div>
      </div>

      {/* Career list */}
      <div className="px-4 py-4 flex flex-col gap-3">
        {showSaved && savedCareerIds.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">⭐</div>
            <p className="text-slate-600 font-medium mb-4">{t.noSavedCareers}</p>
            <button onClick={() => setShowSaved(false)} className="text-blue-600 font-semibold underline">{t.noSavedCareersAction}</button>
          </div>
        ) : sorted.length === 0 ? (
          <div className="text-center py-16 text-slate-400">
            <div className="text-4xl mb-3">🔭</div>
            <p>{language === 'ha' ? 'Ba a sami sana\'a ba.' : 'No careers found.'}</p>
          </div>
        ) : (
          sorted.map(career => {
            const score = results ? matchCareerScore(career, results.topInterests, results.topTraits) : 0;
            const matchType = results ? getMatchLabel(score) : 'explore';
            const badge = matchBadge[matchType];
            const isSaved = savedCareerIds.includes(career.id);
            const catColor = categoryColors[career.category] || 'bg-slate-100 text-slate-600';

            return (
              <div key={career.id} className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 hima-card">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                    {career.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-bold text-slate-800 font-display text-sm leading-tight">
                          {language === 'ha' ? career.hausaName : career.name}
                        </h3>
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full mt-1 inline-block ${catColor}`}>
                          {career.category}
                        </span>
                      </div>
                      {results && (
                        <span className={`flex-shrink-0 text-[10px] font-bold px-2 py-1 rounded-full border ${badge.color}`}>
                          {language === 'ha' ? badge.label.ha : badge.label.en}
                        </span>
                      )}
                    </div>
                    <p className="text-slate-500 text-xs mt-1.5 leading-snug">
                      {language === 'ha' ? career.hausaDescription : career.description}
                    </p>
                  </div>
                </div>

                <div className="flex gap-2 mt-3">
                  <button
                    onClick={() => { onSelectCareer(career.id); onNavigate('career-detail'); }}
                    className="flex-1 bg-blue-600 text-white text-sm font-semibold py-2.5 rounded-xl hover:bg-blue-700 transition-colors"
                  >
                    {t.learnMore}
                  </button>
                  <button
                    onClick={() => onToggleSave(career.id)}
                    className={`px-4 py-2.5 rounded-xl text-sm font-semibold border-2 transition-all ${isSaved ? 'bg-orange-50 border-orange-300 text-orange-600' : 'bg-white border-slate-200 text-slate-500 hover:border-blue-300'}`}
                  >
                    {isSaved ? '⭐' : '☆'}
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      <BottomNav current="careers" onNavigate={onNavigate} language={language} />
    </div>
  );
}
