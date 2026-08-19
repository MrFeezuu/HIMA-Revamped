import { useState } from 'react';
import type { Screen, Language } from '../types';
import { useTranslation } from '../locales';

interface Props {
  language: Language;
  onNavigate: (s: Screen) => void;
}

type IVRState = 'idle' | 'connecting' | 'welcome' | 'lang' | 'main' | 'discover' | 'careers' | 'pathway' | 'guidance' | 'end';

interface IVRStep {
  state: IVRState;
  text: string;
  prompt?: string;
  options?: { key: string; label: string; next: IVRState; }[];
}

const ivrFlow: Record<IVRState, IVRStep> = {
  idle: { state: 'idle', text: '' },
  connecting: { state: 'connecting', text: 'Connecting to HIMA...', prompt: 'Ana haɗawa da HIMA...' },
  welcome: {
    state: 'welcome',
    text: 'Welcome to HIMA. For Hausa press 1. For English press 2.',
    prompt: 'Barka da zuwa HIMA. Domin Hausa danna 1. For English press 2.',
    options: [
      { key: '1', label: '1 — Hausa', next: 'main' },
      { key: '2', label: '2 — English', next: 'main' },
    ],
  },
  lang: { state: 'lang', text: '' },
  main: {
    state: 'main',
    text: 'Main Menu. Press 1: Gano Kanka (Discover Myself). Press 2: Bincika Ayyuka (Explore Careers). Press 3: Tafarkina (My Pathway). Press 4: Tuntubi Mai Bada Shawara (Request Counsellor).',
    prompt: 'Babban Menu. Danna 1: Gano Kanka. Danna 2: Bincika Ayyuka. Danna 3: Tafarkina. Danna 4: Tuntubi Mai Bada Shawara.',
    options: [
      { key: '1', label: '1 — Gano Kanka (Discover Myself)', next: 'discover' },
      { key: '2', label: '2 — Bincika Ayyuka (Explore Careers)', next: 'careers' },
      { key: '3', label: '3 — Tafarkina (My Pathway)', next: 'pathway' },
      { key: '4', label: '4 — Tuntubi Mai Bada Shawara (Request Counsellor)', next: 'guidance' },
    ],
  },
  discover: {
    state: 'discover',
    text: 'Gano Kanka — Discover Myself. Listen to these questions and press the number that matches your answer best. Press * to return to the main menu.',
    prompt: 'Gano Kanka. Saurari waɗannan tambayoyi kuma danna lambar da ta fi dace da amsar ka. Danna * don koma babban menu.',
    options: [
      { key: '*', label: '* — Koma Menu Babba (Back to Main)', next: 'main' },
    ],
  },
  careers: {
    state: 'careers',
    text: 'Explore Careers — Bincika Ayyuka. Press 1 for Technology. Press 2 for Health. Press 3 for Agriculture. Press 4 for Engineering. Press * for Main Menu.',
    prompt: 'Bincika Ayyuka. Danna 1 don Fasaha. Danna 2 don Lafiya. Danna 3 don Noma. Danna 4 don Injiniya. Danna * don Babban Menu.',
    options: [
      { key: '1', label: '1 — Fasaha / Technology', next: 'careers' },
      { key: '2', label: '2 — Lafiya / Health', next: 'careers' },
      { key: '3', label: '3 — Noma / Agriculture', next: 'careers' },
      { key: '*', label: '* — Koma Menu Babba', next: 'main' },
    ],
  },
  pathway: {
    state: 'pathway',
    text: 'Tafarkina — My Pathway. Your saved pathway steps will be read to you. Press * to return.',
    prompt: 'Tafarkina. Za a karanta maka matakai na hanyarka da aka adana. Danna * don koma.',
    options: [
      { key: '*', label: '* — Koma (Return)', next: 'main' },
    ],
  },
  guidance: {
    state: 'guidance',
    text: 'Request Counsellor — Tuntubi Mai Bada Shawara. Your request will be logged. A counsellor will call you back. Press 1 to confirm. Press * to cancel.',
    prompt: 'Tuntubi Mai Bada Shawara. Za a yi rikodin buƙatarka. Mai ba da shawara zai kira ka. Danna 1 don tabbatarwa. Danna * don soke.',
    options: [
      { key: '1', label: '1 — Tabbatar (Confirm Request)', next: 'end' },
      { key: '*', label: '* — Soke (Cancel)', next: 'main' },
    ],
  },
  end: {
    state: 'end',
    text: 'Thank you for calling HIMA. Your request has been recorded. Goodbye! Nagode da kiran HIMA. An yi rikodin buƙatarka. Sai anjima!',
    prompt: 'Nagode da kiran HIMA. An yi rikodin buƙatarka. Sai anjima!',
    options: [
      { key: '*', label: '* — New Call', next: 'welcome' },
    ],
  },
};

