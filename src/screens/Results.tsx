import type { Screen, Language, AssessmentResults } from '../types';
import { useTranslation } from '../locales';
import BottomNav from '../components/BottomNav';

interface Props {
  language: Language;
  results: AssessmentResults;
  onNavigate: (s: Screen) => void;
}

const traitEmojis: Record<string, string> = {
  ProblemSolving: '🧩',
  Creativity: '🎨',
  Communication: '🗣️',
  Empathy: '🤝',
  Leadership: '👑',
  Persistence: '🔥',
  Curiosity: '🔍',
  Organisation: '📋',
  Collaboration: '🤜',
};

const traitLabels: Record<string, { en: string; ha: string }> = {
  ProblemSolving: { en: 'Problem Solving', ha: 'Warware Matsaloli' },
  Communication: { en: 'Communication', ha: 'Sadarwa' },
  Empathy: { en: 'Helping Others', ha: 'Taimakon Mutane da Al\'umma' },
  Leadership: { en: 'Leadership', ha: 'Jagoranci' },
  Persistence: { en: 'Persistence', ha: 'Tsauri' },
  Curiosity: { en: 'Curiosity & Learning', ha: 'Ƙyamar Sani' },
  Organisation: { en: 'Organisation', ha: 'Tsari' },
  Collaboration: { en: 'Teamwork', ha: 'Haɗin Kai' },
};

const interestLabels: Record<string, { en: string; ha: string; emoji: string }> = {
  Technology: { en: 'Technology', ha: 'Fasaha', emoji: '💻' },
  Health: { en: 'Health & Medicine', ha: 'Kimiyya da Kiwon Lafiya', emoji: '🏥' },
  Science: { en: 'Science', ha: 'Kimiyya', emoji: '🔬' },
  Agriculture: { en: 'Agriculture', ha: 'Noma da Kiyo da Muhalli', emoji: '🌾' },
  CreativeArts: { en: 'Creative Arts', ha: 'Fasahar Ƙirƙira', emoji: '🎨' },
  Business: { en: 'Business', ha: 'Kasuwanci', emoji: '💼' },
  Education: { en: 'Education', ha: 'Ilimi', emoji: '📚' },
  Social: { en: 'Public Service', ha: 'Hidimar Al\'umma', emoji: '🤝' },
  Engineering: { en: 'Engineering', ha: 'Injiniya', emoji: '🏗️' },
  Environment: { en: 'Environment', ha: 'Muhalli', emoji: '🌿' },
};

export default function Results({ language, results, onNavigate }: Props) {
  const { t } = useTranslation(language);

  const maxTraitScore = Math.max(...Object.values(results.traits), 1);
  const maxInterestScore = Math.max(...Object.values(results.interests), 1);

  const topTraitsDisplay = results.topTraits.slice(0, 3);
  const topInterestsDisplay = results.topInterests.slice(0, 3);

  return (
    <div className="min-h-screen bg-[#EFF6FF] max-w-[430px] mx-auto pb-24">
      {/* Celebration header */}
      <div className="bg-gradient-to-br from-blue-600 to-violet-600 px-6 pt-10 pb-8 text-center text-white">
        <div className="text-5xl mb-3">🎉</div>
        <div className="bg-white/20 rounded-2xl px-4 py-2 text-sm font-semibold mb-4">
          {language === 'ha' ? 'Ka Gano Wani Abu!' : 'You Discovered Something!'}
        </div>
        <h1 className="text-2xl font-bold font-display">{t.resultsHeading}</h1>
      </div>

      <div className="px-5 py-5 flex flex-col gap-5">
        {/* Strengths */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="font-bold text-slate-800 font-display mb-4">{t.strongestAreas}</h2>
          <div className="flex flex-col gap-3">
            {topTraitsDisplay.map((trait, i) => {
              const score = results.traits[trait as keyof typeof results.traits] || 0;
              const pct = Math.round((score / maxTraitScore) * 100);
              const info = traitLabels[trait];
              return (
                <div key={trait}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{traitEmojis[trait] || '⭐'}</span>
                      <span className="text-sm font-semibold text-slate-700">
                        {language === 'ha' ? info?.ha : info?.en}
                      </span>
                    </div>
                    <span className="text-xs font-bold text-blue-600">{pct}%</span>
                  </div>
                  <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-500 to-blue-600"
                      style={{ width: `${pct}%`, transition: 'width 0.8s ease-out' }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Interest areas */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="font-bold text-slate-800 font-display mb-3">
            {language === 'ha' ? 'Fannonin Sha\'awarka:' : 'Your Interest Areas:'}
          </h2>
          <div className="flex flex-wrap gap-2">
            {topInterestsDisplay.map(interest => {
              const info = interestLabels[interest];
              return (
                <span key={interest} className="flex items-center gap-1.5 bg-blue-50 text-blue-700 text-sm font-semibold px-3 py-1.5 rounded-full border border-blue-100">
                  <span>{info?.emoji}</span>
                  <span>{language === 'ha' ? info?.ha : info?.en}</span>
                </span>
              );
            })}
          </div>
        </div>

        {/* Career suggestions teaser */}
        <div className="bg-gradient-to-br from-blue-50 to-violet-50 rounded-2xl p-5 border border-blue-100">
          <p className="text-slate-700 text-sm leading-relaxed mb-4">{t.youMayEnjoy}</p>
          <div className="flex flex-wrap gap-2 mb-4">
            {results.recommendedCareerIds.slice(0, 5).map(id => {
              const name = id.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
              return (
                <span key={id} className="bg-white text-slate-700 text-xs font-semibold px-3 py-1.5 rounded-full border border-slate-200 shadow-sm">
                  {name}
                </span>
              );
            })}
          </div>
          <p className="text-xs text-slate-500 italic">
            {language === 'ha'
              ? '⚠️ HIMA kayan bincike ne — ba ganewar ƙwararru ba.'
              : '⚠️ HIMA is an exploration tool — not a professional diagnosis.'}
          </p>
        </div>

        {/* CTA */}
        <button
          onClick={() => onNavigate('careers')}
          className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl text-base shadow-lg hover:bg-blue-700 transition-all font-display"
        >
          {t.exploreMatchingCareers} →
        </button>

        <button
          onClick={() => onNavigate('home')}
          className="w-full bg-white text-slate-600 font-semibold py-3 rounded-2xl border border-slate-200 hover:bg-slate-50 transition-all"
        >
          {language === 'ha' ? '← Koma Gida' : '← Back to Home'}
        </button>
      </div>

      <BottomNav current="results" onNavigate={onNavigate} language={language} />
    </div>
  );
}
