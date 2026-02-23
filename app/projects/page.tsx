'use client';

import React, { useEffect, useState } from 'react';
import ProjectCard from '@/components/ProjectCard';
import { apiGet } from '@/lib/api';

interface Project {
    id: number;
    title: string;
    client?: string;
    description: string;
    tech_stack: string;
    outcome?: string;
    image_url?: string;
    is_featured: boolean;
}

export default function ProjectsPage() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchProjects() {
            try {
                const data = await apiGet<Project[]>('/projects/');
                setProjects(data);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'An unknown error occurred');
            } finally {
                setLoading(false);
            }
        }

        fetchProjects();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
                <div className="text-xl font-semibold text-gray-600 dark:text-gray-300">Loading projects...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
                <div className="text-xl text-red-600">Error: {error}</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl">
                        Selected Work
                    </h1>
                    <p className="mt-4 text-xl text-gray-600 dark:text-gray-300">
                        Strategic case studies and technical implementations.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>

                {projects.length === 0 && (
                    <div className="text-center text-gray-500 mt-10">
                        No projects found. Add some from the Admin Dashboard.
                    </div>
                )}
            </div>
        </div>
    );
}
