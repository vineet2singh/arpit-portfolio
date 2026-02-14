import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './Services.css'

const services = [
    {
        id: '01',
        title: 'Custom Bot Development',
        description:
            'Powerful, scalable Telegram bots built with Python. From automation scripts to full-featured interactive bots for communities and businesses.',
        icon: (
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
                <line x1="14" y1="4" x2="10" y2="20" />
            </svg>
        ),
        tags: ['Python', 'Telegram API', 'Automation', 'Async'],
    },
    {
        id: '02',
        title: 'Professional Video Editing',
        description:
            'Viral-ready shorts, reels, and cinematic edits. Motion graphics, color grading, and sound design that stop the scroll.',
        icon: (
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18" />
                <line x1="7" y1="2" x2="7" y2="22" />
                <line x1="17" y1="2" x2="17" y2="22" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <line x1="2" y1="7" x2="7" y2="7" />
                <line x1="2" y1="17" x2="7" y2="17" />
                <line x1="17" y1="17" x2="22" y2="17" />
                <line x1="17" y1="7" x2="22" y2="7" />
            </svg>
        ),
        tags: ['Premiere Pro', 'After Effects', 'Reels', 'Shorts'],
    },
    {
        id: '03',
        title: 'Web Development',
        description:
            'Modern, responsive websites and web applications. Clean code, dynamic interfaces, and performance-first architecture.',
        icon: (
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                <line x1="8" y1="21" x2="16" y2="21" />
                <line x1="12" y1="17" x2="12" y2="21" />
            </svg>
        ),
        tags: ['React', 'HTML/CSS', 'JavaScript', 'Vite'],
    },
    {
        id: '04',
        title: 'Application Development',
        description:
            'Cross-platform mobile applications built with Flutter. Beautiful UI, smooth animations, and native performance on both iOS and Android.',
        icon: (
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                <line x1="12" y1="18" x2="12.01" y2="18" />
            </svg>
        ),
        tags: ['Flutter', 'Dart', 'iOS', 'Android'],
    },
]

export default function Services() {
    const [activeIndex, setActiveIndex] = useState(0)
    const active = services[activeIndex]

    return (
        <section className="services section reveal-section" id="services">
            {/* Code rain background effect */}
            <div className="services__rain" aria-hidden="true">
                {Array.from({ length: 12 }).map((_, i) => (
                    <div key={i} className="services__rain-col" style={{ animationDelay: `${i * 0.3}s`, left: `${(i / 12) * 100}%` }}>
                        {'01101001'.repeat(4)}
                    </div>
                ))}
            </div>

            <div className="services__header reveal-item">
                <p className="services__label">What I Do</p>
                <h2 className="services__heading">Services</h2>
            </div>

            <div className="services__stage">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={active.id}
                        className="services__card glass-card accent-glow-cyan"
                        initial={{ opacity: 0, y: 40, rotateX: 10 }}
                        animate={{ opacity: 1, y: 0, rotateX: 0 }}
                        exit={{ opacity: 0, y: -30 }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <div className="services__card-icon">{active.icon}</div>
                        <h3 className="services__card-title">{active.title}</h3>
                        <p className="services__card-desc">{active.description}</p>
                        <div className="services__card-tags">
                            {active.tags.map((tag) => (
                                <span key={tag} className="services__tag">{tag}</span>
                            ))}
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Pagination slider */}
            <div className="services__pagination reveal-item">
                {services.map((s, i) => (
                    <button
                        key={s.id}
                        className={`services__page-btn ${i === activeIndex ? 'active' : ''}`}
                        onClick={() => setActiveIndex(i)}
                    >
                        <span className="services__page-num">{s.id}</span>
                        <span className="services__page-label">{s.title}</span>
                    </button>
                ))}
                {/* Progress bar */}
                <div className="services__progress">
                    <motion.div
                        className="services__progress-fill"
                        animate={{ width: `${((activeIndex + 1) / services.length) * 100}%` }}
                        transition={{ duration: 0.5 }}
                    />
                </div>
            </div>
        </section>
    )
}
