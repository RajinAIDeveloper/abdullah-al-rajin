import React from 'react';
import ProjectCard from '@/components/ProjectCard';
import { FRONTEND_SHOWCASE_PROJECTS } from '@/lib/portfolio-content';

const projects = FRONTEND_SHOWCASE_PROJECTS.map((project, index) => ({
    id: index + 1,
    title: project.title,
    client: project.client,
    description: project.description,
    tech_stack: JSON.stringify(project.techStack),
    outcome: project.outcome,
    image_url: project.imageUrl,
    demo_url: project.demoUrl,
    github_url: project.githubUrl,
    is_featured: project.isFeatured ?? false,
}));

export default function ProjectsPage() {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl">
                        Frontend Projects
                    </h1>
                    <p className="mt-4 text-xl text-gray-600 dark:text-gray-300">
                        Current curated frontend showcase: Port Housing, Crowd Funding Demo, and Islamic AI.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>
            </div>
        </div>
    );
}
