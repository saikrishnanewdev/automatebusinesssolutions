"use client";

import React from 'react';
import { motion } from 'framer-motion';

const founders = [
  {
    name: 'Sai Krishna',
    qualification: 'B.Tech',
    role: 'DevOps Engineer',
    initials: 'SK',
  },
  {
    name: 'Charan Dasari',
    qualification: 'M.C.A.',
    role: 'Business Analyst',
    initials: 'CD',
  },
];

export default function Founders() {
  return (
    <section id="founders" className="py-space-12 bg-bg-light border-b border-border-medium scroll-mt-24">
      <div className="max-w-7xl mx-auto px-space-6 sm:px-space-8">
        <div className="text-left mb-space-10">
          <div className="text-xs font-semibold uppercase tracking-wider text-accent mb-space-2">
            Meet the founders
          </div>
          <h2 className="text-2xl sm:text-lg font-bold text-dark tracking-tight">
            The people behind Automate.
          </h2>
          <p className="text-base text-secondary mt-space-3 max-w-2xl">
            The two founders who design, build, and run the software we deliver.
          </p>
        </div>

        {/* Two cards side by side on every screen. On phones the avatar sits
            above the text so the full name, role and qualification stay
            visible — no truncation, no awkward hyphen breaks. */}
        <div className="grid grid-cols-2 gap-space-4 sm:gap-space-6 max-w-3xl">
          {founders.map((founder, index) => (
            <motion.div
              key={founder.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="card-token h-full p-space-5 sm:p-space-6"
            >
              <div className="flex flex-col items-start gap-space-3 sm:flex-row sm:items-center sm:gap-space-4">
                <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-dark text-bg-white flex items-center justify-center shrink-0 text-sm sm:text-[20px] font-bold">
                  {founder.initials}
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold text-dark text-base leading-snug">
                    {founder.name}
                  </h3>
                  <p className="text-sm text-secondary leading-snug">{founder.role}</p>
                  <p className="text-xs text-accent font-medium mt-1">
                    {founder.qualification} &middot; Co&#8209;founder
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
