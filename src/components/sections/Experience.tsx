'use client'

import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { portfolioData } from '@/data/portfolio-data'

const Experience = () => {
    const sectionRef = useRef<HTMLDivElement>(null)
    const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

    return (
        <section
            ref={sectionRef}
            id="experience"
            className="py-24 bg-bg-secondary"
        >
            <div className="max-w-4xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-3xl font-light mb-12 text-primary">Background</h2>

                    <div className="grid md:grid-cols-2 gap-16">
                        {/* Education */}
                        <div>
                            <h3 className="text-sm font-medium text-text-muted uppercase tracking-wider mb-6">Education</h3>
                            <div className="space-y-6">
                                {portfolioData.education.map((edu, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                                        transition={{ duration: 0.5, delay: index * 0.1 }}
                                        className="timeline-item"
                                    >
                                        <p className="text-xs text-text-muted mb-1">{edu.year}</p>
                                        <p className="text-primary font-medium mb-1">{edu.degree}</p>
                                        <p className="text-sm text-text-secondary">{edu.institution}</p>
                                        {edu.gpa && (
                                            <p className="text-sm text-accent mt-1">GPA: {edu.gpa}</p>
                                        )}
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Certifications */}
                        <div>
                            <h3 className="text-sm font-medium text-text-muted uppercase tracking-wider mb-6">Certifications</h3>
                            <div className="space-y-6">
                                {portfolioData.certifications.map((cert, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                                        transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                                        className="timeline-item"
                                    >
                                        <p className="text-xs text-text-muted mb-1">{cert.month ? `${cert.month} ` : ''}{cert.year}</p>
                                        <p className="text-primary font-medium mb-1">{cert.title}</p>
                                        <p className="text-sm text-text-secondary">{cert.issuer}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

export default Experience
