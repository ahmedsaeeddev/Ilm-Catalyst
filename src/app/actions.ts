
'use server';

import {
  generateSimplifiedExplanation,
  type GenerateSimplifiedExplanationInput,
} from '@/ai/flows/generate-simplified-explanations';
import {
  inferMasteryAndDetectMisconceptions,
  type InferMasteryAndDetectMisconceptionsInput,
} from '@/ai/flows/infer-mastery-and-detect-misconceptions';
import {
  adjustLearningPath,
  type AdjustLearningPathInput,
} from '@/ai/flows/adjust-learning-path-dynamically';
import {
  curateContentBasedOnAssessment,
  type CurateContentBasedOnAssessmentInput,
} from '@/ai/flows/curate-content-based-on-assessment';
import { conversationalTutor } from '@/ai/flows/conversational-tutor';
import { askAboutDocument } from '@/ai/flows/ask-about-document';
import { generateQuiz } from '@/ai/flows/generate-quiz';
import { textToSpeech } from '@/ai/flows/text-to-speech';
import type { GenerateQuizInput, GenerateQuizOutput } from '@/lib/quiz-types';
import type { TextToSpeechInput } from '@/lib/tts-types';
import { db, auth, storage } from '@/lib/firebase';
import { collection, doc, setDoc, getDocs, deleteDoc, query, orderBy, getDoc, where } from 'firebase/firestore';
import { updateProfile, User } from 'firebase/auth';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';


import type { Agent, ResponseLength, QuizQuestion, TraceStep, ChatSession, UserProfile } from '@/lib/types';
import { curriculumData } from '@/lib/mock-data';

export async function runConversationalTutor(
  message: string,
  gradeLevel: number,
  responseLength: ResponseLength
) {
  const trace: TraceStep[] = [];
  const addTrace = (agent: Agent, input: any, output: any) => {
    trace.push({ agent, input, output, timestamp: new Date().toISOString() });
  };

  const tutorInput = {
    message,
    gradeLevel,
    responseLength
  };
  const tutorOutput = await conversationalTutor(tutorInput);
  addTrace('Language Bridge', tutorInput, tutorOutput);

  return {
    finalOutput: tutorOutput.response,
    trace,
  };
}

export async function runAskAboutDocument(
  docUri: string,
  question: string,
) {
  const trace: TraceStep[] = [];
  const addTrace = (agent: Agent, input: any, output: any) => {
    trace.push({ agent, input, output, timestamp: new Date().toISOString() });
  };

  const input = { docUri, question };
  const output = await askAboutDocument(input);
  addTrace('Document Q&A', { question }, output); // Don't trace the whole data URI

  return {
    finalOutput: output.answer,
    trace,
  };
}


export async function runFullAgentWorkflow(
  userAnswer: string,
  question: QuizQuestion,
  language: any // Keep for compatibility, but not used
) {
  const trace: TraceStep[] = [];
  const addTrace = (agent: Agent, input: any, output: any) => {
    trace.push({ agent, input, output, timestamp: new Date().toISOString() });
  };

  // 1. Assessment Agent
  const assessmentInput: InferMasteryAndDetectMisconceptionsInput = {
    quizId: 'micro-quiz-1',
    studentId: 'student-123',
    answers: { [question.id]: userAnswer },
    curriculumContext: `The question is about '${question.concept}'. The correct answer is '${question.correctAnswer}'.`,
  };
  const assessmentOutput = await inferMasteryAndDetectMisconceptions(assessmentInput);
  addTrace('Assessment', assessmentInput, assessmentOutput);

  // 2. Adaptation Agent
  const adaptationInput: AdjustLearningPathInput = {
    accuracy: assessmentOutput.masteryLevel,
    timeOnTask: 60, // Mocked value
    hintsRequested: 0, // Mocked value
    currentDifficulty: 'Medium', // Mocked value
    masteryLevel: assessmentOutput.masteryLevel > 0.7 ? 'Proficient' : 'Beginner',
  };
  const adaptationOutput = await adjustLearningPath(adaptationInput);
  addTrace('Adaptation', adaptationInput, adaptationOutput);

  // 3. Content Curator Agent
  const curationInput: CurateContentBasedOnAssessmentInput = {
    assessmentResults: JSON.stringify(assessmentOutput),
    adaptationRecommendations: JSON.stringify(adaptationOutput),
    curriculumData: JSON.stringify(curriculumData),
  };
  const curationOutput = await curateContentBasedOnAssessment(curationInput);
  addTrace('Content Curation', '...', curationOutput); // Input is too large, summarizing

  // 4. Safety & Policy Agent (Simulated)
  const safetyInput = { content: curationOutput.relevantContent };
  const isSafe = !/unsafe|off-topic/.test(curationOutput.relevantContent); // Simple mock check
  const safetyOutput = {
    status: isSafe ? 'Passed' : 'Failed',
    reasoning: isSafe ? 'Content is within curriculum scope.' : 'Content is off-topic.',
  };
  addTrace('Safety & Policy', safetyInput, safetyOutput);

  if (!isSafe) {
    throw new Error('Content failed safety check.');
  }

  // 5. Language Bridge Agent
  const bridgeInput: GenerateSimplifiedExplanationInput = {
    concept: curationOutput.relevantContent,
    gradeLevel: 8, // Mocked value
    language: 'English', // Defaulting to English as language is auto-detected now
  };
  const bridgeOutput = await generateSimplifiedExplanation(bridgeInput);
  addTrace('Language Bridge', bridgeInput, bridgeOutput);

  return {
    finalOutput: bridgeOutput.simplifiedExplanation,
    trace,
  };
}


