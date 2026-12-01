import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../components/SectionHeading';
import { skillGroups } from '../data/portfolioData';

export const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="py-20 sm:py-28 border-b border-[#E8EDF5]/[0.08]">
      <div className="section-container">
        <SectionHeading
          eyebrow="Skills"
          title="Technical Skills & Foundations"
        />

        <div className="divide-y divide-[#E8EDF5]/10 border-t border-b border-[#E8EDF5]/10">
          {skillGroups.map((group, catIdx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: catIdx * 0.05 }}
              className="py-6 sm:py-7 grid md:grid-cols-12 gap-4 md:gap-8 items-center"
            >
              <div className="md:col-span-4">
                <h3 className="text-base font-semibold text-[#E8EDF5]">
                  {group.title}
                </h3>
              </div>

              <div className="md:col-span-8 flex flex-wrap gap-2">
                {group.items.map((skillName) => (
                  <span
                    key={skillName}
                    className="px-3 py-1.5 rounded-lg text-xs sm:text-sm font-mono bg-[#101B35]/70 text-[#E8EDF5]/90 border border-[#E8EDF5]/10"
                  >
                    {skillName}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
