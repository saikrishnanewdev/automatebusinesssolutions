import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
  ScanLine, FileSpreadsheet, Printer, KeyRound, BarChart3, CheckCircle2,
  MessageSquare, ArrowRight, AlertTriangle, GraduationCap, Layers,
  Settings2, Mail, BadgeCheck,
} from 'lucide-react';

export const metadata = {
  title: 'Dynamic OMR Generation | Automate Business Solutions',
  description:
    'Create OMR sheets, scan filled sheets, and get results with analysis. Standard 50-200 questions, custom designer 20-300 questions, JEE Main 75 and NEET 180 patterns for colleges and schools.',
};

const whatsapp =
  'https://wa.me/917842656255?text=' +
  encodeURIComponent(
    'Hello Automate Business Solutions, I want a demo of Dynamic OMR Generation for my college/school.'
  );

const problems = [
  'Teachers spend hours checking OMR sheets by hand, and mistakes happen in marks and totals.',
  'Ready-made OMR sheets do not match your test pattern, question count, or college header.',
  'Results come late, so students and parents wait, and subject-wise analysis is difficult.',
];

const patterns = [
  {
    icon: FileSpreadsheet,
    title: 'Standard Sheets',
    text: '50 to 200 questions for regular college and school tests. Standard 160 covers the EAMCET pattern.',
  },
  {
    icon: GraduationCap,
    title: 'JEE Main 75',
    text: 'JEE Main pattern with Section A multiple-choice questions and Section B numerical questions.',
  },
  {
    icon: GraduationCap,
    title: 'NEET 180',
    text: 'Ready NEET preset with 180 questions, so medical entrance practice tests start quickly.',
  },
  {
    icon: Settings2,
    title: 'Custom Sheet Designer',
    text: 'Design your own sheet from 20 to 300 questions. Set questions, options, and layout as per your test.',
  },
];

const features = [
  'College name, logo and place in the sheet header',
  'Set A, Set B and Set C question paper sets',
  'Print-ready OMR sheets generated in the Windows application',
  'Scan filled sheets and read answers automatically',
  'Answer key entry and strict complete-bubbling checking',
  'Correct, Wrong, Invalid and Unattempted counts for every student',
  'Configurable negative marking for every test',
  'Results with percentile, analysis and report cards',
];

const steps = [
  {
    title: 'Define the test',
    text: 'Choose Standard, JEE Main, NEET, or your custom design. Set question count, sets, and marking rules.',
  },
  {
    title: 'Generate and print',
    text: 'Generate print-ready OMR sheets with your college name, logo and place. Print and conduct the exam.',
  },
  {
    title: 'Scan and read',
    text: 'Scan the filled sheets. The application reads the bubbles and checks them against your answer key.',
  },
  {
    title: 'Results and analysis',
    text: 'Get student results with percentile, subject analysis and report cards. No manual checking.',
  },
];

const faqs = [
  {
    q: 'Is this a Windows application?',
    a: 'Yes. Dynamic OMR Generation is a Windows application for colleges and schools. It works in your office with your printer and scanner.',
  },
  {
    q: 'Which exam patterns are supported?',
    a: 'Standard sheets from 50 to 200 questions, JEE Main 75, NEET 180, and a custom sheet designer from 20 to 300 questions. Standard 160 covers the EAMCET pattern.',
  },
  {
    q: 'What happens if a student bubbles incompletely or bubbles two options?',
    a: 'Checking is strict. Incomplete or multiple bubbling is treated as invalid for that question, as per your marking rules. Correct, Wrong, Invalid and Unattempted are shown separately.',
  },
  {
    q: 'Can we set negative marking?',
    a: 'Yes. Negative marking is configurable for every test, so you can follow your college or exam pattern rules.',
  },
  {
    q: 'What is the price?',
    a: 'Dynamic OMR Generation comes with a lifetime license. Contact us on WhatsApp or email for pricing and a live demo for your college or school.',
  },
];

