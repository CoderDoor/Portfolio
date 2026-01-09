'use client'

import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { portfolioData } from '@/data/portfolio-data'

const About = () => {
    const sectionRef = useRef<HTMLDivElement>(null)
    const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

    return (
        <section
            ref={sectionRef}
            id="about"
            className="py-24"
        >
            <div className="max-w-4xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-3xl font-light mb-8 text-primary">About</h2>

                    <div className="space-y-6 text-text-secondary leading-relaxed">
                        <p>
                            {portfolioData.personal.summary}
                        </p>

                        <p>
                            Currently pursuing a <span className="text-primary">B.Sc in Computer Science</span> at
                            {' '}{portfolioData.education[0].institution} with a GPA of {portfolioData.education[0].gpa}.
                            I believe in learning by building and constantly pushing myself to work with cutting-edge technologies.
                        </p>
                    </div>

                    {/* Quick Info */}
                    <div className="grid sm:grid-cols-3 gap-8 mt-12 pt-8 border-t border-border">
                        <div>
                            <p className="text-sm text-text-muted mb-1">Location</p>
                            <p className="text-primary">{portfolioData.personal.location.split(',')[0]}</p>
                        </div>
                        <div>
                            <p className="text-sm text-text-muted mb-1">Focus</p>
                            <p className="text-primary">AI, NLP & Web Dev</p>
                        </div>
                        <div>
                            <p className="text-sm text-text-muted mb-1">Languages</p>
                            <p className="text-primary">{portfolioData.languages.join(', ')}</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

export default About
