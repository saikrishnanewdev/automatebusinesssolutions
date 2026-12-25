"use client";

import React from 'react';
import Logo from './Logo';
import { ShieldCheck, Mail, MapPin, Globe, MessageSquare } from 'lucide-react';

const links = [
  { name: 'Services', href: '/#services' },
  { name: 'Employee Access Register', href: '/employee-access-register' },
  { name: 'Dynamic OMR', href: '/dynamic-omr' },
  { name: 'Clients', href: '/#clients' },
  { name: 'Founders', href: '/#founders' },
  { name: 'Contact us', href: '/#contact' },
];

export default function Footer() {
  return (
    <footer className="bg-dark text-bg-white border-t border-secondary/30">
      <div className="max-w-7xl mx-auto px-space-6 sm:px-space-8 py-space-12 relative z-10">
        <div className="grid gap-space-8 sm:grid-cols-2 lg:grid-cols-12 text-left">

          {/* Logo & Tagline */}
          <div className="lg:col-span-4 space-y-space-3">
            <Logo size="md" onDark />
            <p className="text-sm text-secondary leading-relaxed">
              Automate Business Solutions builds Dynamic OMR for colleges and schools, Employee Access Register for employee account access management, native Windows & mobile applications, web portals, WhatsApp AI chatbots, and process automation to eliminate manual business work.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2 space-y-space-3">
            <h3 className="font-semibold text-bg-white text-base">Navigation</h3>
            <nav className="flex flex-col space-y-space-2">
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm text-secondary hover:text-primary transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-4 space-y-space-3 min-w-0">
            <h3 className="font-semibold text-bg-white text-base">Contact</h3>
            <div className="space-y-space-2 text-sm text-secondary">
              <div className="flex items-start gap-space-2 min-w-0">
                <Globe className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <a href="https://automatebusinesssolutions.de5.net" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors break-all min-w-0">
                  automatebusinesssolutions.de5.net
                </a>
              </div>
              <div className="flex items-start gap-space-2 min-w-0">
                <Mail className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <a href="mailto:contact@automatebusinesssolutions.de5.net" className="hover:text-primary transition-colors break-all min-w-0">
                  contact@automatebusinesssolutions.de5.net
                </a>
              </div>
              <div className="flex items-start gap-space-2 min-w-0">
                <MessageSquare className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <a href="https://wa.me/17376677249" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors break-words">
                  +1 737 667 7249 (WhatsApp)
                </a>
              </div>
              <div className="flex items-center gap-space-2 min-w-0">
                <MapPin className="w-4 h-4 text-accent shrink-0" />
                <span>Kakinada, Andhra Pradesh 533005</span>
              </div>
            </div>
          </div>

          {/* Certifications & Quality */}
          <div className="lg:col-span-2 space-y-space-3">
            <h3 className="font-semibold text-bg-white text-base">Quality & standards</h3>
            <div className="space-y-space-2 text-sm text-secondary">
              <div className="flex items-center gap-space-2">
                <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
                <span>Enterprise grade security</span>
              </div>
              <div className="flex items-center gap-space-2">
                <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
                <span>Custom database architecture</span>
              </div>
              <div className="flex items-center gap-space-2">
                <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
                <span>24/7 background automation</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-space-10 pt-space-6 border-t border-secondary/30 flex flex-col sm:flex-row items-center justify-between text-xs text-secondary gap-space-4">
          <p>
            © {new Date().getFullYear()} Automate Business Solutions. All rights reserved.
          </p>
          <div className="flex items-center space-x-space-4">
            <a href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="/terms" className="hover:text-primary transition-colors">Terms</a>
            <a href="/#contact" className="hover:text-primary transition-colors">Contact</a>
            <a href="/#services" className="hover:text-primary transition-colors">Services</a>
          </div>
        </div>
      </div>
    </footer>
  );
}