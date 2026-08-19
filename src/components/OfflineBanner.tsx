import type { Language } from '../types';
import { useTranslation } from '../locales';

interface Props {
  isOffline: boolean;
  language: Language;
  onToggle: () => void;
}

export default function OfflineBanner({ isOffline, language, onToggle }: Props) {
  const { t } = useTranslation(language);
  return (
    <div className="w-full">
      {isOffline && (
        <div className="bg-orange-500 text-white text-sm px-4 py-2 flex items-center gap-2">
          <span>🟠</span>
          <span className="flex-1 font-medium">{t.offlineBanner}</span>
        </div>
      )}
      <div className="bg-slate-100 border-b border-slate-200 px-4 py-1.5 flex items-center justify-end gap-3 text-xs text-slate-500">
        <span>{t.demoToggle}</span>
        <button
          onClick={onToggle}
          className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${isOffline ? 'bg-orange-500' : 'bg-green-500'}`}
          aria-label="Toggle offline demo mode"
        >
          <span className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow transition-transform ${isOffline ? 'translate-x-4' : 'translate-x-1'}`} />
        </button>
        <span className={`font-semibold ${isOffline ? 'text-orange-600' : 'text-green-600'}`}>
          {isOffline ? t.offlineMode : t.onlineMode}
        </span>
      </div>
    </div>
  );
}