export default function DynamicOmrPage() {
  return (
    <main className="min-h-screen bg-bg-light text-dark selection:bg-primary selection:text-bg-white">
      <Navbar />

      {/* Hero */}
      <section className="bg-dark text-bg-white pt-36 pb-20 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <p className="text-sm font-semibold tracking-wide text-accent uppercase">
            Automate Business Solutions · Product
          </p>
          <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight max-w-4xl">
            Dynamic OMR Generation
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-secondary leading-relaxed max-w-3xl">
            Create OMR sheets, scan filled sheets, and get results with analysis.
            Built for colleges and schools conducting JEE, NEET, EAMCET and regular tests.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <MessageSquare className="w-5 h-5" />
              <span>Request Demo on WhatsApp</span>
            </a>
            <a
              href="mailto:contact@automatebusinesssolutions.de5.net?subject=Dynamic%20OMR%20Generation%20Demo%20Request"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm border border-secondary text-bg-white font-medium hover:border-primary hover:text-primary transition-colors"
            >
              <Mail className="w-5 h-5" />
              <span>contact@automatebusinesssolutions.de5.net</span>
            </a>
          </div>
          <p className="mt-6 flex items-center gap-2 text-sm text-secondary">
            <BadgeCheck className="w-4 h-4 text-accent shrink-0" />
            Windows application with lifetime license. Contact us for pricing and demo.
          </p>
          <div className="mt-10 relative w-full max-w-4xl aspect-video rounded-sm overflow-hidden border border-border-medium">
            <Image
              src="/images/dynamic-omr.svg"
              alt="Dynamic OMR sheet with results and analysis"
              fill
              sizes="(max-width: 768px) 100vw, 896px"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="py-20 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-primary shrink-0" />
            The problem with manual OMR checking
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {problems.map((p) => (
              <div key={p} className="bg-bg-white border border-border-medium rounded-sm p-6 shadow-sm">
                <p className="text-base text-secondary leading-relaxed">{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Patterns */}
      <section className="py-20 px-6 sm:px-8 bg-bg-white border-y border-border-medium">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight flex items-center gap-3">
            <Layers className="w-8 h-8 text-primary shrink-0" />
            Sheets for every test pattern
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {patterns.map((c) => (
              <div key={c.title} className="border border-border-medium rounded-sm p-6 bg-bg-light">
                <c.icon className="w-9 h-9 text-primary" />
                <h3 className="mt-4 text-lg font-bold">{c.title}</h3>
                <p className="mt-3 text-base text-secondary leading-relaxed">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight flex items-center gap-3">
            <ScanLine className="w-8 h-8 text-primary shrink-0" />
            How it works
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <div key={s.title} className="bg-bg-white border border-border-medium rounded-sm p-6 shadow-sm">
                <p className="text-sm font-semibold text-primary">Step {i + 1}</p>
                <h3 className="mt-2 text-lg font-bold">{s.title}</h3>
                <p className="mt-3 text-base text-secondary leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3 text-base text-secondary">
            <p className="flex items-start gap-3">
              <Printer className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              Print-ready sheets with your college header, ready for your printer.
            </p>
            <p className="flex items-start gap-3">
              <KeyRound className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              Answer key checking with strict complete-bubbling rules.
            </p>
            <p className="flex items-start gap-3">
              <BarChart3 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              Percentile, analysis and report cards for every test.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6 sm:px-8 bg-dark text-bg-white">
        <div className="max-w-7xl mx-auto grid gap-10 lg:grid-cols-2 items-start">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Everything needed for OMR exams
            </h2>
            <p className="mt-4 text-base text-secondary leading-relaxed">
              From sheet generation to final report card, Dynamic OMR Generation
              covers the complete exam workflow in one Windows application.
            </p>
          </div>
          <ul className="space-y-4">
            {features.map((f) => (
              <li key={f} className="flex items-start gap-3 text-base">
                <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Pricing / License */}
      <section className="py-20 px-6 sm:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Lifetime license
          </h2>
          <p className="mt-4 text-base text-secondary leading-relaxed">
            One application for your college or school OMR exams, with a lifetime license.
            Contact us for pricing and a live demo with your own test pattern.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <MessageSquare className="w-5 h-5" />
              <span>WhatsApp +91 78426 56255</span>
            </a>
            <a
              href="mailto:contact@automatebusinesssolutions.de5.net?subject=Dynamic%20OMR%20Generation%20Pricing"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm border border-border-medium bg-bg-white font-medium hover:border-primary hover:text-primary transition-colors"
            >
              <Mail className="w-5 h-5" />
              <span>Ask for Pricing</span>
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6 sm:px-8 bg-bg-white border-t border-border-medium">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Common questions</h2>
          <div className="mt-10 space-y-8">
            {faqs.map((f) => (
              <div key={f.q}>
                <h3 className="text-lg font-bold">{f.q}</h3>
                <p className="mt-2 text-base text-secondary leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 sm:px-8 bg-dark text-bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            See Dynamic OMR live
          </h2>
          <p className="mt-4 text-base text-secondary leading-relaxed">
            We will generate a sheet for your pattern, scan a filled sheet,
            and show results with analysis.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <MessageSquare className="w-5 h-5" />
              <span>WhatsApp +91 78426 56255</span>
            </a>
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm border border-secondary text-bg-white font-medium hover:border-primary hover:text-primary transition-colors"
            >
              <span>Contact Automate Business Solutions</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
