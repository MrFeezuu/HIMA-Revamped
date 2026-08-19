import { useState } from 'react';
import type { Screen, Language, ActionPlanItem } from '../types';
import { useTranslation } from '../locales';
import BottomNav from '../components/BottomNav';

interface Props {
  language: Language;
  plan: ActionPlanItem[];
  onUpdatePlan: (plan: ActionPlanItem[]) => void;
  onNavigate: (s: Screen) => void;
}

export default function ActionPlan({ language, plan, onUpdatePlan, onNavigate }: Props) {
  const { t } = useTranslation(language);
  const [newGoal, setNewGoal] = useState('');

  const addGoal = () => {
    if (!newGoal.trim()) return;
    const item: ActionPlanItem = { id: Date.now().toString(), text: newGoal.trim(), completed: false };
    onUpdatePlan([...plan, item]);
    setNewGoal('');
  };

  const toggleGoal = (id: string) => {
    onUpdatePlan(plan.map(item => item.id === id ? { ...item, completed: !item.completed } : item));
  };

  const deleteGoal = (id: string) => {
    onUpdatePlan(plan.filter(item => item.id !== id));
  };

  const completed = plan.filter(i => i.completed).length;
  const progress = plan.length > 0 ? Math.round((completed / plan.length) * 100) : 0;

  const suggestedGoals = language === 'ha'
    ? ['Koyon farkon lissafi', 'Yi magana da malami', 'Bincika sana\'a guda ɗaya', 'Ƙara yin karatu']
    : ['Learn basic coding', 'Improve Mathematics grade', 'Talk to a teacher or mentor', 'Explore one career this week', 'Read about career pathways'];

  return (
    <div className="min-h-screen bg-[#EFF6FF] max-w-[430px] mx-auto pb-24">
      <div className="bg-blue-600 px-5 pt-10 pb-6">
        <h1 className="text-2xl font-bold text-white font-display">{t.actionPlanHeading}</h1>
        <p className="text-blue-200 text-sm mt-1">{language === 'ha' ? 'Tsara manufofinka' : 'Set your goals and track progress'}</p>

        {plan.length > 0 && (
          <div className="mt-4 bg-white/20 rounded-xl p-3">
            <div className="flex justify-between items-center mb-2">
              <span className="text-white text-sm font-semibold">{t.progressLabel}</span>
              <span className="text-white font-bold">{completed}/{plan.length} {t.completed}</span>
            </div>
            <div className="h-2 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-white rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}
      </div>

      <div className="px-5 py-5 flex flex-col gap-4">
        {/* Add goal */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            ➕ {language === 'ha' ? 'Ƙara Manufa Sabuwa' : 'Add a New Goal'}
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={newGoal}
              onChange={e => setNewGoal(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && addGoal()}
              placeholder={t.addGoal}
              className="flex-1 border-2 border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-blue-500"
            />
            <button
              onClick={addGoal}
              disabled={!newGoal.trim()}
              className="bg-blue-600 text-white font-bold px-4 py-2.5 rounded-xl text-sm hover:bg-blue-700 disabled:opacity-40 transition-all"
            >
              {t.addGoalBtn}
            </button>
          </div>

          {/* Suggested goals */}
          <div className="mt-3">
            <p className="text-xs text-slate-400 mb-2">{language === 'ha' ? 'Shawarwari:' : 'Suggestions:'}</p>
            <div className="flex flex-wrap gap-1.5">
              {suggestedGoals.map(sg => (
                <button
                  key={sg}
                  onClick={() => { onUpdatePlan([...plan, { id: Date.now().toString() + sg, text: sg, completed: false }]); }}
                  className="text-xs bg-blue-50 text-blue-600 px-2.5 py-1 rounded-full border border-blue-100 hover:bg-blue-100 transition-colors"
                >
                  + {sg}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Goal list */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="font-bold text-slate-800 font-display mb-4">{t.myNextGoals}</h2>
          {plan.length === 0 ? (
            <div className="text-center py-8">
              <div className="text-4xl mb-3">✅</div>
              <p className="text-slate-400 text-sm">{t.noGoals}</p>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              {plan.map(item => (
                <div
                  key={item.id}
                  className={`flex items-center gap-3 p-3 rounded-xl transition-all ${item.completed ? 'bg-green-50' : 'bg-slate-50'}`}
                >
                  <button
                    onClick={() => toggleGoal(item.id)}
                    aria-label={item.completed ? 'Mark incomplete' : 'Mark complete'}
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${item.completed ? 'bg-green-500 border-green-500' : 'border-slate-300 hover:border-blue-400'}`}
                  >
                    {item.completed && <span className="text-white text-xs font-bold">✓</span>}
                  </button>
                  <span className={`flex-1 text-sm ${item.completed ? 'line-through text-slate-400' : 'text-slate-700 font-medium'}`}>
                    {item.text}
                  </span>
                  <button
                    onClick={() => deleteGoal(item.id)}
                    className="text-slate-300 hover:text-red-400 transition-colors text-sm"
                    aria-label="Remove goal"
                  >
                    ✕
                  </button>
                </div>
              ))}

              {completed > 0 && (
                <div className="mt-2 text-center text-xs text-green-600 font-semibold">
                  🎉 {language === 'ha' ? `Ka kammala manufa ${completed}!` : `${completed} goal${completed > 1 ? 's' : ''} completed!`}
                </div>
              )}
            </div>
          )}
        </div>

        <button
          onClick={() => onNavigate('guidance')}
          className="w-full bg-orange-500 text-white font-bold py-4 rounded-2xl text-base shadow hover:bg-orange-600 transition-all font-display"
        >
          💬 {language === 'ha' ? 'Nemi Jagora' : 'Request Guidance'}
        </button>
      </div>

      <BottomNav current="plan" onNavigate={onNavigate} language={language} />
    </div>
  );
}
