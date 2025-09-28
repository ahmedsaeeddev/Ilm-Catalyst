
'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { practiceQuestions } from '@/lib/practice-questions';
import type { QuizQuestion } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, BookCopy, ChevronLeft, ChevronRight, RotateCw } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';

const QUESTIONS_PER_SESSION = 10;

export default function PracticePage() {
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [score, setScore] = useState(0);

  // Memoize the shuffled questions for the session
  const sessionQuestions = useMemo(() => {
    return [...practiceQuestions].sort(() => 0.5 - Math.random()).slice(0, QUESTIONS_PER_SESSION);
  }, []);

  const handleAnswerSelect = (questionId: string, answer: string) => {
    setUserAnswers((prev) => ({ ...prev, [questionId]: answer }));
  };

  const goToNextQuestion = () => {
    if (currentQuestionIndex < sessionQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const goToPreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmitQuiz = () => {
    let correctAnswers = 0;
    sessionQuestions.forEach((q) => {
      if (userAnswers[q.id] === q.correctAnswer) {
        correctAnswers++;
      }
    });
    setScore(correctAnswers);
    setQuizFinished(true);
  };

  const restartQuiz = () => {
    setUserAnswers({});
    setCurrentQuestionIndex(0);
    setQuizFinished(false);
    setScore(0);
    // Note: This will not reshuffle the questions for the current session.
    // A full page reload would be needed for a new set of questions.
  };

  const progress = ((currentQuestionIndex + 1) / sessionQuestions.length) * 100;
  const currentQuestion = sessionQuestions[currentQuestionIndex];

  return (
    <div className="flex-grow flex flex-col p-4 md:p-6 lg:p-8 overflow-auto">
      <div className="max-w-4xl w-full mx-auto mb-4">
        <Link href="/" passHref>
          <Button variant="outline">
            <ArrowLeft className="mr-2" />
            Back to Chat
          </Button>
        </Link>
      </div>
      <Card className="max-w-4xl w-full mx-auto shadow-lg">
        <CardHeader>
          <div className="flex items-center gap-3">
            <BookCopy className="h-8 w-8 text-primary" />
            <div>
              <CardTitle className="font-headline text-2xl tracking-tight">Practice Questions</CardTitle>
              <CardDescription>Test your knowledge with these pre-prepared questions.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {quizFinished ? (
            <div className="text-center space-y-4 flex flex-col items-center">
              <h2 className="text-2xl font-bold">Quiz Complete!</h2>
              <p className="text-lg">You scored</p>
              <div className="relative w-32 h-32">
                <svg className="w-full h-full" viewBox="0 0 36 36">
                  <path
                    className="text-muted"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path
                    className="text-primary"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeDasharray={`${(score / sessionQuestions.length) * 100}, 100`}
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-3xl font-bold">{`${Math.round((score / sessionQuestions.length) * 100)}%`}</span>
                </div>
              </div>
              <p className="text-muted-foreground">{score} out of {sessionQuestions.length} correct</p>
              <Button onClick={restartQuiz}>
                <RotateCw className="mr-2" />
                Try Again
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              <div>
                <Progress value={progress} className="mb-2" />
                <p className="text-sm text-muted-foreground text-center">
                  Question {currentQuestionIndex + 1} of {sessionQuestions.length}
                </p>
              </div>
              <Separator />
              {currentQuestion && (
                <div className="space-y-4">
                  <h2 className="text-lg font-semibold">({currentQuestion.concept}) {currentQuestion.question}</h2>
                  <RadioGroup
                    onValueChange={(value) => handleAnswerSelect(currentQuestion.id, value)}
                    value={userAnswers[currentQuestion.id]}
                  >
                    {currentQuestion.options.map((option, i) => (
                      <div key={i} className="flex items-center space-x-3 p-3 rounded-lg border border-transparent hover:border-primary/50 hover:bg-accent transition-colors">
                        <RadioGroupItem value={option} id={`q${currentQuestion.id}-o${i}`} />
                        <Label htmlFor={`q${currentQuestion.id}-o${i}`} className="font-normal flex-1 cursor-pointer">{option}</Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>
              )}
              <div className="flex justify-between mt-6">
                <Button variant="outline" onClick={goToPreviousQuestion} disabled={currentQuestionIndex === 0}>
                  <ChevronLeft className="mr-2" />
                  Previous
                </Button>
                {currentQuestionIndex < sessionQuestions.length - 1 ? (
                  <Button onClick={goToNextQuestion} disabled={userAnswers[currentQuestion.id] === undefined}>
                    Next
                    <ChevronRight className="ml-2" />
                  </Button>
                ) : (
                  <Button onClick={handleSubmitQuiz} disabled={userAnswers[currentQuestion.id] === undefined}>
                    Finish Quiz
                  </Button>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
