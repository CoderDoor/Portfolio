'use client'

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false)
    const [activeSection, setActiveSection] = useState('hero')

    const navLinks = [
        { id: 'projects', label: 'Work' },
        { id: 'about', label: 'About' },
        { id: 'contact', label: 'Contact' },
    ]

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50)

            const sections = ['hero', 'projects', 'about', 'skills', 'experience', 'contact']
            const scrollPosition = window.scrollY + 100

            for (let i = sections.length - 1; i >= 0; i--) {
                const section = document.getElementById(sections[i])
                if (section && section.offsetTop <= scrollPosition) {
                    setActiveSection(sections[i])
                    break
                }
            }
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id)
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' })
        }
    }

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm' : 'bg-transparent'
                }`}
        >
            <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
                {/* Logo - GP */}
                <motion.button
                    onClick={() => scrollToSection('hero')}
                    className="group flex items-center gap-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                >
                    <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white font-bold text-sm tracking-wide group-hover:bg-accent transition-colors duration-300">
                        GP
                    </div>
                    <span className="text-primary font-medium hidden sm:block">Gaurav Patil</span>
                </motion.button>

                {/* Nav Links */}
                <div className="flex items-center gap-8">
                    {navLinks.map((link) => (
                        <motion.button
                            key={link.id}
                            onClick={() => scrollToSection(link.id)}
                            className={`text-sm font-medium uppercase tracking-wider transition-colors ${activeSection === link.id
                                    ? 'text-accent'
                                    : 'text-text-secondary hover:text-primary'
                                }`}
                            whileHover={{ y: -1 }}
                        >
                            {link.label}
                        </motion.button>
                    ))}
                </div>
            </div>
        </nav>
    )
}

export default Navbar
