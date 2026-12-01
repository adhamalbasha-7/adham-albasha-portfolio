import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { ProjectCaseStudy } from '../types/portfolio';

interface ProjectCardProps {
  project: ProjectCaseStudy;
  index: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const visibleTags = project.techStack.slice(0, 4);
  const slideFromX = index % 2 === 0 ? -18 : 18;

  return (
    <motion.article
      initial={{ opacity: 0, x: slideFromX }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="group flex flex-col justify-between h-full min-w-0 rounded-xl bg-[#101B35]/55 border border-[#E8EDF5]/[0.09] hover:border-[#2878D0]/50 transition-colors duration-200 overflow-hidden"
    >
      <div className="min-w-0">
        {/* 1. Project screenshot (consistent 16:9 aspect ratio across all cards) */}
        <Link
          to={`/projects/${project.slug}`}
          aria-label={`Open ${project.title} details`}
          className="block relative aspect-video w-full bg-[#080B12] border-b border-[#E8EDF5]/[0.08] overflow-hidden"
        >
          <img
            src={project.screenshot}
            alt={`${project.title} screenshot`}
            loading="lazy"
            className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </Link>

        <div className="p-5 sm:p-6 pb-4">
          {/* 2. Project type */}
          <div className="font-mono text-[11px] font-medium tracking-widest uppercase text-[#2878D0]">
            {project.cardLabel}
          </div>

          {/* 3. Project title */}
          <Link
            to={`/projects/${project.slug}`}
            className="block mt-2 group-hover:text-[#2878D0] transition-colors"
          >
            <h3 className="text-lg sm:text-xl font-semibold text-[#E8EDF5] tracking-tight leading-snug break-words">
              {project.title}
            </h3>
          </Link>

          {/* 4. Short description */}
          <p className="mt-2.5 text-sm text-[#E8EDF5]/75 leading-relaxed line-clamp-2">
            {project.shortDescription}
          </p>

          {/* 5. My contribution (when applicable) */}
          {project.cardContribution && (
            <p className="mt-3 text-xs text-[#E8EDF5]/55 leading-relaxed">
              <span className="font-mono text-[#E8EDF5]/45">Contribution:</span>{' '}
              {project.cardContribution}
            </p>
          )}
        </div>
      </div>

      <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 mt-auto flex flex-col gap-4 min-w-0">
        {/* 6. 3–4 relevant technology tags */}
        <div className="flex flex-wrap items-center gap-1.5">
          {visibleTags.map((tech) => (
            <span
              key={tech}
              className="text-xs font-mono text-[#E8EDF5]/70 bg-[#080B12]/75 px-2.5 py-1 rounded-md"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* 7. View Details link */}
        <div className="pt-3 border-t border-[#E8EDF5]/[0.07]">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2878D0] hover:text-[#E8EDF5] transition-colors"
          >
            View Details
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
};
