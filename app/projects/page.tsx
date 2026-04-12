'use client';

import React, { Suspense, useMemo } from 'react';
import Link from 'next/link';
import ProjectCard from '@/components/ProjectCard';
import {
    AI_ML_SHOWCASE_PROJECTS,
    FRONTEND_SHOWCASE_PROJECTS,
    FULLSTACK_SHOWCASE_PROJECTS,
    LMS_SHOWCASE_PROJECTS,
    OTHER_SHOWCASE_PROJECTS,
} from '@/lib/portfolio-content';
import { ArrowLeft, Search, Sparkles } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

type Category = 'all' | 'frontend' | 'fullstack' | 'aiml' | 'lms' | 'other';
const validCategories: Category[] = ['all', 'frontend', 'fullstack', 'aiml', 'lms', 'other'];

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

function ProjectsContent() {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const categoryParam = searchParams.get('category');
    const searchQuery = searchParams.get('q') || '';
    const category = validCategories.includes(categoryParam as Category) ? (categoryParam as Category) : 'all';

    const updateParams = (updates: Record<string, string | null>) => {
        const params = new URLSearchParams(searchParams.toString());
        Object.entries(updates).forEach(([key, value]) => {
            if (!value) {
                params.delete(key);
                return;
            }
            params.set(key, value);
        });

        const next = params.toString();
        router.replace(next ? `${pathname}?${next}` : pathname, { scroll: false });
    };

    const projects = useMemo(() => {
        let filteredProjects = allProjects;

        if (category === 'frontend') filteredProjects = frontendProjects;
        if (category === 'fullstack') filteredProjects = fullStackProjects;
        if (category === 'aiml') filteredProjects = aiMlProjects;
        if (category === 'lms') filteredProjects = lmsProjects;
        if (category === 'other') filteredProjects = otherProjects;

        const normalizedQuery = searchQuery.trim().toLowerCase();
        if (!normalizedQuery) {
            return filteredProjects;
        }

        return filteredProjects.filter((project) => {
            const techStack = (() => {
                try {
                    return JSON.parse(project.tech_stack || '[]') as string[];
                } catch {
                    return [];
                }
            })();

            const haystack = [
                project.title,
                project.client,
                project.description,
                project.outcome,
                ...techStack,
            ]
                .filter(Boolean)
                .join(' ')
                .toLowerCase();

            return haystack.includes(normalizedQuery);
        });
    }, [category, searchQuery]);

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
        <div className="relative min-h-screen overflow-hidden bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute left-[-8%] top-20 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />
                <div className="absolute right-[-6%] top-40 h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl" />
                <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-purple-500/10 blur-3xl" />
                <motion.div
                    className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/40 to-transparent"
                    animate={{ opacity: [0.2, 0.8, 0.2], scaleX: [0.7, 1, 0.7] }}
                    transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mb-10"
                >
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 rounded-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border border-gray-200/80 dark:border-gray-700 px-5 py-2.5 text-sm font-semibold text-gray-700 dark:text-gray-200 shadow-sm hover:text-[var(--primary)] hover:border-[var(--primary)] transition-all"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Dashboard
                    </Link>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.05 }}
                    className="text-center mb-10"
                >
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200/70 dark:border-blue-800/60 bg-white/70 dark:bg-gray-800/60 px-4 py-2 text-xs font-bold uppercase tracking-[0.24em] text-blue-700 dark:text-blue-300 backdrop-blur-xl">
                        <Sparkles className="w-3.5 h-3.5" />
                        Project Showcase
                    </div>
                    <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl md:text-6xl">
                        <span className="bg-gradient-to-r from-gray-900 via-blue-700 to-indigo-700 dark:from-white dark:via-blue-300 dark:to-cyan-300 bg-clip-text text-transparent">
                            {categoryMeta[category].title}
                        </span>
                    </h1>
                    <p className="mt-4 mx-auto max-w-3xl text-lg md:text-xl text-gray-600 dark:text-gray-300">
                        {categoryMeta[category].subtitle}
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="mb-10 rounded-[2rem] border border-white/60 dark:border-gray-800 bg-white/70 dark:bg-gray-800/50 p-4 shadow-xl backdrop-blur-xl"
                >
                    <div className="mb-4">
                        <div className="relative mx-auto max-w-xl">
                            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(event) => updateParams({ q: event.target.value || null })}
                                placeholder="Search projects by title, stack, client, or outcome"
                                className="w-full rounded-2xl border border-gray-200 bg-white/90 py-3 pl-11 pr-4 text-sm text-gray-900 outline-none transition focus:border-[var(--primary)] dark:border-gray-700 dark:bg-gray-900/70 dark:text-white"
                            />
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-3">
                        {filters.map((filter) => {
                            const isActive = category === filter.id;
                            return (
                                <motion.button
                                    key={filter.id}
                                    onClick={() => updateParams({ category: filter.id === 'all' ? null : filter.id })}
                                    whileHover={{ y: -2, scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${isActive
                                        ? 'text-white shadow-lg shadow-blue-500/20'
                                        : 'bg-white/90 dark:bg-gray-800 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-700 hover:border-[var(--primary)] hover:text-[var(--primary)]'
                                        }`}
                                >
                                    {isActive && (
                                        <motion.span
                                            layoutId="project-filter-pill"
                                            className="absolute inset-0 rounded-full bg-gradient-to-r from-[var(--primary)] to-blue-500"
                                            transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                                        />
                                    )}
                                    <span className="relative z-10">{filter.label}</span>
                                </motion.button>
                            );
                        })}
                    </div>
                </motion.div>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={`${category}-${searchQuery}`}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.25 }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        {projects.map((project, index) => (
                            <ProjectCard key={`${category}-${project.id}`} project={project} index={index} />
                        ))}
                    </motion.div>
                </AnimatePresence>

                {projects.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="rounded-[2rem] border border-dashed border-gray-300 bg-white/70 px-6 py-12 text-center text-gray-500 backdrop-blur dark:border-gray-700 dark:bg-gray-800/40 dark:text-gray-300"
                    >
                        No projects matched this filter. Try a different category or search term.
                    </motion.div>
                ) : null}
            </div>
        </div>
    );
}

export default function ProjectsPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
                <div className="animate-pulse text-gray-400">Loading projects...</div>
            </div>
        }>
            <ProjectsContent />
        </Suspense>
    );
}
