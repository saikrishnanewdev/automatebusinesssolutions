import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
  ShieldCheck, UserPlus, UserMinus, Mail, MonitorSmartphone, Users,
  FileBarChart, CheckCircle2, MessageSquare, ArrowRight, AlertTriangle,
  PlugZap, IndianRupee,
} from 'lucide-react';

export const metadata = {
  title: 'Employee Access Register | Automate Business Solutions',
  description:
    'When an employee joins, HRMS, email and Windows login accounts are created from one place. When an employee leaves, all accounts are closed from one place.',
};

const whatsapp =
  'https://wa.me/917842656255?text=' +
  encodeURIComponent(
    'Hello Automate Business Solutions, I want a demo of Employee Access Register for my company.'
  );

const problems = [
  'HR creates the HRMS login. IT creates email. Someone else creates the computer login.',
  'When an employee leaves, every account must be remembered and closed one by one.',
  'If one account is forgotten, an ex-employee can still login to your company systems.',
];

const connections = [
  {
    icon: Users,
    title: 'Your HRMS',
    text: 'If your HRMS gives an API, we connect it one time with the API details from your HR or admin. Employee profile creates and disables automatically.',
  },
  {
    icon: Mail,
    title: 'Your Email',
    text: 'Zoho Mail, Google Workspace or Microsoft 365. Your mail admin approves the connection. No password sharing. Mailbox creates, disables and deletes automatically.',
  },
  {
    icon: MonitorSmartphone,
    title: 'Your Active Directory',
    text: 'Your IT gives the AD server, domain and one service account. We connect through a secure private connection. Windows login account creates, disables and deletes automatically.',
  },
];

const reports = [
  'Who has access to which application',
  'Ex-employees with access still active',
  'Pending removals with days pending, shown in red',
  'Joining and leaving checklists',
  'Full activity history of every change',
];

const plans = [
  { name: 'Small Team', employees: 'Up to 50 employees', price: '₹999' },
  { name: 'Growing Company', employees: 'Up to 200 employees', price: '₹1,999', featured: true },
  { name: 'Large Company', employees: 'Above 200 employees', price: '₹2,999' },
];

const faqs = [
  {
    q: 'What if our HRMS or application has no API?',
    a: 'Then automatic account creation is not possible in that application. Our system keeps it as a checklist task with a red alert until your team confirms removal, so nothing is forgotten.',
  },
  {
    q: 'Who pays for email licences?',
    a: 'Email licence cost is paid by your company directly to Zoho, Google or Microsoft. Our monthly price is only for Employee Access Register. One-time setup and connection charge is separate, based on your systems.',
  },
  {
    q: 'Do you store employee passwords?',
    a: 'No. We never store employee passwords. Temporary passwords are sent to the employee or admin, and the employee must change the password at first login.',
  },
  {
    q: 'How much time does setup take?',
    a: 'We connect your HRMS, mail and Active Directory one time with your admin. After setup, HR only adds an employee or marks an employee left. Accounts create and close automatically.',
  },
];

