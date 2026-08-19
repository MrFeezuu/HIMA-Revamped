import type { Screen, Language, StudentProfile, AssessmentResults } from '../types';
import { useTranslation } from '../locales';
import BottomNav from '../components/BottomNav';

interface Props {
  language: Language;
  student: StudentProfile;
  results: AssessmentResults | null;
  assessmentCompleted: boolean;
  onNavigate: (s: Screen) => void;
}

export default function Home({ language, student, results, assessmentCompleted, onNavigate }: Props) {
  const { t } = useTranslation(language);

  const journey = [
    { label: t.discoverMyself, done: assessmentCompleted, pct: assessmentCompleted ? 100 : 0, screen: 'assessment' as Screen },
    { label: t.careers, done: false, pct: results ? 60 : 0, screen: 'careers' as Screen },
    { label: t.pathway, done: false, pct: 20, screen: 'pathway' as Screen },
  ];

  const mainCards = [
    {
      screen: 'assessment' as Screen,
      emoji: '🔍',
      label: t.discoverMyself,
      desc: t.discoverMyselfDesc,
      color: 'from-blue-600 to-blue-500',
      badge: assessmentCompleted ? '✓' : null,
      featured: true,
    },
    {
      screen: 'careers' as Screen,
      emoji: '🔭',
      label: t.careers,
      desc: language === 'ha' ? 'Bincika sana\'o\'in da suka dace' : 'Discover careers you may enjoy.',
      color: 'from-violet-600 to-violet-500',
      badge: null,
      featured: false,
    },
    {
      screen: 'pathway' as Screen,
      emoji: '🗺️',
      label: t.pathway,
      desc: language === 'ha' ? 'Duba yadda sha\'awarka ke haɗawa da nan gaba' : 'See how your interests connect to your future.',
      color: 'from-emerald-600 to-emerald-500',
      badge: null,
      featured: false,
    },
    {
      screen: 'guidance' as Screen,
      emoji: '💬',
      label: t.getGuidance,
      desc: language === 'ha' ? 'Yi magana da wanda zai iya taimaka' : 'Talk to someone who can help.',
      color: 'from-orange-500 to-orange-400',
      badge: null,
      featured: false,
    },
  ];

  return (
    <div className="min-h-screen bg-[#EFF6FF] max-w-[430px] mx-auto pb-24">
      {/* Header */}
      <div className="bg-blue-600 px-6 pt-10 pb-6">
        <div className="flex items-center justify-between mb-1">
          <div>
            <h1 className="text-2xl font-black text-white font-display">
              {t.greeting} {student.name} 👋
            </h1>
            <p className="text-blue-200 text-xs mt-0.5">{t.barka}</p>
          </div>
          <div className="flex flex-col items-end gap-1">
            <span className="text-xs text-blue-200">{student.class}</span>
          </div>
        </div>
        <p className="text-blue-100 text-sm mt-3">{t.homeQuestion}</p>
      </div>

      <div className="px-4 pt-5 flex flex-col gap-4">
        {/* Featured card - Discover Myself */}
        <button
          onClick={() => onNavigate('assessment')}
          className="w-full rounded-2xl bg-gradient-to-r from-blue-600 to-blue-500 p-5 text-left shadow-lg hima-card"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-4xl">{mainCards[0].emoji}</span>
            {assessmentCompleted && (
              <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full">✓ {t.completed}</span>
            )}
          </div>
          <p className="text-white font-bold text-lg font-display">{mainCards[0].label}</p>
          <p className="text-blue-100 text-sm mt-1">{mainCards[0].desc}</p>
          {!assessmentCompleted && (
            <div className="mt-3 bg-white/20 rounded-xl px-4 py-2 text-white text-sm font-semibold inline-block">
              {language === 'ha' ? 'Fara →' : 'Start →'}
            </div>
          )}
        </button>

        {/* Secondary cards grid */}
        <div className="grid grid-cols-2 gap-3">
          {mainCards.slice(1).map((card, i) => (
            <button
              key={i}
              onClick={() => onNavigate(card.screen)}
              className={`rounded-2xl bg-gradient-to-br ${card.color} p-4 text-left shadow-md hima-card`}
            >
              <span className="text-3xl mb-2 block">{card.emoji}</span>
              <p className="text-white font-bold text-sm font-display leading-tight">{card.label}</p>
              <p className="text-white/70 text-xs mt-1 leading-snug">{card.desc}</p>
            </button>
          ))}
        </div>

        {/* Journey progress */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="font-bold text-slate-800 font-display mb-4">{t.myJourney}</h2>
          <div className="flex flex-col gap-3">
            {journey.map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-sm flex-shrink-0 ${item.done ? 'bg-green-500 text-white' : item.pct > 0 ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-400'}`}>
                  {item.done ? '✓' : (i + 1)}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium text-slate-700">{item.label}</span>
                    <span className={`text-xs font-semibold ${item.done ? 'text-green-600' : item.pct > 0 ? 'text-blue-600' : 'text-slate-400'}`}>
                      {item.done ? t.completed : item.pct > 0 ? `${item.pct}%` : t.notStarted}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${item.done ? 'bg-green-500' : 'bg-blue-500'}`}
                      style={{ width: `${item.pct}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick actions */}
        <div className="grid grid-cols-2 gap-3 pb-4">
          <button onClick={() => onNavigate('counsellor')} className="bg-white rounded-xl p-3 text-center shadow-sm hover:shadow-md transition-all hima-card">
            <span className="text-2xl">👨‍🏫</span>
            <p className="text-xs font-semibold text-slate-600 mt-1">{language === 'ha' ? 'Portal Malami' : 'Counsellor Portal'}</p>
          </button>
          <button onClick={() => onNavigate('ivr')} className="bg-white rounded-xl p-3 text-center shadow-sm hover:shadow-md transition-all hima-card">
            <span className="text-2xl">📞</span>
            <p className="text-xs font-semibold text-slate-600 mt-1">IVR Demo</p>
          </button>
        </div>
      </div>

      <BottomNav current="home" onNavigate={onNavigate} language={language} />
    </div>
  );
}
