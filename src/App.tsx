import { useState, useEffect, useCallback } from 'react';
import type { AppState, Screen, Language, AccessibilityPrefs, StudentProfile, AssessmentAnswers, AssessmentResults, ActionPlanItem, GuidanceRequest } from './types';
import { calculateResults, assessmentQuestions } from './data/assessment';
import { getRecommendedCareers } from './data/careers';
import OfflineBanner from './components/OfflineBanner';
import Landing from './screens/Landing';
import LanguageSelect from './screens/LanguageSelect';
import Accessibility from './screens/Accessibility';
import Onboarding from './screens/Onboarding';
import Home from './screens/Home';
import Assessment from './screens/Assessment';
import Results from './screens/Results';
import Careers from './screens/Careers';
import CareerDetail from './screens/CareerDetail';
import Pathway from './screens/Pathway';
import ActionPlan from './screens/ActionPlan';
import Guidance from './screens/Guidance';
import Counsellor from './screens/Counsellor';
import IVR from './screens/IVR';

const defaultAccessibility: AccessibilityPrefs = {
  largerText: false,
  highContrast: false,
  voiceInstructions: false,
  screenReader: false,
  captions: false,
};

const STORAGE_KEY = 'hima_app_state';

function loadState(): Partial<AppState> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return {};
}

function saveState(state: AppState) {
  try {
    const { screen, ...rest } = state;
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...rest, screen: 'home' }));
  } catch {}
}

const initial: AppState = {
  screen: 'landing',
  language: 'ha',
  accessibility: defaultAccessibility,
  student: null,
  assessmentAnswers: {},
  assessmentResults: null,
  savedCareerIds: [],
  selectedCareerId: null,
  actionPlan: [],
  guidanceRequests: [],
  isOfflineDemo: false,
  assessmentCompleted: false,
};

