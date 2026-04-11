'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Sparkles } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  client?: string;
  description: string;
  tech_stack: string;
  outcome?: string;
  image_url?: string;
  demo_url?: string;
  github_url?: string;
  is_featured: boolean;
}

interface ProjectCardProps {
  project: Project;
  index?: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index = 0 }) => {
  const techStack = JSON.parse(project.tech_stack || "[]");

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, delay: index * 0.05 }}
      whileHover={{ y: -8 }}
      className="group relative overflow-hidden rounded-[1.75rem] border border-white/70 dark:border-gray-700/70 bg-white/80 dark:bg-gray-800/75 shadow-lg shadow-slate-200/60 dark:shadow-black/20 backdrop-blur-xl"
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-blue-500/10 to-transparent" />
        <div className="absolute -right-10 top-12 h-28 w-28 rounded-full bg-cyan-400/10 blur-2xl" />
      </div>

      {project.image_url && (
        <div className="relative h-52 w-full overflow-hidden">
          <Image
            src={project.image_url}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/10 to-transparent" />
          <div className="absolute left-5 top-5">
            {project.is_featured && (
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-blue-700 shadow-md backdrop-blur">
                <Sparkles className="w-3 h-3" />
                Featured
              </div>
            )}
          </div>
        </div>
      )}

      <div className="relative p-6">
        <div className="mb-3">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">
            {project.title}
          </h3>
          {project.client && (
            <p className="mt-1 text-sm font-medium text-gray-500 dark:text-gray-400">
              {project.client}
            </p>
          )}
        </div>

        <p className="mb-5 text-[15px] leading-7 text-gray-600 dark:text-gray-300">
          {project.description}
        </p>

        {project.outcome && (
          <div className="mb-5 rounded-2xl border border-slate-200/80 dark:border-gray-700 bg-slate-50/80 dark:bg-gray-700/70 p-4">
            <p className="text-sm font-semibold text-gray-800 dark:text-gray-100">Outcome</p>
            <p className="mt-1 text-sm leading-6 text-gray-600 dark:text-gray-300">{project.outcome}</p>
          </div>
        )}

        {(project.demo_url || project.github_url) && (
          <div className="mb-5 flex flex-wrap gap-2">
            {project.demo_url && (
              <Link
                href={project.demo_url}
                target="_blank"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--primary)] px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-blue-500/20 transition-all hover:bg-[var(--primary-hover)]"
              >
                Live Demo
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            )}
            {project.github_url && (
              <Link
                href={project.github_url}
                target="_blank"
                className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-white/90 dark:bg-gray-800 px-4 py-2.5 text-xs font-semibold text-gray-700 dark:text-gray-200 transition-all hover:border-[var(--primary)] hover:text-[var(--primary)]"
              >
                GitHub
                <Github className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        )}

        <div className="flex flex-wrap gap-2">
          {techStack.map((tech: string, techIndex: number) => (
            <motion.span
              key={`${tech}-${techIndex}`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15 + techIndex * 0.03 }}
              className="rounded-full border border-slate-200 dark:border-gray-700 bg-slate-100/80 dark:bg-gray-700/80 px-3 py-1 text-xs font-medium text-slate-700 dark:text-slate-200"
            >
              {tech}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
