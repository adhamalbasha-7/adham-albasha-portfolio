import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../components/SectionHeading';
import { skillsList } from '../data/portfolioData';

export const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="py-20 sm:py-28 border-b border-[#E8EDF5]/[0.08]">
      <div className="section-container">
        <SectionHeading
          eyebrow="Skills"
          title="Technical Skills & Foundations"
        />

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35 }}
          className="p-6 sm:p-8 rounded-xl bg-[#101B35]/45 border border-[#E8EDF5]/[0.09]"
        >
          <div className="flex flex-wrap gap-2.5 sm:gap-3">
            {skillsList.map((skillName) => (
              <span
                key={skillName}
                className="px-3.5 py-2 rounded-lg text-xs sm:text-sm font-mono bg-[#080B12]/75 text-[#E8EDF5]/90 border border-[#E8EDF5]/10 hover:border-[#2878D0]/50 transition-colors duration-200"
              >
                {skillName}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
