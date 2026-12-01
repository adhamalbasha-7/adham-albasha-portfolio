import React, { useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { ProjectCard } from '../components/ProjectCard';
import { projectsData } from '../data/portfolioData';

const filters = ['All Projects', 'Team Project', 'Individual Project'] as const;

export const ProjectsSection: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>('All Projects');

  const filteredProjects =
    selectedFilter === 'All Projects'
      ? projectsData
      : projectsData.filter((project) => project.filterGroup === selectedFilter);

  return (
    <section
      id="projects"
      className="py-20 sm:py-28 bg-[#101B35]/20 border-b border-[#E8EDF5]/[0.08]"
    >
      <div className="section-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="mb-0">
            <SectionHeading
              eyebrow="Projects"
              title="Selected Work"
              description="Team and individual projects from my engineering studies and full-stack training."
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => {
              const active = selectedFilter === filter;
              return (
                <button
                  key={filter}
                  onClick={() => setSelectedFilter(filter)}
                  className={`px-4 py-2 rounded-lg text-xs font-mono font-medium transition-colors duration-200 ${
                    active
                      ? 'bg-[#2878D0] text-[#E8EDF5]'
                      : 'bg-[#101B35]/60 text-[#E8EDF5]/70 border border-[#E8EDF5]/10 hover:border-[#2878D0]/50 hover:text-[#E8EDF5]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
