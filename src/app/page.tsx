
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Target,
  BarChart3,
  Users,
  Shield,
  Lightbulb,
  Plus,
  Minus,
  Star,
  CheckCircle,
} from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { IlmCatalystLogo } from '@/components/icons';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useAnimate, stagger } from 'framer-motion';

const AnimatedNumber = ({ value, isInt=true }: { value: number, isInt?: boolean }) => {
  const [scope, animate] = useAnimate();
  const isInView = useInView(scope, { once: true, margin: '-100px' });

  useEffect(() => {
    if (isInView) {
      animate(
        scope.current,
        {
          innerHTML: isInt ? value.toFixed(0) : value.toFixed(1),
        },
        {
          duration: 2,
          ease: 'easeOut',
          snap: {
            innerHTML: 1,
          },
        }
      );
    }
  }, [isInView, animate, value, isInt, scope]);

  return <span ref={scope}>0</span>;
};


const featureCards = [
  {
    icon: Lightbulb,
    title: 'AI-Powered Tutoring',
    description:
      'Our conversational AI tutor provides instant, personalized help to students, answering questions and explaining complex topics in multiple languages.',
  },
  {
    icon: Target,
    title: 'Adaptive Learning Paths',
    description:
      'The platform dynamically adjusts the difficulty and content based on student performance, ensuring each learner is challenged but not overwhelmed.',
  },
  {
    icon: BookOpen,
    title: 'Curriculum-Aligned Content',
    description:
      'Access a rich library of content curated to align with national and provincial curriculums, complete with practice questions and explanations.',
  },
  {
    icon: BarChart3,
    title: 'Insightful Analytics',
    description:
      'Track mastery levels, identify misconceptions, and gain a deep understanding of student progress with our detailed analytics dashboard.',
  },
];

const whyChooseUsItems = [
  'Personalized learning for every student',
  'Multi-language support (English, Urdu, etc.)',
  'Instant AI-driven assistance 24/7',
  'Real-time performance tracking',
  'Content aligned with local curriculums',
  'Engaging and interactive experience',
];

const pricingPlans = [
  {
    name: 'Student',
    price: 'Free',
    features: [
      'Access to all learning paths',
      'AI Conversational Tutor',
      'Personalized Content',
      'Track your progress',
      'Practice question packs',
    ],
    buttonText: 'Start Learning',
    buttonVariant: 'outline',
  },
  {
    name: 'Educator',
    price: 'Free',
    isFeatured: true,
    features: [
      'All Student features',
      'Create custom quizzes',
      'Monitor class progress',
      'Analytics dashboard',
      'Priority support',
    ],
    buttonText: 'Sign Up for Free',
    buttonVariant: 'default',
  },
  {
    name: 'Institution',
    price: 'Contact Us',
    features: [
      'All Educator features',
      'Custom curriculum integration',
      'Dedicated onboarding & support',
      'School-wide analytics',
      'Advanced security features',
    ],
    buttonText: 'Contact Sales',
    buttonVariant: 'outline',
  },
];

const testimonials = [
  {
    name: 'Ayesha Khan',
    role: 'Teacher, Beaconhouse School System',
    text: 'IlmCatalyst has been a game-changer for my classroom. The adaptive learning paths help me cater to the individual needs of my students like never before.',
    avatar: PlaceHolderImages.find(img => img.id === 'avatar1')?.imageUrl,
    imageHint: 'female professor'
  },
  {
    name: 'Bilal Ahmed',
    role: 'Grade 10 Student',
    text: "The AI tutor is amazing! I can ask it anything, anytime. It's like having a personal teacher whenever I'm stuck on a problem.",
    avatar: PlaceHolderImages.find(img => img.id === 'avatar2')?.imageUrl,
    imageHint: 'male student'
  },
  {
    name: 'Dr. Tariq Mahmood',
    role: 'Principal, Roots Millennium Schools',
    text: "This platform provides the data-driven insights we need to ensure every student is achieving their full potential. A truly innovative solution.",
    avatar: PlaceHolderImages.find(img => img.id === 'avatar3')?.imageUrl,
    imageHint: 'male administrator'
  },
];

