'use client'

import React, { useEffect, useState } from 'react'
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion'
import { portfolioData } from '@/data/portfolio-data'
import Image from 'next/image'

const Hero = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

    // Mouse tracking for subtle parallax
    const mouseX = useMotionValue(0)
    const mouseY = useMotionValue(0)

    const smoothX = useSpring(mouseX, { stiffness: 50, damping: 20 })
    const smoothY = useSpring(mouseY, { stiffness: 50, damping: 20 })

    const moveX = useTransform(smoothX, [-500, 500], [-15, 15])
    const moveY = useTransform(smoothY, [-500, 500], [-15, 15])
    const rotateX = useTransform(smoothY, [-500, 500], [5, -5])
    const rotateY = useTransform(smoothX, [-500, 500], [-5, 5])

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            const { clientX, clientY } = e
            const { innerWidth, innerHeight } = window
            mouseX.set(clientX - innerWidth / 2)
            mouseY.set(clientY - innerHeight / 2)
        }

        window.addEventListener('mousemove', handleMouseMove)
        return () => window.removeEventListener('mousemove', handleMouseMove)
    }, [mouseX, mouseY])

    const scrollToSection = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <section
            id="hero"
            className="min-h-screen flex items-center overflow-hidden"
        >
            <div className="max-w-6xl mx-auto px-6 py-32 grid lg:grid-cols-2 gap-16 items-center">
                {/* Left - Text Content */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                    <motion.h1
                        className="text-5xl lg:text-6xl font-light italic text-primary mb-8"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.3 }}
                    >
                        Welcome,
                    </motion.h1>

                    <motion.p
                        className="text-lg text-text-secondary leading-relaxed mb-8"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.5 }}
                    >
                        I am <span className="text-primary font-medium">{portfolioData.personal.name}</span>,
                        an AI developer and system architect from {portfolioData.personal.location.split(',')[0]} currently
                        building intelligent systems like{' '}
                        <a href="#projects" className="text-accent hover:underline">Jarvis AI</a> and{' '}
                        <a href="#projects" className="text-accent hover:underline">Trading Journal</a>.
                        I specialize in NLP, voice technologies, and modern web development.
                    </motion.p>

                    <motion.div
                        className="flex flex-wrap gap-3"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.7 }}
                    >
                        {portfolioData.personal.roles.slice(0, 3).map((role, i) => (
                            <span key={i} className="tag">{role}</span>
                        ))}
                    </motion.div>
                </motion.div>

                {/* Right - Illustration with smooth 3D parallax */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="hidden lg:flex items-center justify-center"
                    style={{ perspective: 1000 }}
                >
                    <motion.div
                        className="relative"
                        style={{
                            x: moveX,
                            y: moveY,
                            rotateX: rotateX,
                            rotateY: rotateY,
                        }}
                    >
                        {/* Soft shadow/glow */}
                        <div
                            className="absolute inset-0 bg-gradient-to-b from-accent/10 to-transparent rounded-full blur-3xl scale-110"
                            style={{ transform: 'translateY(20px)' }}
                        />

                        {/* Character image */}
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{
                                duration: 5,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                        >
                            <Image
                                src="/images/developer.png"
                                alt="Developer illustration"
                                width={380}
                                height={430}
                                className="object-contain relative z-10"
                                priority
                            />
                        </motion.div>

                        {/* Minimalist floating line/accent */}
                        <motion.div
                            className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-transparent via-accent/50 to-transparent rounded-full"
                            animate={{ opacity: [0.3, 0.6, 0.3], scaleX: [0.8, 1, 0.8] }}
                            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                        />
                    </motion.div>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
            >
                <motion.button
                    onClick={() => scrollToSection('projects')}
                    className="text-text-muted text-sm hover:text-primary transition-colors"
                    animate={{ y: [0, 6, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                    ↓ Scroll
                </motion.button>
            </motion.div>
        </section>
    )
}

export default Hero
