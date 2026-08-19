import type { Language } from '../types';
import { useTranslation } from '../locales';

interface Props {
  language: Language;
  onStart: () => void;
  onExploreCareers: () => void;
  onCounsellorLogin: () => void;
  onIVR: () => void;
}

export default function Landing({ language, onStart, onExploreCareers, onCounsellorLogin, onIVR }: Props) {
  const { t } = useTranslation(language);

  const features = [
    { label: t.featureDiscover, desc: t.featureDiscoverDesc, emoji: '🔍', color: 'bg-blue-50 border-blue-100' },
    { label: t.featureExplore, desc: t.featureExploreDesc, emoji: '🔭', color: 'bg-purple-50 border-purple-100' },
    { label: t.featurePlan, desc: t.featurePlanDesc, emoji: '🗺️', color: 'bg-green-50 border-green-100' },
  ];

  const indicators = [
    { icon: '🌐', text: t.worksOnline },
    { icon: '📴', text: t.worksOffline },
    { icon: '🔊', text: t.hausaVoice },
    { icon: '♿', text: t.accessibleDesign },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-700 via-blue-600 to-blue-800 overflow-x-hidden">
      {/* Hero */}
      <div className="relative overflow-hidden">
        {/* Background dots */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

        <div className="relative max-w-[430px] mx-auto px-6 pt-14 pb-10 text-center text-white">
          {/* Logo */}
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/20 backdrop-blur mb-4">
            <span className="text-3xl font-black font-display text-white">H</span>
          </div>

          <h1 className="text-5xl font-black font-display tracking-tight mb-1">HIMA</h1>
          <p className="text-blue-200 text-sm font-medium mb-6">{t.tagline}</p>
          <p className="text-sm text-blue-100/80 italic">{t.taglineSub}</p>

          {/* Illustration area */}
          <div className="my-8 relative">
            <div className="w-40 h-40 mx-auto rounded-full bg-white/10 flex items-center justify-center text-8xl">
              🎓
            </div>
            <div className="absolute top-4 right-12 bg-white/20 rounded-full p-2 text-2xl animate-bounce" style={{ animationDelay: '0.2s' }}>📚</div>
            <div className="absolute top-12 left-8 bg-white/20 rounded-full p-2 text-2xl animate-bounce" style={{ animationDelay: '0.4s' }}>⭐</div>
            <div className="absolute bottom-4 right-8 bg-white/20 rounded-full p-2 text-xl animate-bounce" style={{ animationDelay: '0.6s' }}>🌟</div>
          </div>

          <h2 className="text-2xl font-bold font-display mb-3 leading-tight">{t.landingHeadline}</h2>
          <p className="text-blue-100 text-sm leading-relaxed mb-8">{t.landingSubtext}</p>

          {/* CTAs */}
          <button
            onClick={onStart}
            className="w-full bg-white text-blue-700 font-bold text-lg py-4 rounded-2xl shadow-lg hover:shadow-xl hover:bg-blue-50 transition-all mb-3 font-display"
          >
            {t.startJourney}
          </button>
          <button
            onClick={onExploreCareers}
            className="w-full bg-white/10 border border-white/30 text-white font-semibold py-3.5 rounded-2xl hover:bg-white/20 transition-all"
          >
            {t.exploreCareersCta}
          </button>
        </div>
      </div>

      {/* Indicators */}
      <div className="bg-white/10 backdrop-blur-sm max-w-[430px] mx-auto px-6 py-4">
        <div className="grid grid-cols-2 gap-2">
          {indicators.map((ind, i) => (
            <div key={i} className="flex items-center gap-2 text-white text-xs">
              <span className="flex-shrink-0 text-base">{ind.icon}</span>
              <span className="font-medium">✓ {ind.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Mission */}
      <div className="bg-white max-w-[430px] mx-auto px-6 py-8">
        <p className="text-blue-700 font-bold text-lg text-center leading-snug font-display mb-8">
          "{t.missionStatement}"
        </p>

        {/* Features */}
        <h3 className="text-slate-800 font-bold text-center mb-4 text-sm uppercase tracking-widest">{t.featuresHeading}</h3>
        <div className="flex flex-col gap-3">
          {features.map((f, i) => (
            <div key={i} className={`flex items-start gap-4 p-4 rounded-2xl border ${f.color}`}>
              <span className="text-3xl flex-shrink-0">{f.emoji}</span>
              <div>
                <p className="font-bold text-slate-800 font-display">{f.label}</p>
                <p className="text-slate-600 text-sm mt-0.5">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Secondary links */}
        <div className="flex gap-3 mt-8">
          <button
            onClick={onCounsellorLogin}
            className="flex-1 bg-slate-100 text-slate-700 text-sm font-semibold py-3 rounded-xl hover:bg-slate-200 transition-all"
          >
            👨‍🏫 {t.counsellorLogin}
          </button>
          <button
            onClick={onIVR}
            className="flex-1 bg-slate-100 text-slate-700 text-sm font-semibold py-3 rounded-xl hover:bg-slate-200 transition-all"
          >
            📞 {t.ivrDemo}
          </button>
        </div>
      </div>
    </div>
  );
}
