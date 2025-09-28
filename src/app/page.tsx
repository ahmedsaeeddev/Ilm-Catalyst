'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import {
  ArrowRight,
  BookCopy,
  ShieldCheck,
  BarChart2,
  Users,
  CheckCircle,
  Star,
  Plus,
  Minus,
} from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { IlmCatalystLogo } from '@/components/icons';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useAnimate, stagger } from 'framer-motion';

const AnimatedNumber = ({ value }: { value: number }) => {
  const [scope, animate] = useAnimate();
  const isInView = useInView(scope, { once: true, margin: '-100px' });

  useEffect(() => {
    if (isInView) {
      animate(
        'span',
        {
          innerHTML: value.toFixed(0),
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
  }, [isInView, animate, value]);

  return <span ref={scope}>0</span>;
};

// SVG Icons for features where lucide-react doesn't have a perfect match
const AssignmentIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M14 2V8H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M16 13H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M16 17H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M10 9H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const QuizManagementIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M8 18H5C4.46957 18 3.96086 17.7893 3.58579 17.4142C3.21071 17.0391 3 16.5304 3 16V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V10"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M17 19.5C18.3807 19.5 19.5 18.3807 19.5 17C19.5 15.6193 18.3807 14.5 17 14.5C15.6193 14.5 14.5 15.6193 14.5 17C14.5 18.3807 15.6193 19.5 17 19.5Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M21 21L19 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M7 8H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M7 12H12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const DocumentCertificationIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M13 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V9"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M13 2V9H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M11 17L9 15L7 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M9 15V11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const featureCards = [
  {
    icon: BookCopy,
    title: 'Course Management',
    description:
      'A centralized hub for all your learning materials, making it easy to organize and access course content.',
  },
  {
    icon: AssignmentIcon,
    title: 'Assignment System',
    description:
      'Streamline the entire assignment process, from creation and distribution to submission and grading.',
  },
  {
    icon: QuizManagementIcon,
    title: 'Quiz Management',
    description:
      'Design engaging quizzes with various question types to assess understanding and retention.',
  },
  {
    icon: BarChart2,
    title: 'Analytics & Reports',
    description:
      'Gain valuable insights into student performance and course effectiveness with detailed analytics.',
  },
  {
    icon: Users,
    title: 'Admission & Enrolment',
    description: 'Simplify the admissions process with intuitive online forms and automated workflows.',
  },
  {
    icon: ShieldCheck,
    title: 'Data Security',
    description:
      'Protect sensitive student and institutional data with robust security features and protocols.',
  },
  {
    icon: DocumentCertificationIcon,
    title: 'Document & Certification',
    description:
      'Manage important documents and issue digital certificates securely upon course completion.',
  },
  {
    icon: CheckCircle,
    title: 'Student/Parent Access',
    description:
      'Keep parents and students informed with dedicated portals for grades, attendance, and updates.',
  },
];

const securityFeatures = [
  { icon: ShieldCheck, text: 'End-to-end encryption' },
  { icon: CheckCircle, text: 'Data-loss protection' },
  { icon: Users, text: 'Role-based access' },
  { icon: BarChart2, text: 'Multi-factor authentication' },
];

const whyChooseUsItems = [
  'Course Management',
  'Advanced Security',
  'Cost-effective Solution',
  'Quiz Management',
  'Student-Parent Access',
  'Rich Budgeting',
  '24/7 Support',
  'Regular Updates',
];

const pricingPlans = [
  {
    name: 'Student',
    price: 'Free',
    features: [
      'Access to all courses',
      'Submit assignments',
      'Take quizzes',
      'View grades',
      'Mobile app access',
    ],
    buttonText: 'Sign Up Now',
    buttonVariant: 'outline',
  },
  {
    name: 'Instructor',
    price: 'Free',
    isFeatured: true,
    features: [
      'Create and manage courses',
      'Advanced quiz creation',
      'Automated grading',
      'Student analytics',
      'Priority email support',
    ],
    buttonText: 'Join For Free',
    buttonVariant: 'default',
  },
  {
    name: 'Institution',
    price: 'Contact Us',
    features: [
      'All instructor features',
      'Custom branding',
      'Bulk enrollment',
      'Dedicated account manager',
      'API access',
    ],
    buttonText: 'Contact Sales',
    buttonVariant: 'outline',
  },
];

const testimonials = [
  {
    name: 'Dr. Aisha Khan',
    role: 'Professor, LUMS',
    text: 'IlmCatalyst has transformed how I manage my courses. The analytics are incredibly insightful, and my students love the interactive quizzes.',
    avatar: PlaceHolderImages.find(img => img.id === 'avatar1')?.imageUrl,
    imageHint: 'female professor'
  },
  {
    name: 'Ali Raza',
    role: 'Student, NUST',
    text: "The platform is so easy to use. I can access all my materials and grades in one place, which helps me stay organized and on top of my studies.",
    avatar: PlaceHolderImages.find(img => img.id === 'avatar2')?.imageUrl,
    imageHint: 'male student'
  },
  {
    name: 'Fatima Ahmed',
    role: 'Administrator, IBA',
    text: "Implementing IlmCatalyst was seamless. The support team is fantastic, and it has significantly reduced our administrative workload.",
    avatar: PlaceHolderImages.find(img => img.id === 'avatar3')?.imageUrl,
    imageHint: 'female administrator'
  },
];

const faqs = [
  {
    question: 'Is my data secure on your platform?',
    answer:
      'Absolutely. We prioritize data security with end-to-end encryption, regular security audits, and robust data protection policies to ensure your information is always safe.',
  },
  {
    question: 'How does the free plan for instructors work?',
    answer:
      'Our free plan for instructors provides full access to our core teaching tools, including course creation, quiz management, and student analytics. We believe in empowering educators without a cost barrier.',
  },
  {
    question: 'Can I get a custom plan for my institution?',
    answer:
      'Yes, we offer custom plans tailored to the specific needs of your institution. Please contact our sales team to discuss your requirements, and we will create a package that works for you.',
  },
  {
    question: 'How does student billing work?',
    answer:
      'Students can access the platform for free. Any billing for courses or materials is handled directly by the institution or instructor, and our platform can integrate with your existing payment gateways.',
  },
  {
    question: 'Can I integrate existing course materials?',
    answer:
      'Yes, our platform supports a wide range of formats, making it easy to upload and integrate your existing documents, videos, and other course materials seamlessly.',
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
    <div className="flex flex-col min-h-screen bg-background text-foreground dark:bg-[#080B1E]">
      <style jsx global>{`
        .dark {
          --background: 224 71% 4%;
        }
        .hero-bg {
          background-color: #2563eb;
        }
        .dark .hero-bg {
          background-color: #2563eb;
        }
        .dark .cta-bg {
           background-color: #2563eb;
        }
      `}</style>
      {/* Header */}
      <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-sm border-b border-border/50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center gap-2">
              <IlmCatalystLogo className="h-10 w-10" />
              <span className="text-xl font-bold tracking-tight">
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
        <section ref={scope} className="relative hero-bg text-white py-24 md:py-32">
          <div className="container mx-auto px-4 relative z-10">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div id="hero-content">
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-4">
                  Complete Course Management For Modern Education
                </h1>
                <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-xl">
                  Streamline administrative tasks, empower instructors, and engage
                  students with our all-in-one educational platform.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" variant="secondary" asChild>
                    <Link href="/chat">Request a Demo</Link>
                  </Button>
                  <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-primary" asChild>
                    <Link href="#features">Learn More <ArrowRight className="ml-2" /></Link>
                  </Button>
                </div>
              </div>
              <motion.div id="hero-image" className="hidden md:block">
                 {PlaceHolderImages.find(img => img.id === 'hero-dashboard') && (
                    <Image
                      src={PlaceHolderImages.find(img => img.id === 'hero-dashboard')!.imageUrl}
                      alt="Dashboard preview"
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
        <AnimatedSection className="py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                Everything You Need In One Platform
              </h2>
              <p className="max-w-2xl mx-auto mt-4 text-muted-foreground">
                From course creation to student analytics, our platform is designed to
                meet the diverse needs of modern educational institutions.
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
                  className="bg-card border rounded-xl p-6 flex flex-col items-start gap-4 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                >
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10 text-primary">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm flex-grow">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </AnimatedSection>
        
        {/* Security Section */}
        <AnimatedSection className="bg-muted/30 dark:bg-card/20 py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                Built with Security & Trust In Mind
              </h2>
              <p className="max-w-2xl mx-auto mt-4 text-muted-foreground">
                Your data's integrity and privacy are our top priority.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {securityFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="flex flex-col items-center gap-3"
                >
                   <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 text-primary mb-2">
                     <feature.icon className="h-8 w-8" />
                   </div>
                  <p className="font-semibold">{feature.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </AnimatedSection>
        
        {/* Why Choose Us Section */}
        <AnimatedSection className="py-24">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">
                  Why Choose IlmCatalyst?
                </h2>
                <p className="text-muted-foreground mb-8">
                  We provide a comprehensive, user-friendly, and secure platform designed to enhance the educational experience for everyone involved.
                </p>
                <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                  {whyChooseUsItems.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                      <span className="font-medium">{item}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
              <motion.div 
                 initial={{ opacity: 0, scale: 0.9 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.8, ease: 'easeOut' }}
                 className="bg-blue-100/50 dark:bg-card rounded-xl p-8"
              >
                <h3 className="text-2xl font-bold text-center mb-6 text-foreground">Platform Statistics</h3>
                <div className="grid grid-cols-2 gap-8">
                  <div className="text-center">
                    <p className="text-4xl font-bold text-primary"><AnimatedNumber value={1200} />+</p>
                    <p className="text-muted-foreground">Active Students</p>
                  </div>
                   <div className="text-center">
                    <p className="text-4xl font-bold text-primary"><AnimatedNumber value={250} />+</p>
                    <p className="text-muted-foreground">Expert Instructors</p>
                  </div>
                  <div className="text-center">
                    <p className="text-4xl font-bold text-primary"><AnimatedNumber value={99.9} />%</p>
                    <p className="text-muted-foreground">Uptime Guarantee</p>
                  </div>
                   <div className="text-center">
                    <p className="text-4xl font-bold text-primary">24/7</p>
                    <p className="text-muted-foreground">Customer Support</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </AnimatedSection>
        
        {/* Pricing Section */}
        <AnimatedSection id="pricing" className="py-24 bg-muted/30 dark:bg-card/20">
          <div className="container mx-auto px-4">
             <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                Simple, Transparent Pricing
              </h2>
              <p className="max-w-2xl mx-auto mt-4 text-muted-foreground">
                Choose the plan that's right for you. No hidden fees, no surprises.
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
                    className={`bg-card rounded-xl p-8 border ${plan.isFeatured ? 'border-primary shadow-2xl scale-105' : 'border-border'}`}
                >
                  {plan.isFeatured && <div className="text-center mb-4"><span className="bg-primary text-primary-foreground px-3 py-1 text-sm font-semibold rounded-full">Most Popular</span></div>}
                  <h3 className="text-2xl font-bold text-center mb-2">{plan.name}</h3>
                  <p className="text-4xl font-extrabold text-center mb-6">{plan.price}</p>
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <CheckCircle className="h-5 w-5 text-green-500" />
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
        <AnimatedSection id="testimonials" className="py-24">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                        What Our Users Say
                    </h2>
                    <p className="max-w-2xl mx-auto mt-4 text-muted-foreground">
                        Thousands of educators and students trust IlmCatalyst.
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
                            className="bg-card border rounded-xl p-6 flex flex-col"
                         >
                            <div className="flex text-yellow-400 mb-4">
                                {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 fill-current" />)}
                            </div>
                            <p className="text-muted-foreground flex-grow mb-4">"{testimonial.text}"</p>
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
        <AnimatedSection className="py-24 bg-muted/30 dark:bg-card/20">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                Frequently Asked Questions
              </h2>
              <p className="max-w-2xl mx-auto mt-4 text-muted-foreground">
                Everything you need to know about our Course Management System.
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
                    className="w-full flex justify-between items-center text-left p-6 font-semibold"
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
                    <div className="p-6 pt-0 text-muted-foreground">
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
            <div className="container mx-auto px-4 py-20 text-center">
                 <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                 >
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Ready to Transform Your Educational Experience?</h2>
                    <p className="max-w-2xl mx-auto text-blue-100 mb-8">
                        Join thousands of educators and institutions who are revolutionizing course management, improving learning outcomes, and saving valuable time with IlmCatalyst.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button size="lg" variant="secondary" asChild>
                            <Link href="/chat">Get Started for Free</Link>
                        </Button>
                        <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-primary" asChild>
                           <Link href="#pricing">View Pricing</Link>
                        </Button>
                    </div>
                </motion.div>
            </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-[#040615] text-gray-400">
        <div className="container mx-auto px-4 py-16">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
                <div className="col-span-2 md:col-span-1">
                     <Link href="/" className="flex items-center gap-2 mb-4">
                        <IlmCatalystLogo className="h-10 w-10" />
                        <span className="text-xl font-bold tracking-tight text-white">IlmCatalyst</span>
                    </Link>
                    <p className="text-sm">&copy; {new Date().getFullYear()} IlmCatalyst. All rights reserved.</p>
                </div>
                <div>
                    <h4 className="font-semibold text-white mb-4">Product</h4>
                    <ul className="space-y-2 text-sm">
                        <li><Link href="#features" className="hover:text-white">Features</Link></li>
                        <li><Link href="#pricing" className="hover:text-white">Pricing</Link></li>
                        <li><Link href="#testimonials" className="hover:text-white">Testimonials</Link></li>
                         <li><Link href="#faq" className="hover:text-white">FAQ</Link></li>
                    </ul>
                </div>
                 <div>
                    <h4 className="font-semibold text-white mb-4">Company</h4>
                    <ul className="space-y-2 text-sm">
                        <li><a href="#" className="hover:text-white">About Us</a></li>
                        <li><a href="#" className="hover:text-white">Careers</a></li>
                        <li><a href="#" className="hover:text-white">Blog</a></li>
                    </ul>
                </div>
                 <div>
                    <h4 className="font-semibold text-white mb-4">Support</h4>
                    <ul className="space-y-2 text-sm">
                        <li><a href="#" className="hover:text-white">Help Center</a></li>
                        <li><a href="#" className="hover:text-white">Contact Us</a></li>
                        <li><a href="#" className="hover:text-white">Terms of Service</a></li>
                    </ul>
                </div>
                 <div>
                    <h4 className="font-semibold text-white mb-4">Legal</h4>
                    <ul className="space-y-2 text-sm">
                        <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                        <li><a href="#" className="hover:text-white">Cookie Policy</a></li>
                    </ul>
                </div>
            </div>
        </div>
      </footer>
    </div>
  );
}
