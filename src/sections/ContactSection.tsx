import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, MapPin, ArrowUpRight } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { profileData } from '../data/portfolioData';

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="section-container">
        <SectionHeading
          eyebrow="Contact"
          title="Get in Touch"
        />

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="max-w-2xl min-w-0"
        >
          <p className="text-sm sm:text-base text-[#E8EDF5]/80 leading-relaxed mb-8">
            Interested in working together or discussing an opportunity? Feel free to connect.
          </p>

          <div className="space-y-4">
            <a
              href={profileData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 p-4 rounded-xl bg-[#101B35]/55 border border-[#E8EDF5]/[0.09] hover:border-[#2878D0] transition-colors group min-w-0"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <Github className="w-5 h-5 text-[#2878D0] shrink-0" />
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-[#E8EDF5] group-hover:text-[#2878D0] transition-colors">
                    GitHub
                  </div>
                  <div className="text-xs font-mono text-[#E8EDF5]/60 truncate">
                    {profileData.github}
                  </div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#E8EDF5]/50 group-hover:text-[#2878D0] transition-colors shrink-0" />
            </a>

            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 p-4 rounded-xl bg-[#101B35]/55 border border-[#E8EDF5]/[0.09] hover:border-[#2878D0] transition-colors group min-w-0"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <Linkedin className="w-5 h-5 text-[#2878D0] shrink-0" />
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-[#E8EDF5] group-hover:text-[#2878D0] transition-colors">
                    LinkedIn
                  </div>
                  <div className="text-xs font-mono text-[#E8EDF5]/60 truncate">
                    {profileData.linkedin}
                  </div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#E8EDF5]/50 group-hover:text-[#2878D0] transition-colors shrink-0" />
            </a>

            <div className="flex items-center gap-3.5 p-4 rounded-xl bg-[#101B35]/35 border border-[#E8EDF5]/[0.07] min-w-0">
              <MapPin className="w-5 h-5 text-[#2878D0] shrink-0" />
              <div className="min-w-0">
                <div className="text-sm font-semibold text-[#E8EDF5]">Location</div>
                <div className="text-xs font-mono text-[#E8EDF5]/65">{profileData.location}</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