const faqs = [
  {
    question: 'What subjects and grade levels does IlmCatalyst cover?',
    answer:
      'IlmCatalyst is designed to be adaptable across various subjects like Math, Science, and English, initially focusing on grades 6-12. We are continuously expanding our content to cover more subjects and levels based on the Pakistani national curriculum.',
  },
  {
    question: 'How does the AI adapt to each student?',
    answer:
      'Our AI uses a sophisticated model that analyzes student performance on quizzes, response times, and interactions. Based on this data, it infers mastery levels and adjusts the difficulty and focus of subsequent content to create a truly personalized learning journey.',
  },
  {
    question: 'Is IlmCatalyst free for students and educators?',
    answer:
      'Yes! Our core platform is completely free for individual students and educators. We believe in making high-quality, adaptive learning accessible to everyone. We offer custom, paid plans for institutions that require additional features like school-wide administration and dedicated support.',
  },
  {
    question: 'In which languages is the platform available?',
    answer:
      'Our AI tutor and content are available in multiple languages, including English and Urdu, with support for other regional languages like Punjabi, Sindhi, and Pashto being actively developed to ensure inclusivity.',
  },
  {
    question: 'How is student data kept private and secure?',
    answer:
      'We take data privacy very seriously. All user data is encrypted, and we adhere to strict privacy policies. Our platform is built on secure infrastructure to ensure that student information is always protected.',
  },
];