export default function IVR({ language, onNavigate }: Props) {
  const { t } = useTranslation(language);
  const [ivrState, setIVRState] = useState<IVRState>('idle');
  const [callLog, setCallLog] = useState<string[]>([]);
  const [displayLang, setDisplayLang] = useState<'ha' | 'en'>('ha');

  const startCall = () => {
    setCallLog([]);
    setIVRState('connecting');
    setTimeout(() => {
      setIVRState('welcome');
      speak(ivrFlow.welcome.prompt || ivrFlow.welcome.text, displayLang);
    }, 1500);
  };

  const endCall = () => {
    window.speechSynthesis?.cancel();
    setIVRState('idle');
    setCallLog([]);
  };

  const pressKey = (key: string, nextState: IVRState) => {
    const log = `Pressed: ${key}`;
    setCallLog(prev => [...prev, log]);
    setIVRState(nextState);
    const step = ivrFlow[nextState];
    if (step) {
      setTimeout(() => speak(displayLang === 'ha' ? (step.prompt || step.text) : step.text, displayLang), 200);
    }
    if (nextState === 'end') {
      setTimeout(() => setIVRState('idle'), 4000);
    }
  };

  const speak = (text: string, lang: 'ha' | 'en') => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(text);
    utt.lang = lang === 'ha' ? 'ha' : 'en-NG';
    utt.rate = 0.9;
    window.speechSynthesis.speak(utt);
  };

  const currentStep = ivrFlow[ivrState];

  return (
    <div className="min-h-screen bg-slate-100 max-w-[430px] mx-auto pb-8">
      {/* Header */}
      <div className="bg-slate-800 px-5 pt-10 pb-5">
        <button onClick={() => onNavigate('landing')} className="text-slate-400 text-sm mb-3 flex items-center gap-1 hover:text-white">← Back</button>
        <h1 className="text-xl font-bold text-white font-display">{t.ivrTitle}</h1>
        <p className="text-slate-400 text-xs mt-1">{t.ivrSubtext}</p>
      </div>

      <div className="px-5 py-5 flex flex-col gap-4">
        {/* Info banner */}
        <div className="bg-blue-50 rounded-2xl p-4 border border-blue-100">
          <p className="text-blue-800 text-xs leading-relaxed font-medium">
            📞 <strong>IVR Prototype:</strong> This simulates a toll-free voice system for learners without smartphones. The actual telecom backend would be provided by a partner like Africa's Talking or Twilio.
          </p>
        </div>

        {/* Flow diagram */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h2 className="font-bold text-slate-800 font-display mb-3 text-sm">IVR Flow Architecture</h2>
          <div className="font-mono text-xs text-slate-600 space-y-1 bg-slate-50 rounded-xl p-3">
            <p>[ CALL TOLL-FREE HIMA ]</p>
            <p className="pl-4">↓</p>
            <p className="pl-4">[ WELCOME AUDIO ] → "Barka da zuwa HIMA. Domin Hausa danna 1."</p>
            <p className="pl-8">↓</p>
            <p className="pl-8">[ MAIN MENU ]</p>
            <p className="pl-12">├── Press 1: Gano Kanka</p>
            <p className="pl-12">├── Press 2: Bincika Ayyuka</p>
            <p className="pl-12">├── Press 3: Tafarkina</p>
            <p className="pl-12">└── Press 4: Tuntubi Mai Bada Shawara</p>
            <p className="pl-12">↓</p>
            <p className="pl-12">[ CALLBACK QUEUE ] → Alerts Counsellor Dashboard</p>
          </div>
        </div>

        {/* Phone simulator */}
        <div className="ivr-screen rounded-3xl shadow-2xl overflow-hidden">
          {/* Phone screen */}
          <div className="px-5 pt-6 pb-4">
            <div className="text-center mb-4">
              <div className="inline-flex items-center gap-2 bg-white/10 rounded-xl px-4 py-1.5">
                <div className={`w-2 h-2 rounded-full ${ivrState !== 'idle' ? 'bg-green-400 animate-pulse' : 'bg-red-400'}`} />
                <span className="text-white text-xs font-mono">
                  {ivrState === 'idle' ? 'Disconnected' : ivrState === 'connecting' ? t.ivrConnecting : t.ivrCallActive}
                </span>
              </div>
            </div>

            {/* Display */}
            <div className="bg-black/30 rounded-2xl p-4 mb-4 min-h-[100px] flex items-center justify-center">
              {ivrState === 'idle' ? (
                <div className="text-center">
                  <p className="text-4xl mb-2">📞</p>
                  <p className="text-white/60 text-xs">{language === 'ha' ? 'Matsa don kira HIMA' : 'Press to call HIMA'}</p>
                </div>
              ) : ivrState === 'connecting' ? (
                <div className="text-center">
                  <p className="text-3xl mb-2 animate-pulse">📡</p>
                  <p className="text-white text-sm font-mono">{t.ivrConnecting}</p>
                </div>
              ) : (
                <div>
                  <p className="text-white/50 text-[10px] mb-2 font-mono uppercase tracking-wider">HIMA IVR</p>
                  <p className="text-white text-xs leading-relaxed font-mono">
                    {displayLang === 'ha' ? (currentStep?.prompt || currentStep?.text) : currentStep?.text}
                  </p>
                  {callLog.length > 0 && (
                    <div className="mt-2 border-t border-white/10 pt-2">
                      {callLog.slice(-2).map((log, i) => (
                        <p key={i} className="text-white/40 text-[10px] font-mono">{log}</p>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Voice indicator */}
            {ivrState !== 'idle' && ivrState !== 'connecting' && (
              <div className="flex justify-center mb-3">
                <button
                  onClick={() => speak(displayLang === 'ha' ? (currentStep?.prompt || '') : (currentStep?.text || ''), displayLang)}
                  className="flex items-center gap-2 bg-white/20 rounded-xl px-4 py-2 text-white text-xs font-semibold hover:bg-white/30"
                >
                  🔊 {language === 'ha' ? 'Saurara' : 'Listen'}
                </button>
              </div>
            )}

            {/* Options buttons */}
            {ivrState !== 'idle' && ivrState !== 'connecting' && currentStep?.options && (
              <div className="flex flex-col gap-2 mb-4">
                {currentStep.options.map(opt => (
                  <button
                    key={opt.key}
                    onClick={() => pressKey(opt.key, opt.next)}
                    className="w-full bg-white/20 hover:bg-white/30 text-white text-sm font-semibold py-2.5 rounded-xl transition-all font-mono"
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Phone keypad area */}
          <div className="bg-black/20 px-5 pb-6 pt-4">
            {/* Language toggle */}
            <div className="flex gap-2 mb-4">
              {(['ha', 'en'] as const).map(l => (
                <button
                  key={l}
                  onClick={() => setDisplayLang(l)}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${displayLang === l ? 'bg-white text-blue-700' : 'bg-white/10 text-white/60 hover:bg-white/20'}`}
                >
                  {l === 'ha' ? '🇳🇬 Hausa' : '🌐 English'}
                </button>
              ))}
            </div>

            {/* Call / End buttons */}
            {ivrState === 'idle' ? (
              <button
                onClick={startCall}
                className="w-full bg-green-500 hover:bg-green-400 text-white font-bold py-4 rounded-2xl text-base shadow-lg transition-all flex items-center justify-center gap-2"
              >
                📞 {t.callHima}
              </button>
            ) : (
              <button
                onClick={endCall}
                className="w-full bg-red-500 hover:bg-red-400 text-white font-bold py-4 rounded-2xl text-base shadow-lg transition-all flex items-center justify-center gap-2"
              >
                📵 {t.endCall}
              </button>
            )}
          </div>
        </div>

        <p className="text-center text-xs text-slate-400 leading-relaxed">
          {language === 'ha'
            ? '⚠️ Wannan demo ne kawai. Sabuwar da ainihin IVR za ta buƙaci haɗin waya daga ƙwararren kamfani.'
            : '⚠️ This is a prototype simulation. Production IVR would require a telecom integration (e.g. Africa\'s Talking).'}
        </p>
      </div>
    </div>
  );
}
