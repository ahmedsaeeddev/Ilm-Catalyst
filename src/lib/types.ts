import type { GenerateSimplifiedExplanationOutput } from "@/ai/flows/generate-simplified-explanations";
import type { InferMasteryAndDetectMisconceptionsOutput } from "@/ai/flows/infer-mastery-and-detect-misconceptions";
import type { AdjustLearningPathOutput } from "@/ai/flows/adjust-learning-path-dynamically";
import type { CurateContentBasedOnAssessmentOutput } from "@/ai/flows/curate-content-based-on-assessment";
import { AskAboutDocumentOutput } from "@/ai/flows/ask-about-document";

export type Agent =
  | "Assessment"
  | "Content Curation"
  | "Language Bridge"
  | "Adaptation"
  | "Safety & Policy"
  | "Document Q&A"
  | "System"
  | "User";

export type Message = {
  id: string;
  agent: Agent;
  content: React.ReactNode;
  isLoading?: boolean;
};

export type ChatSession = {
  id: string;
  userId: string;
  startTime: string;
  messages: Message[];
  trace: TraceStep[];
  document?: {
    name: string;
    dataUri: string;
  }
}

export type TraceStep = {
  agent: Agent;
  input: any;
  output: AgentOutput | { status: string; reasoning: string };
  timestamp: string;
};

export type Language = "English" | "Urdu" | "Punjabi" | "Sindhi" | "Pashto";
export type ResponseLength = "Short" | "Medium" | "Detailed";

export type QuizQuestion = {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
  concept: string;
};

export type CurriculumData = {
  [key: string]: {
    [key:string]: string;
  };
};

export type AgentOutput =
  | GenerateSimplifiedExplanationOutput
  | InferMasteryAndDetectMisconceptionsOutput
  | AdjustLearningPathOutput
  | CurateContentBasedOnAssessmentOutput
  | AskAboutDocumentOutput;

export interface UserProfile {
  uid: string;
  streak: number;
  lastStreakUpdate: string; // ISO date string
}
