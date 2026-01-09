import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
    title: 'Gaurav Patil | AI Developer & System Architect',
    description: 'Portfolio of Gaurav Patil - AI/NLP Developer, Frontend Architect, and System Builder.',
    keywords: ['AI Developer', 'NLP', 'React', 'TypeScript', 'Machine Learning', 'Full Stack Developer'],
    authors: [{ name: 'Gaurav Patil' }],
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en" className="scroll-smooth">
            <body className="bg-white text-primary antialiased">
                <main>
                    {children}
                </main>
            </body>
        </html>
    )
}
