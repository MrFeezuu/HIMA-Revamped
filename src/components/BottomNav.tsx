import type { Screen, Language } from '../types';
import { useTranslation } from '../locales';

interface Props {
  current: Screen;
  onNavigate: (s: Screen) => void;
  language: Language;
}

const items = [
  { screen: 'home' as Screen, icon: '🏠', key: 'home' as const },
  { screen: 'careers' as Screen, icon: '🔭', key: 'discover' as const },
  { screen: 'pathway' as Screen, icon: '🗺️', key: 'pathway' as const },
  { screen: 'plan' as Screen, icon: '✅', key: 'plan' as const },
  { screen: 'guidance' as Screen, icon: '💬', key: 'getGuidance' as const },
];

export default function BottomNav({ current, onNavigate, language }: Props) {
  const { t } = useTranslation(language);
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-200 flex justify-around items-center h-16 px-1 max-w-[430px] mx-auto" aria-label="Main navigation">
      {items.map(item => {
        const isActive = current === item.screen;
        const label = item.key === 'getGuidance' ? (language === 'ha' ? 'Jagora' : 'Guidance') : t[item.key];
        return (
          <button
            key={item.screen}
            onClick={() => onNavigate(item.screen)}
            aria-label={label}
            aria-current={isActive ? 'page' : undefined}
            className={`flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-xl transition-all min-w-[56px] ${isActive ? 'text-blue-600 bg-blue-50' : 'text-slate-400 hover:text-slate-600'}`}
          >
            <span className="text-xl leading-none">{item.icon}</span>
            <span className={`text-[10px] font-semibold tracking-tight truncate max-w-[52px] ${isActive ? 'text-blue-600' : 'text-slate-400'}`}>{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
