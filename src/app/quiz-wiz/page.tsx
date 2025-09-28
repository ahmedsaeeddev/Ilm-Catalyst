
'use client';

import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { runGenerateQuiz } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Loader2, BrainCircuit, Sparkles, ArrowLeft } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { Progress } from '@/components/ui/progress';

const quizFormSchema = z.object({
  topic: z.string().min(3, 'Topic must be at least 3 characters long.'),
  difficulty: z.enum(['Easy', 'Medium', 'Hard']),
  numQuestions: z.coerce.number().int().min(1),
});

type QuizFormValues = z.infer<typeof quizFormSchema>;

interface QuizQuestion {
  question: string;
  options: string[];
  answer: string;
}

export default function QuizWizPage() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [quiz, setQuiz] = useState<QuizQuestion[] | null>(null);
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [score, setScore] = useState(0);

  const form = useForm<QuizFormValues>({
    resolver: zodResolver(quizFormSchema),
    defaultValues: {
      topic: '',
      difficulty: 'Medium',
      numQuestions: 5,
    },
  });
  
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const handleGenerateQuiz = async (values: QuizFormValues) => {
    setIsLoading(true);
    setQuiz(null);
    setUserAnswers({});
    setCurrentQuestionIndex(0);
    setQuizFinished(false);
    setScore(0);
    try {
      const result = await runGenerateQuiz(values);
      if (result.questions && result.questions.length > 0) {
        setQuiz(result.questions);
      } else {
        toast({
          title: 'Error',
          description: 'Could not generate a quiz for this topic. Please try another one.',
          variant: 'destructive',
        });
      }
    } catch (error) {
      console.error(error);
      toast({
        title: 'Error',
        description: 'An unexpected error occurred while generating the quiz.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnswerSelect = (questionIndex: number, answer: string) => {
    setUserAnswers((prev) => ({ ...prev, [questionIndex]: answer }));
  };

  const goToNextQuestion = () => {
    if (quiz && currentQuestionIndex < quiz.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const goToPreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmitQuiz = () => {
    if (!quiz) return;
    let correctAnswers = 0;
    quiz.forEach((q, index) => {
      if (userAnswers[index] === q.answer) {
        correctAnswers++;
      }
    });
    setScore(correctAnswers);
    setQuizFinished(true);
  };

  const resetQuiz = () => {
    setQuiz(null);
    form.reset();
  };

  const progress = quiz ? ((currentQuestionIndex + 1) / quiz.length) * 100 : 0;
  const currentQuestion = quiz?.[currentQuestionIndex];

  return (
    <div className="flex flex-col min-h-screen bg-background">
       <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-sm border-b">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-start h-16">
            <Link href="/" passHref>
              <Button variant="outline">
                <ArrowLeft className="mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </header>
        <main className="flex-grow flex flex-col p-4 md:p-6 lg:p-8 overflow-auto">
      <motion.div initial="hidden" animate="visible" variants={cardVariants} className="max-w-4xl w-full mx-auto">
      <Card className="shadow-lg">
        <CardHeader>
          <div className="flex items-center gap-3">
            <BrainCircuit className="h-8 w-8 text-primary" />
            <div>
              <CardTitle className="font-headline text-2xl tracking-tight">Quiz Wiz</CardTitle>
              <CardDescription>Generate a custom quiz on any topic, powered by Gemini.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {!quiz ? (
            <form onSubmit={form.handleSubmit(handleGenerateQuiz)} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="topic">Topic</Label>
                <Input
                  id="topic"
                  placeholder="e.g., 'React Hooks', 'The Solar System', 'World War II'"
                  {...form.register('topic')}
                />
                {form.formState.errors.topic && (
                  <p className="text-sm text-destructive">{form.formState.errors.topic.message}</p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <Label>Difficulty</Label>
                  <Controller
                    name="difficulty"
                    control={form.control}
                    render={({ field }) => (
                      <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex space-x-4">
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="Easy" id="easy" />
                          <Label htmlFor="easy">Easy</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="Medium" id="medium" />
                          <Label htmlFor="medium">Medium</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="Hard" id="hard" />
                          <Label htmlFor="hard">Hard</Label>
                        </div>
                      </RadioGroup>
                    )}
                  />
                </div>
                <div className="space-y-3">
                  <Label>Number of Questions</Label>
                   <Controller
                    name="numQuestions"
                    control={form.control}
                    render={({ field }) => (
                      <RadioGroup onValueChange={(val) => field.onChange(Number(val))} defaultValue={String(field.value)} className="flex space-x-4">
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="5" id="n5" />
                          <Label htmlFor="n5">5</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="7" id="n7" />
                          <Label htmlFor="n7">7</Label>
                        </div>
                         <div className="flex items-center space-x-2">
                          <RadioGroupItem value="11" id="n11" />
                          <Label htmlFor="n11">11</Label>
                        </div>
                      </RadioGroup>
                    )}
                  />
                </div>
              </div>

              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating Quiz...
                  </>
                ) : (
                   <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Generate Quiz
                  </>
                )}
              </Button>
            </form>
          ) : quizFinished ? (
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
                        strokeDasharray={`${(score / quiz.length) * 100}, 100`}
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        strokeLinecap="round"
                        />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-3xl font-bold">{`${Math.round((score / quiz.length) * 100)}%`}</span>
                    </div>
                </div>
                <p className="text-muted-foreground">{score} out of {quiz.length} correct</p>
                <Button onClick={resetQuiz}>Take Another Quiz</Button>
            </div>
          ) : (
            <div className="space-y-6">
              <div>
                <Progress value={progress} className="mb-2" />
                <p className="text-sm text-muted-foreground text-center">
                  Question {currentQuestionIndex + 1} of {quiz.length}
                </p>
              </div>

              <Separator />

              {currentQuestion && (
                <div className="space-y-4">
                  <h2 className="text-lg font-semibold">{currentQuestion.question}</h2>
                  <RadioGroup
                    onValueChange={(value) => handleAnswerSelect(currentQuestionIndex, value)}
                    value={userAnswers[currentQuestionIndex]}
                  >
                    {currentQuestion.options.map((option, i) => (
                      <div key={i} className="flex items-center space-x-2">
                        <RadioGroupItem value={option} id={`q${currentQuestionIndex}-o${i}`} />
                        <Label htmlFor={`q${currentQuestionIndex}-o${i}`} className="font-normal">{option}</Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>
              )}

              <div className="flex justify-between mt-6">
                <Button variant="outline" onClick={goToPreviousQuestion} disabled={currentQuestionIndex === 0}>
                  Previous
                </Button>
                {currentQuestionIndex < quiz.length - 1 ? (
                  <Button onClick={goToNextQuestion} disabled={userAnswers[currentQuestionIndex] === undefined}>
                    Next
                  </Button>
                ) : (
                  <Button onClick={handleSubmitQuiz} disabled={userAnswers[currentQuestionIndex] === undefined}>
                    Finish Quiz
                  </Button>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
      </motion.div>
      </main>
    </div>
  );
}
