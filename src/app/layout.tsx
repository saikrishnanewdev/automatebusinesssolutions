import type { Metadata } from 'next';
import './globals.css';
import ScrollToTopOnLoad from '@/components/ScrollToTopOnLoad';

export const metadata: Metadata = {
  title: 'Automate Business Solutions | Dynamic OMR, Employee Access Register, Apps & WhatsApp AI Automation',
  description: 'Automate Business Solutions builds Dynamic OMR for colleges and schools, Employee Access Register for employee account access management, native Windows & mobile applications, web portals, WhatsApp AI chatbots, and process automation.',
  icons: {
    icon: '/icon.svg',
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
  keywords: [
    'Automate',
    'Automate Business Solutions',
    'Dynamic OMR',
    'OMR Software',
    'Employee Access Register',
    'Employee Access Management',
    'Windows Desktop Applications',
    'Custom Mobile Applications',
    'Custom Web Applications',
    'WhatsApp AI Automation',
    'Process Automation'
  ],
  openGraph: {
    title: 'Automate Business Solutions | Dynamic OMR & Employee Access Register',
    description: 'Dynamic OMR application, Employee Access Register, native Windows & mobile applications, web portals, and WhatsApp AI automation.',
    type: 'website',
    siteName: 'Automate Business Solutions'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Automate Business Solutions | Dynamic OMR, Employee Access & Automation',
    description: 'Dynamic OMR, Employee Access Register, desktop and mobile applications, and WhatsApp AI automation.'
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-bg-light text-dark antialiased font-sans">
        <ScrollToTopOnLoad />
        {children}
      </body>
    </html>
  );
}
