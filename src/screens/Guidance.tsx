import { useState } from 'react';
import type { Screen, Language, GuidanceRequest } from '../types';
import { useTranslation } from '../locales';
import BottomNav from '../components/BottomNav';

interface Props {
  language: Language;
  requests: GuidanceRequest[];
  onSubmitRequest: (req: Omit<GuidanceRequest, 'id' | 'submittedAt' | 'status'>) => void;
  onNavigate: (s: Screen) => void;
}

export default function Guidance({ language, requests, onSubmitRequest, onNavigate }: Props) {
  const { t } = useTranslation(language);
  const [category, setCategory] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const categories = [
    { key: 'career', label: t.careerChoice, emoji: '🎯' },
    { key: 'subjects', label: t.schoolSubjects, emoji: '📚' },
    { key: 'pathway', label: t.educationPathwayTopic, emoji: '🗺️' },
    { key: 'skills', label: t.skillsTopic, emoji: '⚡' },
    { key: 'other', label: t.otherTopic, emoji: '💬' },
  ];

  const handleSubmit = () => {
    if (!category) return;
    onSubmitRequest({ category, message });
    setCategory('');
    setMessage('');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const guidanceOptions = [
    { icon: '👨‍🏫', label: t.talkToTeacher, desc: language === 'ha' ? 'Aika buƙata zuwa ga malami' : 'Send a request to your teacher', action: () => { setCategory('subjects'); } },
    { icon: '🧭', label: t.requestCounsellor, desc: language === 'ha' ? 'Nemi mai ba da shawara na sana\'a' : 'Request a career counsellor', action: () => { setCategory('career'); } },
    { icon: '🤝', label: t.findMentor, desc: language === 'ha' ? 'Haɗu da wanda ke aiki a wannan sana\'a' : 'Connect with someone in that career', action: () => { setCategory('career'); } },
    { icon: '🔊', label: t.listenGuidance, desc: language === 'ha' ? 'Saurara shawara mai amfani' : 'Listen to career guidance', action: () => { if ('speechSynthesis' in window) { const u = new SpeechSynthesisUtterance(language === 'ha' ? 'Barka da zuwa HIMA. Ana nan don taimaka maka. Gano sha\'awarka kuma gina hanyarka.' : 'Welcome to HIMA. We are here to help you discover your strengths and build your future pathway. You can do this!'); window.speechSynthesis.speak(u); } } },
  ];

  return (
    <div className="min-h-screen bg-[#EFF6FF] max-w-[430px] mx-auto pb-24">
      <div className="bg-gradient-to-br from-blue-600 to-violet-600 px-5 pt-10 pb-6">
        <h1 className="text-2xl font-bold text-white font-display">{t.guidanceHeading}</h1>
        <p className="text-blue-200 text-sm mt-1">{t.guidanceSubtext}</p>
      </div>

      <div className="px-5 py-5 flex flex-col gap-4">
        {/* Success notification */}
        {submitted && (
          <div className="bg-green-50 border border-green-200 rounded-2xl p-4 flex items-center gap-3">
            <span className="text-2xl">✅</span>
            <p className="text-green-700 font-semibold text-sm">{t.requestSent}</p>
          </div>
        )}

        {/* Guidance options */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="font-bold text-slate-800 font-display mb-4">
            {language === 'ha' ? 'Za a iya taimaka maka ta:' : 'Get help through:'}
          </h2>
          <div className="grid grid-cols-2 gap-2">
            {guidanceOptions.map((opt, i) => (
              <button
                key={i}
                onClick={opt.action}
                className="flex flex-col items-center text-center p-3 rounded-xl bg-blue-50 hover:bg-blue-100 transition-colors border border-blue-100"
              >
                <span className="text-2xl mb-1">{opt.icon}</span>
                <p className="text-xs font-bold text-blue-800 leading-tight">{opt.label}</p>
                <p className="text-[10px] text-blue-500 mt-0.5 leading-tight">{opt.desc}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Request form */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="font-bold text-slate-800 font-display mb-1">{t.iNeedHelp}</h2>
          <p className="text-slate-400 text-xs mb-4">{language === 'ha' ? 'Zabi batu kuma sanar da mu abin da kake buƙata.' : 'Choose a topic and we\'ll pass your request to a counsellor.'}</p>

          {/* Category */}
          <p className="text-sm font-semibold text-slate-700 mb-2">{t.categoryLabel}</p>
          <div className="flex flex-wrap gap-2 mb-4">
            {categories.map(cat => (
              <button
                key={cat.key}
                onClick={() => setCategory(cat.key)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border-2 transition-all ${category === cat.key ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-slate-200 text-slate-600 hover:border-blue-300'}`}
              >
                <span>{cat.emoji}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>

          {/* Message */}
          <label className="block text-sm font-semibold text-slate-700 mb-2">{t.messageLabel}</label>
          <textarea
            value={message}
            onChange={e => setMessage(e.target.value)}
            placeholder={t.messagePlaceholder}
            rows={3}
            className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 resize-none text-slate-700"
          />

          <button
            onClick={handleSubmit}
            disabled={!category}
            className="mt-3 w-full bg-blue-600 text-white font-bold py-3.5 rounded-xl text-sm shadow hover:bg-blue-700 transition-all disabled:opacity-40 font-display"
          >
            📤 {t.submitRequest}
          </button>
        </div>

        {/* Active requests */}
        {requests.length > 0 && (
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <h2 className="font-bold text-slate-800 font-display mb-3">{t.activeRequests}</h2>
            <div className="flex flex-col gap-2">
              {requests.map(req => (
                <div key={req.id} className={`p-3 rounded-xl border ${req.status === 'resolved' ? 'bg-green-50 border-green-200' : 'bg-orange-50 border-orange-200'}`}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold capitalize text-slate-600">{req.category}</span>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${req.status === 'resolved' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                      {req.status === 'resolved' ? '✓ Resolved' : '⏳ Pending'}
                    </span>
                  </div>
                  {req.message && <p className="text-xs text-slate-600">{req.message}</p>}
                  <p className="text-[10px] text-slate-400 mt-1">{new Date(req.submittedAt).toLocaleDateString()}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Human-centred message */}
        <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 text-center">
          <p className="text-slate-500 text-xs leading-relaxed">
            {language === 'ha'
              ? '💙 HIMA kayan taimako ne. Malami ko mai ba da shawara na gaskiya shi ne mafi muhimmanci.'
              : '💙 HIMA is a tool that supports — not replaces — your teacher or counsellor. Human guidance matters most.'}
          </p>
        </div>
      </div>

      <BottomNav current="guidance" onNavigate={onNavigate} language={language} />
    </div>
  );
}
