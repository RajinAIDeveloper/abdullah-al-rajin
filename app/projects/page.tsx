'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import ProjectCard from '@/components/ProjectCard';
import {
    AI_ML_SHOWCASE_PROJECTS,
    FRONTEND_SHOWCASE_PROJECTS,
    FULLSTACK_SHOWCASE_PROJECTS,
    LMS_SHOWCASE_PROJECTS,
    OTHER_SHOWCASE_PROJECTS,
} from '@/lib/portfolio-content';
import { ArrowLeft } from 'lucide-react';

type Category = 'all' | 'frontend' | 'fullstack' | 'aiml' | 'lms' | 'other';

const frontendProjects = FRONTEND_SHOWCASE_PROJECTS.map((project, index) => ({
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

const fullStackProjects = FULLSTACK_SHOWCASE_PROJECTS.map((project, index) => ({
    id: frontendProjects.length + index + 1,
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

const aiMlProjects = AI_ML_SHOWCASE_PROJECTS.map((project, index) => ({
    id: frontendProjects.length + fullStackProjects.length + index + 1,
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

const lmsProjects = LMS_SHOWCASE_PROJECTS.map((project, index) => ({
    id: frontendProjects.length + fullStackProjects.length + aiMlProjects.length + index + 1,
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

const otherProjects = OTHER_SHOWCASE_PROJECTS.map((project, index) => ({
    id: frontendProjects.length + fullStackProjects.length + aiMlProjects.length + lmsProjects.length + index + 1,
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

const allProjects = [...frontendProjects, ...fullStackProjects, ...aiMlProjects, ...lmsProjects, ...otherProjects];

export default function ProjectsPage() {
    const [category, setCategory] = useState<Category>('all');

    const projects = useMemo(() => {
        if (category === 'frontend') return frontendProjects;
        if (category === 'fullstack') return fullStackProjects;
        if (category === 'aiml') return aiMlProjects;
        if (category === 'lms') return lmsProjects;
        if (category === 'other') return otherProjects;
        return allProjects;
    }, [category]);

    const categoryMeta = {
        all: {
            title: 'All Projects',
            subtitle: 'Browse the full showcase across frontend demos, full-stack products, AI projects, and learning platforms.',
        },
        frontend: {
            title: 'Frontend Projects',
            subtitle: 'Port Housing, Crowd Funding Demo, and Islamic AI.',
        },
        fullstack: {
            title: 'Full Stack Projects',
            subtitle: 'QB AI and Cash Incentive Solutions.',
        },
        aiml: {
            title: 'Machine Learning & AI Projects',
            subtitle: 'AI Career Development and PDF Genius AI.',
        },
        lms: {
            title: 'Learning Management System',
            subtitle: 'Pharmacy Prep.',
        },
        other: {
            title: 'Other Projects',
            subtitle: 'Everlace.',
        },
    } as const;

    const filters: { id: Category; label: string }[] = [
        { id: 'all', label: 'All Projects' },
        { id: 'frontend', label: 'Frontend Projects' },
        { id: 'fullstack', label: 'Full Stack Projects' },
        { id: 'aiml', label: 'Machine Learning & AI' },
        { id: 'lms', label: 'Learning Management System' },
        { id: 'other', label: 'Other' },
    ];

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="mb-10">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 rounded-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border border-gray-200 dark:border-gray-700 px-5 py-2.5 text-sm font-semibold text-gray-700 dark:text-gray-200 shadow-sm hover:text-[var(--primary)] hover:border-[var(--primary)] transition-all"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Dashboard
                    </Link>
                </div>

                <div className="text-center mb-10">
                    <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl">
                        {categoryMeta[category].title}
                    </h1>
                    <p className="mt-4 text-xl text-gray-600 dark:text-gray-300">
                        {categoryMeta[category].subtitle}
                    </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
                    {filters.map((filter) => {
                        const isActive = category === filter.id;
                        return (
                            <button
                                key={filter.id}
                                onClick={() => setCategory(filter.id)}
                                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${isActive
                                    ? 'bg-[var(--primary)] text-white shadow-lg shadow-blue-500/20'
                                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-700 hover:border-[var(--primary)] hover:text-[var(--primary)]'
                                    }`}
                            >
                                {filter.label}
                            </button>
                        );
                    })}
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
