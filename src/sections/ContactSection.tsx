import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, MapPin, ArrowUpRight } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { profileData } from '../data/portfolioData';

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="section-container">
        <SectionHeading
          eyebrow="Contact"
          title="Connect"
          description="Interested in working together or discussing an opportunity? Feel free to connect."
        />

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="grid sm:grid-cols-3 gap-5"
        >
          <a
            href={profileData.github}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between p-5 rounded-xl bg-[#101B35]/60 border border-[#E8EDF5]/10 hover:border-[#2878D0]/60 transition-colors duration-200"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <Github className="w-5 h-5 text-[#2878D0] shrink-0" />
              <div className="min-w-0">
                <div className="text-sm font-semibold text-[#E8EDF5]">GitHub</div>
                <div className="text-xs font-mono text-[#E8EDF5]/60 truncate">
                  {profileData.github}
                </div>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-[#E8EDF5]/45 group-hover:text-[#2878D0] transition-colors shrink-0" />
          </a>

          <a
            href={profileData.linkedin}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between p-5 rounded-xl bg-[#101B35]/60 border border-[#E8EDF5]/10 hover:border-[#2878D0]/60 transition-colors duration-200"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <Linkedin className="w-5 h-5 text-[#2878D0] shrink-0" />
              <div className="min-w-0">
                <div className="text-sm font-semibold text-[#E8EDF5]">LinkedIn</div>
                <div className="text-xs font-mono text-[#E8EDF5]/60 truncate">
                  {profileData.linkedin}
                </div>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-[#E8EDF5]/45 group-hover:text-[#2878D0] transition-colors shrink-0" />
          </a>

          <div className="flex items-center gap-3.5 p-5 rounded-xl bg-[#101B35]/40 border border-[#E8EDF5]/10">
            <MapPin className="w-5 h-5 text-[#2878D0] shrink-0" />
            <div>
              <div className="text-sm font-semibold text-[#E8EDF5]">Location</div>
              <div className="text-xs font-mono text-[#E8EDF5]/60">
                {profileData.location}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
