import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, GraduationCap, Code2, ArrowRight } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { profileData } from '../data/portfolioData';
import profilePhoto from '../assets/profile-photo.jpg';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="bg-gradient-to-b from-[#101B35]/45 via-[#080B12] to-[#080B12] pt-12 pb-16 sm:pt-20 sm:pb-24 border-b border-[#E8EDF5]/[0.08]"
    >
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-10 pb-8 sm:mb-12 sm:pb-10 border-b border-[#E8EDF5]/[0.08] flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-8"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-6 min-w-0">
            <div className="w-24 h-28 sm:w-28 sm:h-32 rounded-xl overflow-hidden bg-[#101B35] border border-[#2878D0]/45 shrink-0 shadow-sm">
              <img
                src={profilePhoto}
                alt="Adham Albasha"
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="min-w-0">
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#E8EDF5] leading-tight break-words">
                {profileData.name}
              </h1>
              <p className="mt-1.5 text-lg sm:text-xl font-medium text-[#2878D0]">
                {profileData.role}
              </p>
              <p className="mt-2.5 text-sm sm:text-base text-[#E8EDF5]/75 max-w-2xl leading-relaxed">
                {profileData.tagline}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/#projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2878D0] hover:bg-[#2065B3] text-[#E8EDF5] font-medium text-sm transition-colors duration-200 whitespace-nowrap"
            >
              Explore Projects
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#E8EDF5]/20 hover:border-[#2878D0] text-[#E8EDF5]/85 hover:text-[#E8EDF5] font-medium text-sm transition-colors duration-200 whitespace-nowrap"
            >
              Contact
            </Link>
          </div>
        </motion.div>

        <SectionHeading
          eyebrow="About"
          title="Background & Education"
        />

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7 space-y-4 sm:space-y-5 text-sm sm:text-base text-[#E8EDF5]/80 leading-relaxed min-w-0"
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
            className="lg:col-span-5 space-y-5 border-t lg:border-t-0 lg:border-l border-[#E8EDF5]/10 pt-6 lg:pt-0 lg:pl-10 min-w-0"
          >
            <div className="flex items-start gap-3.5">
              <MapPin className="w-5 h-5 text-[#2878D0] shrink-0 mt-0.5" />
              <div className="min-w-0">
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
              <div className="min-w-0 space-y-2.5">
                <div className="text-xs font-mono uppercase tracking-wider text-[#E8EDF5]/50">
                  Education
                </div>

                {/* Primary Highlighted Qualification: MSc in Web Science */}
                <div className="p-3 rounded-lg bg-[#101B35]/75 border border-[#2878D0]/45">
                  <div className="text-sm sm:text-base font-semibold text-[#E8EDF5] leading-snug">
                    MSc in Web Science — Syrian Virtual University (2025–2027 Expected)
                  </div>
                </div>

                {/* Secondary Qualification: BSc in Automatic Control & Computer Engineering */}
                <div className="pl-1 text-xs sm:text-sm text-[#E8EDF5]/65 leading-snug">
                  BSc in Automatic Control &amp; Computer Engineering — University of Homs (2017–2024)
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Code2 className="w-5 h-5 text-[#2878D0] shrink-0 mt-0.5" />
              <div className="min-w-0">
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
