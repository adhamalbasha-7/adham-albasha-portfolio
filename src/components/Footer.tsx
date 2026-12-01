import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, ArrowUp } from 'lucide-react';
import { profileData } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#E8EDF5]/10 bg-[#080B12] py-10 sm:py-12">
      <div className="section-container">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="min-w-0">
            <Link to="/" className="font-semibold text-base text-[#E8EDF5] tracking-tight">
              Adham <span className="text-[#2878D0]">Albasha</span>
            </Link>
            <p className="text-xs sm:text-sm text-[#E8EDF5]/60 mt-1">
              {profileData.role} • {profileData.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-5">
            <a
              href={profileData.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2 rounded-lg border border-[#E8EDF5]/10 text-[#E8EDF5]/70 hover:text-[#2878D0] hover:border-[#2878D0]/40 transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2 rounded-lg border border-[#E8EDF5]/10 text-[#E8EDF5]/70 hover:text-[#2878D0] hover:border-[#2878D0]/40 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E8EDF5]/10 text-xs font-mono text-[#E8EDF5]/70 hover:text-[#E8EDF5] hover:border-[#2878D0]/40 transition-colors"
            >
              Top <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#E8EDF5]/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#E8EDF5]/50">
          <p>© {new Date().getFullYear()} Adham Albasha.</p>
          <p>{profileData.location}</p>
        </div>
      </div>
    </footer>
  );
};