export default function LandingPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [scope, animate] = useAnimate();
  const heroInView = useInView(scope, { once: true });

  useEffect(() => {
    if (heroInView) {
      animate(
        '#hero-content > *',
        {
          opacity: [0, 1],
          y: [20, 0],
        },
        {
          duration: 0.5,
          delay: stagger(0.2),
        }
      );
      animate(
        '#hero-image',
        {
          opacity: [0, 1],
          scale: [0.8, 1],
        },
        {
          duration: 0.8,
          delay: 0.6,
          ease: 'easeOut',
        }
      );
    }
  }, [heroInView, animate]);

  const AnimatedSection = ({
    children,
    className,
  }: {
    children: React.ReactNode;
    className?: string;
  }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
      <motion.section
        ref={ref}
        className={className}
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        {children}
      </motion.section>
    );
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground dark:bg-[#0A0F21]">
      <style jsx global>{`
        .hero-bg {
          background-color: #2563eb;
          background-image: radial-gradient(circle at top right, rgba(127, 127, 213, 0.2) 0%, transparent 40%),
                            radial-gradient(circle at bottom left, rgba(127, 127, 213, 0.2) 0%, transparent 40%);
        }
        .dark .hero-bg {
          background-color: var(--primary);
        }
        .cta-bg {
           background-color: var(--primary);
        }
      `}</style>
      {/* Header */}
      <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-sm border-b border-border/50">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center gap-3">
              <IlmCatalystLogo className="h-10 w-10" />
              <span className="text-xl font-bold font-headline tracking-tight">
                IlmCatalyst
              </span>
            </Link>
            <nav className="hidden md:flex items-center gap-2">
              <Button variant="ghost" asChild>
                <Link href="#features">Features</Link>
              </Button>
              <Button variant="ghost" asChild>
                <Link href="#pricing">Pricing</Link>
              </Button>
              <Button variant="ghost" asChild>
                <Link href="#testimonials">Testimonials</Link>
              </Button>
               <Button variant="ghost" asChild>
                <Link href="#faq">FAQ</Link>
              </Button>
            </nav>
            <div className="flex items-center gap-2">
              <Button variant="ghost" asChild>
                <Link href="/auth">Sign In</Link>
              </Button>
              <Button asChild>
                <Link href="/chat">Get Started</Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {/* Hero Section */}
        <section ref={scope} className="relative hero-bg text-white py-28 md:py-40">
          <div className="container mx-auto px-6 relative z-10">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div id="hero-content">
                <h1 className="text-5xl md:text-6xl font-headline tracking-tighter mb-6">
                  Adaptive Learning for the Modern Student
                </h1>
                <p className="text-lg md:text-xl text-blue-100 mb-10 max-w-xl">
                  IlmCatalyst is a free, AI-powered platform that personalizes education, aligning with Pakistan's curriculum to help every student succeed.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" asChild className="bg-white text-primary hover:bg-gray-100">
                    <Link href="/chat">Start Your Journey <ArrowRight className="ml-2" /></Link>
                  </Button>
                  <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-primary" asChild>
                    <Link href="#features">Explore Features</Link>
                  </Button>
                </div>
              </div>
              <motion.div id="hero-image" className="hidden md:block">
                 {PlaceHolderImages.find(img => img.id === 'hero-dashboard') && (
                    <Image
                      src={PlaceHolderImages.find(img => img.id === 'hero-dashboard')!.imageUrl}
                      alt="A student interacting with the IlmCatalyst learning interface"
                      width={600}
                      height={400}
                      className="rounded-lg shadow-2xl"
                       data-ai-hint={PlaceHolderImages.find(img => img.id === 'hero-dashboard')!.imageHint}
                    />
                 )}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <AnimatedSection id="features" className="py-28">
          <div className="container mx-auto px-6">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-headline tracking-tight">
                A Smarter Way to Learn
              </h2>
              <p className="max-w-2xl mx-auto mt-6 text-muted-foreground text-lg">
                Our intelligent platform is packed with features designed to empower students and educators alike.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {featureCards.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-card border rounded-xl p-8 flex flex-col items-start gap-5 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                >
                  <div className="flex items-center justify-center h-14 w-14 rounded-lg bg-primary/10 text-primary">
                    <feature.icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-headline font-bold">{feature.title}</h3>
                  <p className="text-muted-foreground text-base flex-grow">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </AnimatedSection>
        
        {/* Why Choose Us Section */}
        <AnimatedSection className="py-28 bg-muted/30 dark:bg-card/20">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-headline tracking-tight mb-8">
                  Why Choose IlmCatalyst?
                </h2>
                <p className="text-muted-foreground text-lg mb-10">
                  We are committed to revolutionizing education in Pakistan by making personalized learning accessible to all. Here’s what makes us different:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
                  {whyChooseUsItems.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0" />
                      <span className="font-medium text-base">{item}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
              <motion.div 
                 initial={{ opacity: 0, scale: 0.9 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.8, ease: 'easeOut' }}
                 className="bg-card rounded-xl p-10 border"
              >
                <h3 className="text-3xl font-headline font-bold text-center mb-8 text-foreground">Our Impact So Far</h3>
                <div className="grid grid-cols-2 gap-10">
                  <div className="text-center">
                    <p className="text-5xl font-bold text-primary"><AnimatedNumber value={50} />k+</p>
                    <p className="text-muted-foreground mt-2">Questions Answered</p>
                  </div>
                   <div className="text-center">
                    <p className="text-5xl font-bold text-primary"><AnimatedNumber value={1200} />+</p>
                    <p className="text-muted-foreground mt-2">Active Students</p>
                  </div>
                  <div className="text-center">
                    <p className="text-5xl font-bold text-primary"><AnimatedNumber value={98.5} isInt={false}/>%</p>
                    <p className="text-muted-foreground mt-2">User Satisfaction</p>
                  </div>
                   <div className="text-center">
                    <p className="text-5xl font-bold text-primary"><AnimatedNumber value={100} />%</p>
                    <p className="text-muted-foreground mt-2">Free to Use</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </AnimatedSection>
        
        {/* Pricing Section */}
        <AnimatedSection id="pricing" className="py-28">
          <div className="container mx-auto px-6">
             <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-headline tracking-tight">
                Accessible to Everyone
              </h2>
              <p className="max-w-2xl mx-auto mt-6 text-muted-foreground text-lg">
                Our mission is to democratize education. Our core platform is free, with tailored options for institutions.
              </p>
            </div>
            <div className="grid lg:grid-cols-3 gap-8 items-center">
              {pricingPlans.map((plan, index) => (
                 <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className={`bg-card rounded-xl p-8 border ${plan.isFeatured ? 'border-primary shadow-2xl lg:scale-110' : 'border-border'}`}
                >
                  {plan.isFeatured && <div className="text-center mb-4"><span className="bg-primary text-primary-foreground px-3 py-1 text-sm font-semibold rounded-full">Most Popular</span></div>}
                  <h3 className="text-2xl font-headline font-bold text-center mb-2">{plan.name}</h3>
                  <p className="text-5xl font-bold text-center mb-8">{plan.price}</p>
                  <ul className="space-y-4 mb-10">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full" size="lg" variant={plan.buttonVariant as any}>
                    {plan.buttonText}
                  </Button>
                </motion.div>
              ))}
            </div>
          </div>
        </AnimatedSection>
        
        {/* Testimonials Section */}
        <AnimatedSection id="testimonials" className="py-28 bg-muted/30 dark:bg-card/20">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-headline tracking-tight">
                        Loved by Students and Teachers
                    </h2>
                    <p className="max-w-2xl mx-auto mt-6 text-muted-foreground text-lg">
                        Real stories from our growing community.
                    </p>
                </div>
                <div className="grid lg:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                         <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.15 }}
                            className="bg-card border rounded-xl p-8 flex flex-col"
                         >
                            <div className="flex text-yellow-400 mb-5">
                                {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 fill-current" />)}
                            </div>
                            <p className="text-muted-foreground text-base flex-grow mb-6">"{testimonial.text}"</p>
                            <div className="flex items-center gap-4">
                               {testimonial.avatar && (
                                 <Image src={testimonial.avatar} alt={testimonial.name} width={48} height={48} className="rounded-full" data-ai-hint={testimonial.imageHint} />
                               )}
                                <div>
                                    <p className="font-semibold">{testimonial.name}</p>
                                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </AnimatedSection>

        {/* FAQ Section */}
        <AnimatedSection id="faq" className="py-28">
          <div className="container mx-auto px-6 max-w-4xl">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-headline tracking-tight">
                Frequently Asked Questions
              </h2>
              <p className="max-w-2xl mx-auto mt-6 text-muted-foreground text-lg">
                Have questions? We've got answers.
              </p>
            </div>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-card border rounded-lg overflow-hidden"
                >
                  <button
                    onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                    className="w-full flex justify-between items-center text-left p-6 font-semibold text-lg"
                  >
                    <span>{faq.question}</span>
                    {activeFaq === index ? (
                      <Minus className="h-5 w-5" />
                    ) : (
                      <Plus className="h-5 w-5" />
                    )}
                  </button>
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: activeFaq === index ? 'auto' : 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 pt-0 text-muted-foreground">
                      <p>{faq.answer}</p>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* CTA Section */}
         <section className="cta-bg text-white">
            <div className="container mx-auto px-6 py-24 text-center">
                 <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                 >
                    <h2 className="text-4xl md:text-5xl font-headline tracking-tight mb-6">Ready to Ignite Your Learning Potential?</h2>
                    <p className="max-w-2xl mx-auto text-blue-100 mb-10 text-lg">
                        Join thousands of students and educators who are transforming education with IlmCatalyst. It's free, powerful, and built for you.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button size="lg" asChild className="bg-white text-primary hover:bg-gray-100">
                            <Link href="/chat">Get Started for Free</Link>
                        </Button>
                        <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-primary" asChild>
                           <Link href="/auth">I'm an Educator</Link>
                        </Button>
                    </div>
                </motion.div>
            </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-[#040615] text-gray-400">
        <div className="container mx-auto px-6 py-20">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
                <div className="col-span-2 md:col-span-1">
                     <Link href="/" className="flex items-center gap-3 mb-4">
                        <IlmCatalystLogo className="h-10 w-10" />
                        <span className="text-xl font-headline font-bold tracking-tight text-white">IlmCatalyst</span>
                    </Link>
                    <p className="text-sm mt-4">&copy; {new Date().getFullYear()} IlmCatalyst. All rights reserved.</p>
                </div>
                <div>
                    <h4 className="font-semibold font-headline text-white mb-4">Product</h4>
                    <ul className="space-y-3 text-sm">
                        <li><Link href="#features" className="hover:text-white">Features</Link></li>
                        <li><Link href="#pricing" className="hover:text-white">Pricing</Link></li>
                        <li><Link href="#testimonials" className="hover:text-white">Testimonials</Link></li>
                         <li><Link href="#faq" className="hover:text-white">FAQ</Link></li>
                    </ul>
                </div>
                 <div>
                    <h4 className="font-semibold font-headline text-white mb-4">Company</h4>
                    <ul className="space-y-3 text-sm">
                        <li><a href="#" className="hover:text-white">About Us</a></li>
                        <li><a href="#" className="hover:text-white">Blog</a></li>
                        <li><a href="#" className="hover:text-white">Careers</a></li>
                    </ul>
                </div>
                 <div>
                    <h4 className="font-semibold font-headline text-white mb-4">Support</h4>
                    <ul className="space-y-3 text-sm">
                        <li><a href="#" className="hover:text-white">Help Center</a></li>
                        <li><a href="#" className="hover:text-white">Contact Us</a></li>
                    </ul>
                </div>
                 <div>
                    <h4 className="font-semibold font-headline text-white mb-4">Legal</h4>
                    <ul className="space-y-3 text-sm">
                        <li><a href="#" className="hover:text-white">Terms of Service</a></li>
                        <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                    </ul>
                </div>
            </div>
        </div>
      </footer>
    </div>
  );
}
