'use client'

import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { portfolioData } from '@/data/portfolio-data'

const Skills = () => {
    const sectionRef = useRef<HTMLDivElement>(null)
    const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

    const categories = Object.keys(portfolioData.skills) as Array<keyof typeof portfolioData.skills>

    return (
        <section
            ref={sectionRef}
            id="skills"
            className="py-24 bg-bg-secondary"
        >
            <div className="max-w-4xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-3xl font-light mb-12 text-primary">Skills & Technologies</h2>

                    <div className="grid md:grid-cols-2 gap-12">
                        {categories.map((category, categoryIndex) => (
                            <motion.div
                                key={category}
                                initial={{ opacity: 0, y: 20 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                            >
                                <h3 className="text-sm font-medium text-text-muted uppercase tracking-wider mb-4">
                                    {category}
                                </h3>
                                <div className="space-y-0">
                                    {portfolioData.skills[category].slice(0, 5).map((skill, i) => (
                                        <div key={i} className="skill-item">
                                            <span className="text-primary">{skill.name}</span>
                                            <span className="text-text-muted text-sm">{skill.level}%</span>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

export default Skills
