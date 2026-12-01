import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { profileData } from '../data/portfolioData';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative bg-gradient-to-b from-[#101B35]/55 via-[#080B12] to-[#080B12] pt-20 pb-24 sm:pt-28 sm:pb-32 border-b border-[#E8EDF5]/[0.08]">
      <div className="section-container">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-xs sm:text-sm tracking-wider uppercase text-[#2878D0] mb-4">
              {profileData.location}
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#E8EDF5] leading-[1.1]">
              {profileData.name}
            </h1>

            <p className="mt-3 text-xl sm:text-2xl font-medium text-[#2878D0]">
              {profileData.role}
            </p>

            <p className="mt-6 text-base sm:text-lg text-[#E8EDF5]/80 leading-relaxed max-w-xl">
              {profileData.tagline}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#2878D0] hover:bg-[#2065B3] text-[#E8EDF5] font-medium text-sm sm:text-base transition-colors duration-200"
              >
                Explore Projects
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/#about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-[#E8EDF5]/20 hover:border-[#2878D0] text-[#E8EDF5]/85 hover:text-[#E8EDF5] font-medium text-sm sm:text-base transition-colors duration-200"
              >
                About
                <ArrowDown className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <div className="rounded-xl bg-[#101B35]/40 border border-[#E8EDF5]/[0.08] p-5 sm:p-6 font-mono text-xs text-[#E8EDF5]/60">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E8EDF5]/[0.08] text-[11px] text-[#E8EDF5]/40">
                <span>stack.ts</span>
                <span>{profileData.location}</span>
              </div>
              <div className="space-y-1.5 leading-relaxed">
                <div>
                  <span className="text-[#2878D0]/80">type</span> Stack = {'{'}
                </div>
                <div className="pl-4">
                  frontend: <span className="text-[#E8EDF5]/75">[&apos;React&apos;, &apos;TypeScript&apos;]</span>;
                </div>
                <div className="pl-4">
                  backend: <span className="text-[#E8EDF5]/75">[&apos;Node.js&apos;, &apos;NestJS&apos;]</span>;
                </div>
                <div className="pl-4">
                  role: <span className="text-[#E8EDF5]/75">&apos;{profileData.role}&apos;</span>;
                </div>
                <div>{'};'}</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
