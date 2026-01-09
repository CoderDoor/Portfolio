'use client'

import React, { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { portfolioData, Project } from '@/data/portfolio-data'

const ProjectCard = ({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) => {
    const cardRef = useRef<HTMLDivElement>(null)
    const isInView = useInView(cardRef, { once: true, margin: "-50px" })

    return (
        <motion.div
            ref={cardRef}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            onClick={onOpen}
            className="project-card cursor-pointer group"
        >
            <span className="project-number">0{index + 1}</span>

            <div className="mb-6">
                <h3 className="text-xl font-medium text-primary mb-2 group-hover:text-accent transition-colors">
                    {project.title}
                </h3>
                <p className="text-text-secondary text-sm">{project.subtitle}</p>
            </div>

            <p className="text-text-secondary text-sm mb-6 line-clamp-2">
                {project.solution}
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
                {project.techStack.slice(0, 4).map((tech, i) => (
                    <span key={i} className="tag text-xs">{tech}</span>
                ))}
            </div>

            <div className="flex items-center gap-2 text-sm text-text-muted group-hover:text-accent transition-colors">
                <span>View Project</span>
                <span className="transform group-hover:translate-x-1 transition-transform">→</span>
            </div>
        </motion.div>
    )
}

const ProjectModal = ({ project, onClose }: { project: Project; onClose: () => void }) => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm overflow-y-auto"
        >
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-white rounded-2xl shadow-xl"
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 z-10 w-8 h-8 flex items-center justify-center text-text-muted hover:text-primary transition-colors"
                >
                    ✕
                </button>

                {/* Content */}
                <div className="p-8">
                    {/* Header */}
                    <div className="mb-8">
                        <p className="text-sm text-text-muted mb-2">{project.role} • {project.period}</p>
                        <h2 className="text-2xl font-medium text-primary mb-2">{project.title}</h2>
                        <p className="text-text-secondary">{project.subtitle}</p>
                    </div>

                    {/* Problem */}
                    <div className="mb-8">
                        <h3 className="text-sm font-medium text-text-muted uppercase tracking-wider mb-3">The Problem</h3>
                        <p className="text-text-secondary">{project.problem}</p>
                    </div>

                    {/* Solution */}
                    <div className="mb-8">
                        <h3 className="text-sm font-medium text-text-muted uppercase tracking-wider mb-3">The Solution</h3>
                        <p className="text-text-secondary">{project.solution}</p>
                    </div>

                    {/* Features */}
                    <div className="mb-8">
                        <h3 className="text-sm font-medium text-text-muted uppercase tracking-wider mb-3">Key Features</h3>
                        <ul className="space-y-2">
                            {project.features.map((feature, i) => (
                                <li key={i} className="flex items-start gap-2 text-text-secondary text-sm">
                                    <span className="text-accent mt-1">•</span>
                                    {feature}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Tech Stack */}
                    <div className="mb-8">
                        <h3 className="text-sm font-medium text-text-muted uppercase tracking-wider mb-3">Technologies</h3>
                        <div className="flex flex-wrap gap-2">
                            {project.techStack.map((tech, i) => (
                                <span key={i} className="tag">{tech}</span>
                            ))}
                        </div>
                    </div>

                    {/* Impact */}
                    <div className="pt-6 border-t border-border">
                        <h3 className="text-sm font-medium text-text-muted uppercase tracking-wider mb-3">Impact</h3>
                        <p className="text-text-secondary">{project.impact}</p>
                    </div>

                    {/* GitHub Link */}
                    <div className="mt-8">
                        <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-sm text-primary hover:text-accent transition-colors"
                        >
                            View on GitHub →
                        </a>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    )
}

const Projects = () => {
    const sectionRef = useRef<HTMLDivElement>(null)
    const isInView = useInView(sectionRef, { once: true, margin: "-100px" })
    const [selectedProject, setSelectedProject] = useState<Project | null>(null)

    return (
        <section
            ref={sectionRef}
            id="projects"
            className="py-24"
        >
            <div className="max-w-5xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="mb-12"
                >
                    <h2 className="text-3xl font-light text-primary mb-4">Selected Work</h2>
                    <p className="text-text-secondary">Projects showcasing my expertise in AI, NLP, and web development.</p>
                </motion.div>

                {/* Projects Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {portfolioData.projects.map((project, index) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                            index={index}
                            onOpen={() => setSelectedProject(project)}
                        />
                    ))}
                </div>
            </div>

            {/* Project Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <ProjectModal
                        project={selectedProject}
                        onClose={() => setSelectedProject(null)}
                    />
                )}
            </AnimatePresence>
        </section>
    )
}

export default Projects
