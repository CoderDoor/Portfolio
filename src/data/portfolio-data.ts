// Portfolio Data - Single Source of Truth
export const portfolioData = {
    personal: {
        name: "Gaurav Patil",
        title: "AI Developer & System Architect",
        location: "Pune, Maharashtra, India",
        email: "gauravdpatil06@gmail.com",
        phone: "8087970242",
        linkedin: "https://linkedin.com/in/gaurav-patil-522252285",
        github: "https://github.com/CoderDoor",
        roles: [
            "AI Developer",
            "System Architect",
            "NLP Engineer",
            "Frontend Developer",
            "Voice AI Builder"
        ],
        summary: "Motivated and curious developer with a strong interest in Artificial Intelligence and Machine Learning. Currently building intelligent systems like Jarvis - a personal AI assistant using Python, NLP, and voice technologies. Passionate about creating real-world applications that push technical boundaries."
    },

    skills: {
        "AI & Machine Learning": [
            { name: "Python", level: 90 },
            { name: "Natural Language Processing", level: 85 },
            { name: "Transformers (Hugging Face)", level: 80 },
            { name: "spaCy", level: 82 },
            { name: "Emotion Detection", level: 78 },
            { name: "Sentiment Analysis", level: 80 },
            { name: "RAG (Retrieval-Augmented Generation)", level: 75 },
        ],
        "Web Development": [
            { name: "React.js", level: 92 },
            { name: "TypeScript", level: 88 },
            { name: "JavaScript", level: 90 },
            { name: "Next.js", level: 85 },
            { name: "GSAP Animations", level: 80 },
            { name: "Tailwind CSS", level: 88 },
            { name: "HTML/CSS", level: 95 },
        ],
        "Voice & Speech": [
            { name: "Speech Recognition", level: 82 },
            { name: "Text-to-Speech (TTS)", level: 80 },
            { name: "Real-Time Voice Cloning", level: 70 },
            { name: "Tortoise TTS", level: 72 },
            { name: "Bark", level: 70 },
            { name: "Ollama Mistral (LLM)", level: 78 },
        ],
        "Databases & Tools": [
            { name: "ChromaDB (Vector DB)", level: 75 },
            { name: "Git", level: 88 },
            { name: "VS Code", level: 95 },
            { name: "Google Colab", level: 85 },
            { name: "Postman", level: 82 },
        ],
    },

    projects: [
        {
            id: "testcore",
            title: "Testcore",
            subtitle: "Online Examination System",
            role: "Frontend Developer",
            period: "July 2024 - Present",
            techStack: ["React", "TypeScript", "GSAP", "CSS", "REST APIs"],
            github: "https://github.com/CoderDoor",

            problem: "Educational institutions needed a robust, scalable online examination platform that could handle multiple user roles efficiently while providing a smooth, modern user experience.",

            solution: "Built a complete frontend for an online exam system supporting three distinct user roles: Students, College Administrators, and Examiners. Each role has tailored interfaces and functionalities.",

            features: [
                "Fully responsive UI with smooth GSAP animations",
                "Real-time API integration for Video calls, Chat, Login/Signup",
                "Student Portal: View timetable, take exams, manage account",
                "College Dashboard: Manage exam schedules and student data",
                "Examiner Interface: Upload questions, view submissions",
                "Form validations with conditional rendering",
                "Independent frontend logic and state management"
            ],

            architecture: {
                type: "frontend",
                layers: ["UI Components", "State Management", "API Layer", "Animation Engine"],
                roleAccess: ["Student", "College", "Examiner"]
            },

            impact: "Created a production-ready examination platform serving multiple educational institutions with real-time features and smooth user experience.",

            color: "#00f0ff",
            icon: "graduation"
        },
        {
            id: "jarvis",
            title: "Jarvis",
            subtitle: "AI Personal Assistant",
            role: "AI/NLP Developer",
            period: "July 2025 - Present",
            techStack: ["Python", "spaCy", "Transformers", "Ollama Mistral", "ChromaDB", "Speech Recognition"],
            github: "https://github.com/CoderDoor",

            problem: "Existing voice assistants lack true contextual understanding, emotional intelligence, and the ability to maintain meaningful conversations over time. They also require constant internet connectivity.",

            solution: "Built a voice-controlled AI assistant inspired by Iron Man's Jarvis, capable of understanding natural language, detecting emotions, and responding intelligently in real-time with memory capabilities.",

            features: [
                "Voice input/output using speech recognition and TTS",
                "Intent classification with spaCy and Transformers",
                "Entity recognition and emotion detection from text",
                "Local LLM integration (Ollama Mistral) for offline conversations",
                "Short-term memory for recent interactions",
                "Long-term vector-based memory using ChromaDB",
                "RAG implementation for smarter, memory-driven responses"
            ],

            architecture: {
                type: "ai-pipeline",
                layers: ["Voice I/O", "NLP Processing", "Intent & Entity Recognition", "LLM Reasoning", "Memory System", "Response Generation"],
                memoryTypes: ["Short-term (Session)", "Long-term (ChromaDB Vector Store)"]
            },

            impact: "Created an intelligent personal assistant that can maintain context across conversations, understand emotional nuances, and operate without internet dependency using local LLMs.",

            color: "#bf00ff",
            icon: "brain"
        },
        {
            id: "trading-journal",
            title: "Trading Journal",
            subtitle: "Voice-Powered Trade Analytics",
            role: "Full Stack Developer",
            period: "December 2025 - Present",
            techStack: ["Next.js", "TypeScript", "Electron", "SQLite", "Firebase", "Flutter", "Speech Recognition"],
            github: "https://github.com/CoderDoor",

            problem: "Traders struggle to maintain consistent journaling habits. Manual entry is tedious, existing tools lack voice input, and there's no easy way to track emotions, kill zones, and trading sessions across devices.",

            solution: "Built a comprehensive voice-powered trading journal that allows traders to log entries using natural speech, track emotions, analyze performance across sessions, and sync data seamlessly between desktop and mobile.",

            features: [
                "Voice-to-text trade entry with speech recognition",
                "Kill zone tracking (Asian, London, NY, London Close)",
                "Emotion tagging for psychological analysis",
                "Session-based checklist system",
                "Real-time Firebase cloud sync",
                "Desktop app (Electron) + Mobile app (Flutter)",
                "SQLite for local-first data storage",
                "Dashboard with trade analytics and insights"
            ],

            architecture: {
                type: "full-stack",
                layers: ["Voice Input", "Data Processing", "SQLite Storage", "Firebase Sync", "Analytics Engine", "Cross-Platform UI"],
                platforms: ["Desktop (Electron)", "Mobile (Flutter)", "Web (Next.js)"]
            },

            impact: "Created a production-ready trading tool that eliminates journaling friction, enabling traders to focus on strategy while automatically building a searchable database of their trading psychology and performance.",

            color: "#00ff88",
            icon: "chart"
        }
    ],

    certifications: [
        {
            title: "Toastmaster 2024",
            issuer: "Toastmasters International",
            description: "Leadership & Event Management Experience - Embraced stepping out of comfort zone as Sergeant at Arms (SAA). Ensured smooth event execution through timing, preparation, and protocol adherence.",
            year: 2024
        },
        {
            title: "BCG GenAI Job Simulation",
            issuer: "Forage",
            description: "Completed AI-powered financial chatbot development for BCG's GenAI Consulting team. Used Python with pandas for data manipulation. Created rule-based logic for 10-K and 10-Q report analysis.",
            year: 2025,
            month: "May"
        }
    ],

    education: [
        {
            degree: "Bachelor of Science in Computer Science",
            institution: "G H Raisoni College of Arts, Commerce and Science",
            location: "Wagholi, Pune, Maharashtra",
            year: 2026,
            gpa: "8.45"
        },
        {
            degree: "12th Standard",
            institution: "Nutan Vidyalay",
            location: "Malkapur, Maharashtra",
            year: 2023
        }
    ],

    languages: ["English", "Hindi", "Marathi"]
}

export type Project = typeof portfolioData.projects[0]
export type Skill = { name: string; level: number }
export type SkillCategory = keyof typeof portfolioData.skills
