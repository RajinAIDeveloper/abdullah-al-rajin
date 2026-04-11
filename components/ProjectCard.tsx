import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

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
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const techStack = JSON.parse(project.tech_stack || "[]");

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {project.image_url && (
        <div className="relative w-full h-48">
          <Image
            src={project.image_url}
            alt={project.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
      )}
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
            <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">{project.title}</h3>
                {project.client && (
                    <p className="text-sm text-gray-500 dark:text-gray-400">{project.client}</p>
                )}
            </div>
             {project.is_featured && (
                <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded dark:bg-blue-200 dark:text-blue-800">Featured</span>
            )}
        </div>
        
        <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
          {project.description}
        </p>

        {project.outcome && (
             <div className="mb-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <p className="text-sm font-semibold text-gray-700 dark:text-gray-200">Outcome:</p>
                <p className="text-sm text-gray-600 dark:text-gray-300">{project.outcome}</p>
             </div>
        )}

        {(project.demo_url || project.github_url) && (
          <div className="flex flex-wrap gap-2 mb-4">
            {project.demo_url && (
              <Link
                href={project.demo_url}
                target="_blank"
                className="px-3 py-1.5 bg-blue-600 text-white text-xs font-semibold rounded-lg hover:bg-blue-700 transition-colors"
              >
                Live Demo
              </Link>
            )}
            {project.github_url && (
              <Link
                href={project.github_url}
                target="_blank"
                className="px-3 py-1.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 text-xs font-semibold rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              >
                GitHub
              </Link>
            )}
          </div>
        )}

        <div className="flex flex-wrap gap-2 mt-4">
          {techStack.map((tech: string, index: number) => (
            <span 
              key={index} 
              className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
