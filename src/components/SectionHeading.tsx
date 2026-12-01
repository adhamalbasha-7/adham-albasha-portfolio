import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  description,
  align = 'left',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4 }}
      className={`mb-12 ${align === 'center' ? 'text-center max-w-2xl mx-auto' : 'max-w-2xl'}`}
    >
      <div className="inline-flex items-center gap-2.5 font-mono text-xs font-medium uppercase tracking-widest text-[#2878D0] mb-3">
        <span className="w-5 h-[2px] bg-[#2878D0]" />
        {eyebrow}
      </div>
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#E8EDF5]">
        {title}
      </h2>
      {description && (
        <p className="mt-3.5 text-sm sm:text-base text-[#E8EDF5]/70 leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
};
