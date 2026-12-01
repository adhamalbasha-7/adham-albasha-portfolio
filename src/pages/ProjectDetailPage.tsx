import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Github, ExternalLink, CheckCircle2 } from 'lucide-react';
import { projectsData } from '../data/portfolioData';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="section-container py-28 text-center">
        <h1 className="text-3xl font-bold text-[#E8EDF5]">Project Not Found</h1>
        <p className="mt-3 text-[#E8EDF5]/70">
          The project you are looking for does not exist.
        </p>
        <Link
          to="/#projects"
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2878D0] text-[#E8EDF5] text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Projects
        </Link>
      </div>
    );
  }

  const otherProjects = projectsData.filter((p) => p.id !== project.id);

  return (
    <article className="py-12 sm:py-20 bg-[#080B12]">
      <div className="section-container">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 text-sm font-mono text-[#E8EDF5]/60 hover:text-[#2878D0] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Projects
        </Link>

        <motion.header
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="pb-10 border-b border-[#E8EDF5]/10"
        >
          <div className="flex flex-wrap items-center gap-3 mb-4 font-mono text-xs">
            <span className="px-3 py-1 rounded-md bg-[#101B35] text-[#E8EDF5]/85 border border-[#E8EDF5]/10">
              {project.projectType}
            </span>
            <span className="text-[#2878D0]">{project.myRole}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#E8EDF5] leading-tight">
            {project.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#E8EDF5]/75 max-w-3xl leading-relaxed">
            {project.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2878D0] hover:bg-[#2065B3] text-sm font-medium text-[#E8EDF5] transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>View on GitHub</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}

            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#E8EDF5]/15 hover:border-[#2878D0] text-sm font-medium text-[#E8EDF5] transition-colors"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#2878D0]" />
              </a>
            )}
          </div>
        </motion.header>

        {/* Single main project screenshot (16:9 aspect ratio, no gallery or extra screenshots) */}
        <section className="my-10">
          <div className="aspect-video w-full max-w-4xl mx-auto rounded-xl overflow-hidden border border-[#E8EDF5]/10 bg-[#101B35]/40">
            <img
              src={project.screenshot}
              alt={`${project.title} screenshot`}
              className="w-full h-full object-cover object-top"
            />
          </div>
        </section>

        {/* Project Overview + My Role / Contribution */}
        <section className="grid lg:grid-cols-12 gap-8 my-12">
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-xl bg-[#101B35]/45 border border-[#E8EDF5]/10">
            <div className="font-mono text-xs uppercase tracking-wider text-[#2878D0] mb-2">
              Project Overview
            </div>
            <h2 className="text-xl font-semibold text-[#E8EDF5] mb-4">
              Overview
            </h2>
            <p className="text-sm sm:text-base text-[#E8EDF5]/75 leading-relaxed">
              {project.summary}
            </p>
          </div>

          <div className="lg:col-span-6 p-6 sm:p-8 rounded-xl bg-[#101B35]/45 border border-[#E8EDF5]/10">
            <div className="font-mono text-xs uppercase tracking-wider text-[#2878D0] mb-2">
              My Role / Contribution
            </div>
            <h2 className="text-xl font-semibold text-[#E8EDF5] mb-4">
              {project.myRole}
            </h2>
            <ul className="space-y-3">
              {project.contributionDetails.map((point, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm sm:text-base text-[#E8EDF5]/80 leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#2878D0] shrink-0 mt-1" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Key Features */}
        <section className="my-12 p-6 sm:p-8 rounded-xl bg-[#101B35]/45 border border-[#E8EDF5]/10">
          <div className="font-mono text-xs uppercase tracking-wider text-[#2878D0] mb-2">
            Key Features
          </div>
          <h2 className="text-xl font-semibold text-[#E8EDF5] mb-5">
            Project Highlights
          </h2>
          <div className="grid sm:grid-cols-2 gap-5">
            {project.keyFeatures.map((feat) => (
              <div
                key={feat.title}
                className="p-4 rounded-lg bg-[#080B12]/60 border border-[#E8EDF5]/[0.08]"
              >
                <h3 className="text-sm sm:text-base font-semibold text-[#E8EDF5]">
                  {feat.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#E8EDF5]/70 mt-1 leading-relaxed">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Technologies Used */}
        <section className="my-12 p-6 sm:p-7 rounded-xl bg-[#101B35]/35 border border-[#E8EDF5]/10">
          <h2 className="text-xs font-mono uppercase tracking-wider text-[#E8EDF5]/55 mb-4">
            Technologies Used
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-mono bg-[#080B12] text-[#E8EDF5]/90 border border-[#E8EDF5]/10"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Other Projects */}
        <section className="pt-12 border-t border-[#E8EDF5]/10">
          <h2 className="text-lg font-semibold text-[#E8EDF5] mb-6">
            Other Projects
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {otherProjects.map((other) => (
              <Link
                key={other.id}
                to={`/projects/${other.slug}`}
                className="p-5 rounded-xl bg-[#101B35]/45 border border-[#E8EDF5]/10 hover:border-[#2878D0]/50 transition-colors block"
              >
                <span className="text-xs font-mono text-[#2878D0]">
                  {other.cardLabel}
                </span>
                <h3 className="text-base font-semibold text-[#E8EDF5] mt-1">
                  {other.title}
                </h3>
                <p className="text-xs text-[#E8EDF5]/65 mt-2 line-clamp-2 leading-relaxed">
                  {other.shortDescription}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
};
