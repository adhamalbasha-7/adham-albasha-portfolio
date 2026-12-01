import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, GraduationCap, Code2 } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { profileData } from '../data/portfolioData';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 sm:py-28 border-b border-[#E8EDF5]/[0.08]">
      <div className="section-container">
        <SectionHeading
          eyebrow="About"
          title="Background & Education"
        />

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7 space-y-5 text-base text-[#E8EDF5]/80 leading-relaxed"
          >
            {profileData.bio.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="lg:col-span-5 space-y-5 border-t lg:border-t-0 lg:border-l border-[#E8EDF5]/10 pt-6 lg:pt-0 lg:pl-10"
          >
            <div className="flex items-start gap-3.5">
              <MapPin className="w-5 h-5 text-[#2878D0] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-[#E8EDF5]/50">
                  Location
                </div>
                <div className="text-sm sm:text-base font-medium text-[#E8EDF5] mt-0.5">
                  {profileData.location}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <GraduationCap className="w-5 h-5 text-[#2878D0] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-[#E8EDF5]/50">
                  Education
                </div>
                <div className="text-sm sm:text-base font-medium text-[#E8EDF5] mt-0.5">
                  BSc Automatic Control &amp; Computer Engineering — University of Homs (2017–2024)
                </div>
                <div className="text-sm text-[#E8EDF5]/70 mt-1">
                  MSc Web Science — Syrian Virtual University (2025–2027, Expected)
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Code2 className="w-5 h-5 text-[#2878D0] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-[#E8EDF5]/50">
                  Focus
                </div>
                <div className="text-sm sm:text-base font-medium text-[#E8EDF5] mt-0.5">
                  {profileData.role}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
