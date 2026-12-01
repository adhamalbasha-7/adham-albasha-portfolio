import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../components/SectionHeading';
import { journeyData } from '../data/portfolioData';

export const JourneySection: React.FC = () => {
  return (
    <section id="journey" className="py-16 sm:py-24 border-b border-[#E8EDF5]/[0.08]">
      <div className="section-container">
        <SectionHeading
          eyebrow="Journey"
          title="Education & Training"
        />

        <div className="relative pl-6 sm:pl-8 border-l border-[#E8EDF5]/15 space-y-6 sm:space-y-7 ml-1 sm:ml-2">
          {journeyData.map((item, idx) => {
            const isPrimaryMsc = item.id === 'msc-web-science';
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className={`relative min-w-0 ${
                  isPrimaryMsc
                    ? 'p-4 rounded-xl bg-[#101B35]/70 border border-[#2878D0]/45'
                    : ''
                }`}
              >
                <span
                  className={`absolute ${
                    isPrimaryMsc ? '-left-[29px] sm:-left-[37px] top-5' : '-left-[29px] sm:-left-[37px] top-1.5'
                  } w-2.5 h-2.5 rounded-full ${
                    isPrimaryMsc
                      ? 'bg-[#2878D0] ring-4 ring-[#2878D0]/25'
                      : 'bg-[#2878D0]/65 ring-4 ring-[#080B12]'
                  }`}
                />

                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3
                    className={`${
                      isPrimaryMsc
                        ? 'text-base sm:text-lg font-bold text-[#E8EDF5]'
                        : 'text-sm sm:text-base font-medium text-[#E8EDF5]/75'
                    } break-words`}
                  >
                    {item.title}
                  </h3>
                  <span
                    className={`text-xs font-mono ${
                      isPrimaryMsc ? 'text-[#2878D0] font-semibold' : 'text-[#E8EDF5]/50'
                    }`}
                  >
                    {item.period}
                  </span>
                </div>

                <div
                  className={`text-xs sm:text-sm mt-0.5 ${
                    isPrimaryMsc ? 'text-[#E8EDF5]/80 font-medium' : 'text-[#E8EDF5]/55'
                  }`}
                >
                  {item.organization}
                </div>

                <p
                  className={`text-xs sm:text-sm mt-2 leading-relaxed ${
                    isPrimaryMsc ? 'text-[#E8EDF5]/75' : 'text-[#E8EDF5]/60'
                  }`}
                >
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
