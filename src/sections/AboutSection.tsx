import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, GraduationCap, Code2, ArrowRight } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { profileData } from '../data/portfolioData';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="bg-gradient-to-b from-[#101B35]/45 via-[#080B12] to-[#080B12] pt-16 pb-20 sm:pt-24 sm:pb-28 border-b border-[#E8EDF5]/[0.08]"
    >
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-12 pb-10 border-b border-[#E8EDF5]/[0.08] flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#E8EDF5] leading-tight">
              {profileData.name}
            </h1>
            <p className="mt-2 text-lg sm:text-xl font-medium text-[#2878D0]">
              {profileData.role}
            </p>
            <p className="mt-3 text-sm sm:text-base text-[#E8EDF5]/75 max-w-2xl leading-relaxed">
              {profileData.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/#projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2878D0] hover:bg-[#2065B3] text-[#E8EDF5] font-medium text-sm transition-colors duration-200"
            >
              Explore Projects
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#E8EDF5]/20 hover:border-[#2878D0] text-[#E8EDF5]/85 hover:text-[#E8EDF5] font-medium text-sm transition-colors duration-200"
            >
              Contact
            </Link>
          </div>
        </motion.div>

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
