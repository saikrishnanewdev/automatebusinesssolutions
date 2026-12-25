"use client";

import React from 'react';
import { useAutoSlide } from './useAutoSlide';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ScanLine,
  ShieldCheck,
  Monitor,
  Smartphone,
  Globe,
  MessageSquare,
  Workflow,
  ArrowUpRight
} from 'lucide-react';

const services = [
  {
    id: 'dynamic-omr',
    icon: ScanLine,
    title: 'Dynamic OMR application',
    description: 'Generate OMR sheets, scan answer sheets, and get results with analysis for Standard, JEE Main, NEET, and custom patterns.',
    benefit: 'Fast, accurate exam results for colleges & schools',
    image: '/images/windows_apps.jpg',
    href: '/dynamic-omr',
    cta: 'Explore Dynamic OMR'
  },
  {
    id: 'employee-access-register',
    icon: ShieldCheck,
    title: 'Employee Access Register',
    description: 'Employee access management for small companies: create HRMS, email, and Windows login accounts when an employee joins, and close them when they leave.',
    benefit: 'No ex-employee account left active',
    image: '/images/web_apps.jpg',
    href: '/employee-access-register',
    cta: 'Explore Access Register'
  },
  {
    id: 'windows',
    icon: Monitor,
    title: 'Custom Windows applications',
    description: 'High-performance desktop software for Windows with native hardware support, offline capability, and deep OS integration.',
    benefit: 'Lightning-fast native desktop performance',
    image: '/images/windows_apps.jpg',
    href: '#contact',
    cta: 'Request a demo'
  },
  {
    id: 'mobile',
    icon: Smartphone,
    title: 'Custom mobile applications',
    description: 'Native iOS & Android mobile apps engineered for field operations, mobile sales, inventory tracking, and client portals.',
    benefit: 'Real-time mobile access for your team & clients',
    image: '/images/custom_apps.jpg',
    href: '#contact',
    cta: 'Request a demo'
  },
  {
    id: 'web',
    icon: Globe,
    title: 'Custom web applications',
    description: 'Scalable, modern web platforms and SaaS portals built for high security, speed, and seamless user experience.',
    benefit: 'Accessible from any browser anywhere',
    image: '/images/web_apps.jpg',
    href: '#contact',
    cta: 'Request a demo'
  },
  {
    id: 'whatsapp',
    icon: MessageSquare,
    title: 'WhatsApp AI & lead automation',
    description: '24/7 automated WhatsApp AI chatbots, lead capture engines, instant notification dispatches, and customer support workflows.',
    benefit: 'Capture & qualify leads automatically, 24/7',
    image: '/images/whatsapp_automation.jpg',
    href: '#contact',
    cta: 'Request a demo'
  },
  {
    id: 'manual',
    icon: Workflow,
    title: 'Universal manual process automation',
    description: 'Custom software scripts and background workers that eliminate Excel copy-pasting, report generation, and manual data tasks.',
    benefit: 'Save 20+ hours per week of manual labor',
    image: '/images/manual_automation.jpg',
    href: '#contact',
    cta: 'Request a demo'
  }
];

export default function Services() {
  const { ref: rowRef, handlers: rowHandlers } = useAutoSlide();
  return (
    <section id="services" className="py-space-12 bg-bg-light border-b border-border-medium scroll-mt-24">
      <div className="max-w-7xl mx-auto px-space-6 sm:px-space-8">

        <div className="text-left mb-space-10">
          <div className="text-xs font-semibold uppercase tracking-wider text-accent mb-space-2">
            Products, Services & Solutions
          </div>
          <h2 className="text-2xl sm:text-lg font-bold text-dark tracking-tight">
            Our products, and what we build & automate.
          </h2>
          <p className="text-base text-secondary mt-space-3 max-w-2xl">
            Our Dynamic OMR application and Employee Access Register, plus desktop, mobile, web, and automated WhatsApp AI workflows.
          </p>
          <p className="text-sm text-secondary mt-space-3">Swipe to see more &rarr;</p>
        </div>

        <div className="scroll-row" ref={rowRef} {...rowHandlers}>
          {services.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="card-token p-space-6 flex flex-col justify-between w-[85%] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
            >
              <div>
                <div className="relative w-full aspect-video rounded-sm overflow-hidden mb-space-4 border border-border-light bg-bg-light">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <div className="flex items-center gap-space-3 mb-space-3">
                  <div className="w-10 h-10 rounded-sm bg-bg-light border border-border-medium flex items-center justify-center shrink-0">
                    <service.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-base font-semibold text-dark">
                    {service.title}
                  </h3>
                </div>

                <p className="text-sm text-secondary mb-space-4 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div>
                <div className="inline-flex items-center gap-space-2 px-space-3 py-1.5 rounded-sm bg-bg-light border border-border-light text-dark text-xs font-medium mb-space-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                  <span>{service.benefit}</span>
                </div>

                <a
                  href={service.href}
                  className="flex items-center gap-space-2 text-sm font-medium text-primary hover:text-dark transition-colors"
                >
                  <span>{service.cta}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