export default function App() {
  const [state, setState] = useState<AppState>(() => {
    const saved = loadState();
    return {
      ...initial,
      ...saved,
      screen: (saved.screen as Screen) || 'landing',
    };
  });

  useEffect(() => {
    saveState(state);
  }, [state]);

  // Apply accessibility classes
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('larger-text', state.accessibility.largerText);
    root.classList.toggle('high-contrast', state.accessibility.highContrast);
    if (state.accessibility.screenReader) {
      document.body.setAttribute('aria-live', 'polite');
    }
  }, [state.accessibility]);

  const navigate = useCallback((screen: Screen) => {
    setState(s => ({ ...s, screen }));
  }, []);

  const set = useCallback(<K extends keyof AppState>(key: K, value: AppState[K]) => {
    setState(s => ({ ...s, [key]: value }));
  }, []);

  const handleCompleteAssessment = useCallback(() => {
    const raw = calculateResults(state.assessmentAnswers);
    const recommendedCareerIds = getRecommendedCareers(raw.topInterests, raw.topTraits);
    const results: AssessmentResults = {
      interests: raw.interests as unknown as AssessmentResults['interests'],
      traits: raw.traits as unknown as AssessmentResults['traits'],
      creativity: raw.creativity as unknown as AssessmentResults['creativity'],
      topInterests: raw.topInterests,
      topTraits: raw.topTraits,
      topCreativity: raw.topCreativity,
      recommendedCareerIds,
    };
    setState(s => ({
      ...s,
      assessmentResults: results,
      assessmentCompleted: true,
      screen: 'results',
    }));
  }, [state.assessmentAnswers]);

  const handleToggleSave = useCallback((id: string) => {
    setState(s => ({
      ...s,
      savedCareerIds: s.savedCareerIds.includes(id)
        ? s.savedCareerIds.filter(c => c !== id)
        : [...s.savedCareerIds, id],
    }));
  }, []);

  const handleBuildPathway = useCallback((careerId: string) => {
    setState(s => ({ ...s, selectedCareerId: careerId, screen: 'pathway' }));
  }, []);

  const handleSubmitGuidance = useCallback((req: Omit<GuidanceRequest, 'id' | 'submittedAt' | 'status'>) => {
    const newReq: GuidanceRequest = {
      ...req,
      id: Date.now().toString(),
      submittedAt: new Date().toISOString(),
      status: 'pending',
    };
    setState(s => ({ ...s, guidanceRequests: [...s.guidanceRequests, newReq] }));
  }, []);

  const handleSelectCareer = useCallback((id: string) => {
    setState(s => ({ ...s, selectedCareerId: id, screen: 'career-detail' }));
  }, []);

  const { screen, language, accessibility, student, assessmentAnswers, assessmentResults, savedCareerIds, selectedCareerId, actionPlan, guidanceRequests, isOfflineDemo, assessmentCompleted } = state;

  const showBanner = screen !== 'landing' && screen !== 'language' && screen !== 'accessibility' && screen !== 'onboarding';

  return (
    <div className={`w-full min-h-screen ${accessibility.largerText ? 'text-[1.1rem]' : ''}`}>
      {showBanner && (
        <div className="max-w-[430px] mx-auto">
          <OfflineBanner
            isOffline={isOfflineDemo}
            language={language}
            onToggle={() => set('isOfflineDemo', !isOfflineDemo)}
          />
        </div>
      )}

      {screen === 'landing' && (
        <Landing
          language={language}
          onStart={() => navigate('language')}
          onExploreCareers={() => navigate('careers')}
          onCounsellorLogin={() => navigate('counsellor')}
          onIVR={() => navigate('ivr')}
        />
      )}

      {screen === 'language' && (
        <LanguageSelect
          selected={language}
          onSelect={lang => set('language', lang as Language)}
          onContinue={() => navigate('accessibility')}
        />
      )}

      {screen === 'accessibility' && (
        <Accessibility
          prefs={accessibility}
          language={language}
          onChange={prefs => set('accessibility', prefs)}
          onContinue={() => navigate('onboarding')}
        />
      )}

      {screen === 'onboarding' && (
        <Onboarding
          language={language}
          onComplete={(profile: StudentProfile) => {
            setState(s => ({ ...s, student: profile, screen: 'home' }));
          }}
        />
      )}

      {screen === 'home' && student && (
        <Home
          language={language}
          student={student}
          results={assessmentResults}
          assessmentCompleted={assessmentCompleted}
          onNavigate={navigate}
        />
      )}

      {screen === 'assessment' && (
        <Assessment
          language={language}
          answers={assessmentAnswers}
          onAnswer={(qId, optId) => setState(s => ({ ...s, assessmentAnswers: { ...s.assessmentAnswers, [qId]: optId } }))}
          onComplete={handleCompleteAssessment}
          onBack={() => navigate('home')}
        />
      )}

      {screen === 'results' && assessmentResults && (
        <Results
          language={language}
          results={assessmentResults}
          onNavigate={navigate}
        />
      )}

      {screen === 'careers' && (
        <Careers
          language={language}
          results={assessmentResults}
          savedCareerIds={savedCareerIds}
          onSelectCareer={handleSelectCareer}
          onNavigate={navigate}
          onToggleSave={handleToggleSave}
        />
      )}

      {screen === 'career-detail' && selectedCareerId && (
        <CareerDetail
          language={language}
          careerId={selectedCareerId}
          savedCareerIds={savedCareerIds}
          onToggleSave={handleToggleSave}
          onBuildPathway={handleBuildPathway}
          onNavigate={navigate}
          onSelectCareer={handleSelectCareer}
        />
      )}

      {screen === 'pathway' && (
        <Pathway
          language={language}
          selectedCareerId={selectedCareerId}
          savedCareerIds={savedCareerIds}
          onNavigate={navigate}
          onSavePlan={() => {
            if (selectedCareerId) {
              const careerName = selectedCareerId.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
              const goals: ActionPlanItem[] = [
                { id: '1', text: language === 'ha' ? `Bincika ${careerName}` : `Explore ${careerName}`, completed: false },
                { id: '2', text: language === 'ha' ? 'Yi magana da malami game da hanyata' : 'Talk to a teacher about my pathway', completed: false },
                { id: '3', text: language === 'ha' ? 'Ƙarfafa darussa na yanzu' : 'Strengthen current subjects', completed: false },
              ];
              setState(s => ({ ...s, actionPlan: [...s.actionPlan.filter(i => !['1','2','3'].includes(i.id)), ...goals] }));
            }
          }}
        />
      )}

      {screen === 'plan' && (
        <ActionPlan
          language={language}
          plan={actionPlan}
          onUpdatePlan={plan => set('actionPlan', plan)}
          onNavigate={navigate}
        />
      )}

      {screen === 'guidance' && (
        <Guidance
          language={language}
          requests={guidanceRequests}
          onSubmitRequest={handleSubmitGuidance}
          onNavigate={navigate}
        />
      )}

      {screen === 'counsellor' && (
        <Counsellor
          language={language}
          onNavigate={navigate}
        />
      )}

      {screen === 'ivr' && (
        <IVR
          language={language}
          onNavigate={navigate}
        />
      )}

      {/* Fallback for unhandled screens */}
      {!['landing','language','accessibility','onboarding','home','assessment','results','careers','career-detail','pathway','plan','guidance','counsellor','ivr','progress'].includes(screen) && (
        <div className="flex items-center justify-center min-h-screen">
          <button onClick={() => navigate('landing')} className="text-blue-600 underline">Back to Home</button>
        </div>
      )}
    </div>
  );
}
