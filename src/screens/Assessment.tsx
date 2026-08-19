import { useState } from 'react';
import type { Language, AssessmentAnswers } from '../types';
import { useTranslation } from '../locales';
import { assessmentQuestions } from '../data/assessment';

interface Props {
  language: Language;
  answers: AssessmentAnswers;
  onAnswer: (questionId: string, optionId: string) => void;
  onComplete: () => void;
  onBack: () => void;
}

export default function Assessment({ language, answers, onAnswer, onComplete, onBack }: Props) {
  const { t } = useTranslation(language);
  const [currentIndex, setCurrentIndex] = useState(0);

  const question = assessmentQuestions[currentIndex];
  const total = assessmentQuestions.length;
  const progress = ((currentIndex) / total) * 100;
  const selectedOption = answers[question.id];

  const categoryColors = {
    interests: 'bg-blue-100 text-blue-700',
    traits: 'bg-purple-100 text-purple-700',
    creativity: 'bg-orange-100 text-orange-700',
  };

  const categoryLabel = {
    interests: language === 'ha' ? 'Sha\'awa' : 'Interests',
    traits: language === 'ha' ? 'Hali' : 'Traits',
    creativity: language === 'ha' ? 'Ƙirƙira' : 'Creativity',
  };

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utt = new SpeechSynthesisUtterance(text);
      utt.lang = language === 'ha' ? 'ha' : 'en-NG';
      window.speechSynthesis.speak(utt);
    }
  };

  const handleNext = () => {
    if (currentIndex < total - 1) {
      setCurrentIndex(i => i + 1);
    } else {
      onComplete();
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(i => i - 1);
    } else {
      onBack();
    }
  };

  const isLast = currentIndex === total - 1;
  const canProceed = !!selectedOption;

  return (
    <div className="min-h-screen bg-[#EFF6FF] max-w-[430px] mx-auto flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-slate-100 px-4 py-4">
        <div className="flex items-center justify-between mb-3">
          <button onClick={handlePrev} className="text-slate-500 text-sm font-medium px-2 py-1 rounded-lg hover:bg-slate-100">
            {t.prevQuestion}
          </button>
          <span className={`text-xs font-bold px-3 py-1 rounded-full ${categoryColors[question.category]}`}>
            {categoryLabel[question.category]}
          </span>
          <span className="text-xs text-slate-400 font-medium">
            {t.questionOf} {currentIndex + 1} {t.of} {total}
          </span>
        </div>

        {/* Progress bar */}
        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-600 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-right text-xs text-slate-400 mt-1">{Math.round(progress)}%</p>
      </div>

      {/* Question */}
      <div className="flex-1 px-5 py-6 flex flex-col">
        {/* Intro message (first question only) */}
        {currentIndex === 0 && (
          <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 mb-5 text-sm text-blue-700">
            <span className="font-semibold">💡 </span>{t.assessmentIntro}
          </div>
        )}

        <div className="flex items-start justify-between mb-6">
          <h2 className="text-xl font-bold text-slate-800 font-display flex-1 leading-snug pr-2">
            {language === 'ha' ? question.hausa : question.text}
          </h2>
          <button
            onClick={() => speak(language === 'ha' ? question.hausa : question.text)}
            className="flex-shrink-0 flex items-center gap-1.5 bg-blue-600 text-white text-xs font-semibold px-3 py-2 rounded-xl hover:bg-blue-700 transition-colors"
            aria-label={t.listenBtn}
          >
            🔊 <span>{t.listenBtn}</span>
          </button>
        </div>

        {/* Options */}
        <div className="flex flex-col gap-3 flex-1">
          {question.options.map(opt => {
            const isSelected = selectedOption === opt.id;
            return (
              <button
                key={opt.id}
                onClick={() => onAnswer(question.id, opt.id)}
                aria-pressed={isSelected}
                className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 text-left transition-all ${isSelected ? 'border-blue-600 bg-blue-50' : 'border-slate-200 bg-white hover:border-blue-200 hover:bg-blue-50/30'}`}
              >
                <span className="text-2xl flex-shrink-0">{opt.emoji}</span>
                <span className={`text-sm font-medium flex-1 leading-snug ${isSelected ? 'text-blue-700 font-semibold' : 'text-slate-700'}`}>
                  {language === 'ha' ? opt.hausa : opt.text}
                </span>
                <div className={`w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${isSelected ? 'bg-blue-600 border-blue-600' : 'border-slate-300'}`}>
                  {isSelected && <span className="text-white text-[10px] font-bold">✓</span>}
                </div>
              </button>
            );
          })}
        </div>

        {/* Next button */}
        <button
          onClick={handleNext}
          disabled={!canProceed}
          className="mt-6 w-full bg-blue-600 text-white font-bold py-4 rounded-2xl text-base shadow-lg hover:bg-blue-700 transition-all disabled:opacity-40 disabled:cursor-not-allowed font-display"
        >
          {isLast ? t.finishAssessment : t.nextQuestion}
        </button>
      </div>
    </div>
  );
}
