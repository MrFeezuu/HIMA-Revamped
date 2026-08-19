export type Screen =
  | 'landing'
  | 'language'
  | 'accessibility'
  | 'onboarding'
  | 'home'
  | 'assessment'
  | 'results'
  | 'careers'
  | 'career-detail'
  | 'pathway'
  | 'plan'
  | 'guidance'
  | 'counsellor'
  | 'ivr'
  | 'progress';

export type Language = 'en' | 'ha';

export interface StudentProfile {
  name: string;
  age: number;
  class: 'JSS 1' | 'JSS 2' | 'JSS 3';
  school?: string;
}

export interface AccessibilityPrefs {
  largerText: boolean;
  highContrast: boolean;
  voiceInstructions: boolean;
  screenReader: boolean;
  captions: boolean;
}

export interface AssessmentAnswers {
  [questionId: string]: string; // optionId
}

export interface DimensionScores {
  Technology: number;
  Health: number;
  Science: number;
  Agriculture: number;
  CreativeArts: number;
  Business: number;
  Education: number;
  Social: number;
  Engineering: number;
  Environment: number;
}

export interface TraitScores {
  ProblemSolving: number;
  Communication: number;
  Leadership: number;
  Empathy: number;
  Persistence: number;
  Curiosity: number;
  Organisation: number;
  Collaboration: number;
}

export interface CreativityScores {
  IdeaGeneration: number;
  Experimentation: number;
  DesignThinking: number;
  Adaptability: number;
}

export interface AssessmentResults {
  interests: DimensionScores;
  traits: TraitScores;
  creativity: CreativityScores;
  topInterests: string[];
  topTraits: string[];
  topCreativity: string[];
  recommendedCareerIds: string[];
}

export interface ActionPlanItem {
  id: string;
  text: string;
  completed: boolean;
}

export interface GuidanceRequest {
  id: string;
  category: string;
  message: string;
  submittedAt: string;
  status: 'pending' | 'resolved';
}

export interface AppState {
  screen: Screen;
  language: Language;
  accessibility: AccessibilityPrefs;
  student: StudentProfile | null;
  assessmentAnswers: AssessmentAnswers;
  assessmentResults: AssessmentResults | null;
  savedCareerIds: string[];
  selectedCareerId: string | null;
  actionPlan: ActionPlanItem[];
  guidanceRequests: GuidanceRequest[];
  isOfflineDemo: boolean;
  assessmentCompleted: boolean;
}