export async function saveSessionToFirestore(userId: string, session: ChatSession) {
  try {
    const sessionWithUser = { ...session, userId };
    const sessionRef = doc(db, 'chats_backup', session.id);
    await setDoc(sessionRef, sessionWithUser);
  } catch (error) {
    console.error("Error saving session to Firestore: ", error);
  }
}

export async function loadSessionsFromFirestore(userId: string): Promise<ChatSession[]> {
  try {
    const sessionsRef = collection(db, 'chats_backup');
    const q = query(sessionsRef, where('userId', '==', userId), orderBy('startTime', 'asc'));
    const querySnapshot = await getDocs(q);
    const sessions = querySnapshot.docs.map(doc => doc.data() as ChatSession);
    return sessions;
  } catch (error) {
    console.error("Error loading sessions from Firestore: ", error);
    return [];
  }
}

export async function deleteSessionFromFirestore(userId: string, sessionId: string) {
  try {
    const sessionRef = doc(db, 'chats_backup', sessionId);
    await deleteDoc(sessionRef);
  } catch (error) {
    console.error("Error deleting session from Firestore: ", error);
  }
}

export async function updateUserProfile(profileData: { displayName?: string, photoURL?: string }): Promise<{ uid: string, email: string | null, displayName: string | null, photoURL: string | null }> {
  const user = auth.currentUser;
  if (user) {
    await updateProfile(user, profileData);
    // We need to return a serializable user object, not the Firebase User object itself.
    const { uid, email, displayName, photoURL } = user;
    return { uid, email, displayName, photoURL };
  }
  throw new Error("User not authenticated");
}


export async function uploadProfileImage(userId: string, file: File): Promise<string> {
  const storageRef = ref(storage, `profile-images/${userId}/${file.name}`);
  await uploadBytes(storageRef, file);
  const downloadURL = await getDownloadURL(storageRef);
  return downloadURL;
}

export async function runGenerateQuiz(input: GenerateQuizInput): Promise<GenerateQuizOutput> {
  return await generateQuiz(input);
}

export async function getUserProfile(userId: string): Promise<UserProfile | null> {
  try {
    const profileRef = doc(db, 'userProfiles', userId);
    const docSnap = await getDoc(profileRef);
    if (docSnap.exists()) {
      return docSnap.data() as UserProfile;
    }
    return null;
  } catch (error) {
    console.error("Error getting user profile:", error);
    return null;
  }
}

export async function updateUserProfileData(userId: string, data: Partial<UserProfile>): Promise<void> {
  try {
    const profileRef = doc(db, 'userProfiles', userId);
    await setDoc(profileRef, data, { merge: true });
  } catch (error) {
    console.error("Error updating user profile:", error);
  }
}

export async function runTextToSpeech(text: string): Promise<string> {
  const result = await textToSpeech({ text });
  return result.audioDataUri;
}
