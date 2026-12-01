import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

const navLinks = [
  { label: 'About', to: '/#about' },
  { label: 'Projects', to: '/#projects' },
  { label: 'Skills', to: '/#skills' },
  { label: 'Journey', to: '/#journey' },
  { label: 'Contact', to: '/#contact' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? 'glass-nav'
          : 'bg-[#080B12]/95 border-b border-[#E8EDF5]/[0.06]'
      }`}
    >
      <div className="section-container">
        <div className="flex items-center justify-between gap-2 h-16 sm:h-20 min-w-0">
          <Link
            to="/"
            className="group flex items-center gap-2.5 sm:gap-3 min-w-0 focus:outline-none"
            aria-label="Adham Albasha Home"
          >
            <BrandLogo className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" />
            <span className="font-semibold text-sm sm:text-lg text-[#E8EDF5] tracking-tight truncate">
              Adham <span className="text-[#2878D0]">Albasha</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-7 shrink-0" aria-label="Main navigation">
            {navLinks.map((link) => {
              const targetHash = link.to.replace('/', '');
              const isActive =
                location.pathname === '/' &&
                (location.hash === targetHash || (!location.hash && targetHash === '#about'));
              return (
                <Link
                  key={link.label}
                  to={link.to}
                  className={`relative py-1.5 text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-[#E8EDF5]'
                      : 'text-[#E8EDF5]/70 hover:text-[#E8EDF5]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#2878D0] rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Link
              to="/#contact"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-full text-sm font-medium border border-[#2878D0]/60 text-[#E8EDF5] hover:bg-[#2878D0] hover:border-[#2878D0] transition-colors duration-200 whitespace-nowrap"
            >
              Contact
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="md:hidden p-2 rounded-lg border border-[#E8EDF5]/15 text-[#E8EDF5]/80 hover:text-[#E8EDF5] hover:border-[#E8EDF5]/30 transition-colors shrink-0"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#E8EDF5]/10 bg-[#080B12] px-5 pt-3 pb-6 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-[#E8EDF5]/80 hover:bg-[#101B35] hover:text-[#E8EDF5] transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-3">
            <Link
              to="/#contact"
              onClick={() => setMobileOpen(false)}
              className="block w-full text-center px-4 py-2.5 rounded-lg text-sm font-medium bg-[#2878D0] text-[#E8EDF5]"
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
