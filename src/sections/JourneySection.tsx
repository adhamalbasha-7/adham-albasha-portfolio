import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../components/SectionHeading';
import { journeyData } from '../data/portfolioData';

export const JourneySection: React.FC = () => {
  return (
    <section
      id="journey"
      className="py-20 sm:py-28 bg-[#101B35]/20 border-b border-[#E8EDF5]/[0.08]"
    >
      <div className="section-container">
        <SectionHeading
          eyebrow="Journey"
          title="Education, Training & Volunteer Experience"
        />

        <div className="relative border-l border-[#E8EDF5]/15 ml-2 sm:ml-4 space-y-9">
          {journeyData.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="relative pl-7 sm:pl-9"
            >
              <span className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-[#2878D0]" />

              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-semibold text-[#E8EDF5]">
                  {item.title}
                </h3>
                <span className="text-xs font-mono text-[#E8EDF5]/55">
                  {item.period}
                </span>
              </div>

              <div className="text-sm font-medium text-[#2878D0] mt-0.5">
                {item.organization}
              </div>

              <p className="mt-2 text-sm text-[#E8EDF5]/75 leading-relaxed max-w-3xl">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
