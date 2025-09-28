'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, BrainCircuit, BookCopy, MessageSquare } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { IlmCatalystLogo } from '@/components/icons';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const heroImage = PlaceHolderImages.find(img => img.id === 'hero');
const feature1Image = PlaceHolderImages.find(img => img.id === 'feature1');
const feature2Image = PlaceHolderImages.find(img => img.id === 'feature2');
const feature3Image = PlaceHolderImages.find(img => img.id === 'feature3');

export default function LandingPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
      },
    },
  };

  const featureCards = [
    {
      icon: MessageSquare,
      title: 'Conversational Tutor',
      description: 'Engage with an AI tutor that provides instant, personalized help across any subject, adapting to your learning style.',
      image: feature1Image,
    },
    {
      icon: BrainCircuit,
      title: 'Quiz Wiz',
      description: 'Generate custom quizzes on any topic with varying difficulty levels to test your knowledge and prepare for exams.',
      image: feature2Image,
    },
    {
      icon: BookCopy,
      title: 'Offline Practice Packs',
      description: 'Download curated question packs for offline study, ensuring you can learn anytime, anywhere.',
      image: feature3Image,
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      {/* Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 50 }}
        className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-sm"
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center gap-2">
              <IlmCatalystLogo className="h-10 w-10" />
              <span className="text-xl font-bold tracking-tight">IlmCatalyst</span>
            </Link>
            <nav className="hidden md:flex items-center gap-2">
              <Button variant="ghost" asChild>
                <Link href="#features">Features</Link>
              </Button>
              <Button variant="ghost" asChild>
                <Link href="/practice">Practice</Link>
              </Button>
               <Button variant="ghost" asChild>
                <Link href="/quiz-wiz">Quiz Wiz</Link>
              </Button>
            </nav>
            <Button asChild>
              <Link href="/chat">Get Started</Link>
            </Button>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="flex-grow">
        {/* Hero Section */}
        <motion.section
          className="relative py-24 md:py-32 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="absolute inset-0 bg-grid-pattern opacity-5 dark:opacity-[0.08]"></div>
           <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background"></div>
          <div className="container mx-auto px-4 relative">
            <motion.div variants={containerVariants} initial="hidden" animate="visible">
              <motion.div variants={itemVariants}>
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-4 font-headline">
                  Your Personal AI Learning Companion
                </h1>
              </motion.div>
              <motion.p
                variants={itemVariants}
                className="max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground mb-8"
              >
                IlmCatalyst offers an adaptive learning journey aligned with Pakistan’s
                national curriculum. Chat with an AI tutor, generate quizzes, and access
                practice packs to excel in your studies.
              </motion.p>
              <motion.div variants={itemVariants}>
                <Button size="lg" asChild>
                  <Link href="/chat">
                    Start Learning Now <ArrowRight className="ml-2" />
                  </Link>
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </motion.section>
        
        {heroImage && (
             <motion.div 
                className="relative container mx-auto px-4 -mt-16"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
             >
                <div className="relative aspect-[16/8] rounded-xl overflow-hidden shadow-2xl shadow-primary/10 border">
                    <Image
                        src={heroImage.imageUrl}
                        alt={heroImage.description}
                        fill
                        className="object-cover"
                        data-ai-hint={heroImage.imageHint}
                        priority
                    />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
            </motion.div>
        )}


        {/* Features Section */}
        <motion.section
          id="features"
          className="py-24"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
        >
          <div className="container mx-auto px-4">
            <motion.div variants={itemVariants} className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight font-headline">
                A Smarter Way to Learn
              </h2>
              <p className="max-w-2xl mx-auto mt-4 text-muted-foreground">
                Everything you need to master complex topics and ace your exams, all in one place.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {featureCards.map((feature, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="bg-card border rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden group"
                >
                  <div className="p-8">
                    <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 text-primary mb-6">
                        <feature.icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-bold mb-2 font-headline">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                  {feature.image && (
                    <div className="aspect-[16/9] overflow-hidden">
                        <Image
                            src={feature.image.imageUrl}
                            alt={feature.image.description}
                            width={600}
                            height={400}
                            className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                            data-ai-hint={feature.image.imageHint}
                        />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>
      </main>

      {/* Footer */}
      <footer className="bg-muted/50 border-t">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center gap-2">
              <IlmCatalystLogo className="h-8 w-8" />
              <span className="font-semibold">IlmCatalyst</span>
            </div>
            <p className="text-sm text-muted-foreground mt-4 md:mt-0">
              &copy; {new Date().getFullYear()} IlmCatalyst. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
      
      {/* Background Grid Pattern CSS */}
      <style jsx global>{`
        .bg-grid-pattern {
          background-image: linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px),
                            linear-gradient(to bottom, hsl(var(--border)) 1px, transparent 1px);
          background-size: 3rem 3rem;
        }
      `}</style>
    </div>
  );
}