export default function EmployeeAccessRegisterPage() {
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
            Employee Access Register
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-secondary leading-relaxed max-w-3xl">
            When an employee joins, all accounts create from one place.
            When an employee leaves, all accounts close from one place.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <MessageSquare className="w-5 h-5" />
              <span>Request Live Demo on WhatsApp</span>
            </a>
            <a
              href="mailto:contact@automatebusinesssolutions.de5.net?subject=Employee%20Access%20Register%20Demo%20Request"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm border border-secondary text-bg-white font-medium hover:border-primary hover:text-primary transition-colors"
            >
              <Mail className="w-5 h-5" />
              <span>contact@automatebusinesssolutions.de5.net</span>
            </a>
          </div>
          <p className="mt-6 flex items-center gap-2 text-sm text-secondary">
            <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
            Live demo with real Windows login: account opens on joining, login fails after leaving.
          </p>
        </div>
      </section>

      {/* Problem */}
      <section className="py-20 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-primary shrink-0" />
            The problem in small companies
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

      {/* How it works */}
      <section className="py-20 px-6 sm:px-8 bg-bg-white border-y border-border-medium">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">How it works</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="border border-border-medium rounded-sm p-8 bg-bg-light">
              <UserPlus className="w-10 h-10 text-primary" />
              <h3 className="mt-4 text-xl font-bold">Employee joins</h3>
              <ol className="mt-4 space-y-3 text-base text-secondary leading-relaxed list-decimal list-inside">
                <li>HR clicks Add Employee and enters basic details.</li>
                <li>HRMS profile, company email and Windows login account create automatically.</li>
                <li>Temporary password goes to the employee or admin by email.</li>
                <li>Employee logins and changes the password.</li>
              </ol>
            </div>
            <div className="border border-border-medium rounded-sm p-8 bg-bg-light">
              <UserMinus className="w-10 h-10 text-primary" />
              <h3 className="mt-4 text-xl font-bold">Employee leaves</h3>
              <ol className="mt-4 space-y-3 text-base text-secondary leading-relaxed list-decimal list-inside">
                <li>HR clicks Mark Left.</li>
                <li>HRMS, email and Windows account disable immediately.</li>
                <li>Windows login fails for the ex-employee.</li>
                <li>Mailbox and AD account can be deleted later to free the licence.</li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Connections */}
      <section className="py-20 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight flex items-center gap-3">
            <PlugZap className="w-8 h-8 text-primary shrink-0" />
            Connects to your existing systems
          </h2>
          <p className="mt-4 text-base text-secondary leading-relaxed max-w-3xl">
            Our application is the control room. Your systems connect like plugins.
            One-time connection setup is done by us with your admin.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {connections.map((c) => (
              <div key={c.title} className="bg-bg-white border border-border-medium rounded-sm p-6 shadow-sm">
                <c.icon className="w-9 h-9 text-primary" />
                <h3 className="mt-4 text-lg font-bold">{c.title}</h3>
                <p className="mt-3 text-base text-secondary leading-relaxed">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reports */}
      <section className="py-20 px-6 sm:px-8 bg-dark text-bg-white">
        <div className="max-w-7xl mx-auto grid gap-10 lg:grid-cols-2 items-start">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight flex items-center gap-3">
              <FileBarChart className="w-8 h-8 text-accent shrink-0" />
              Reports owners can trust
            </h2>
            <p className="mt-4 text-base text-secondary leading-relaxed">
              Excel can store a list. It cannot remind, alert in red, or prove who removed
              access and when. Employee Access Register gives list, checklist, alert and
              history together.
            </p>
          </div>
          <ul className="space-y-4">
            {reports.map((r) => (
              <li key={r} className="flex items-start gap-3 text-base">
                <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight flex items-center gap-3">
            <IndianRupee className="w-8 h-8 text-primary shrink-0" />
            Simple monthly pricing
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={
                  plan.featured
                    ? 'bg-dark text-bg-white rounded-sm p-8 shadow-lg'
                    : 'bg-bg-white border border-border-medium rounded-sm p-8 shadow-sm'
                }
              >
                <h3 className="text-lg font-bold">{plan.name}</h3>
                <p className={`mt-2 text-sm ${plan.featured ? 'text-secondary' : 'text-secondary'}`}>
                  {plan.employees}
                </p>
                <p className="mt-6 text-4xl font-bold">
                  {plan.price}
                  <span className="text-base font-medium text-secondary"> / month</span>
                </p>
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8 w-full">
                  <span>Request Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-secondary leading-relaxed">
            One-time setup and connection charge is separate, based on your systems.
            Email licence cost is paid by your company directly to Zoho, Google or Microsoft.
          </p>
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
            See it live in 10 minutes
          </h2>
          <p className="mt-4 text-base text-secondary leading-relaxed">
            We will add a test employee, login to Windows, mark the employee left,
            and show login failing. Real demo, not slides.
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
