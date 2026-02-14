import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './Navbar.css'

const navLinks = [
    { label: 'Home', href: '#hero', num: '01' },
    { label: 'Work', href: '#services', num: '02' },
    { label: 'About', href: '#showcase', num: '03' },
    { label: 'Contact', href: '#contact', num: '04' },
]

const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.4 } },
    exit: { opacity: 0, transition: { duration: 0.3, delay: 0.2 } },
}

const menuVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
    exit: { transition: { staggerChildren: 0.05, staggerDirection: -1 } },
}

const linkVariants = {
    hidden: { opacity: 0, y: 40, filter: 'blur(8px)' },
    visible: {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
    },
    exit: {
        opacity: 0,
        y: -20,
        filter: 'blur(4px)',
        transition: { duration: 0.25 },
    },
}

const lineVariants = {
    hidden: { scaleX: 0 },
    visible: { scaleX: 1, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.4 } },
    exit: { scaleX: 0, transition: { duration: 0.2 } },
}

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 60)
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    /* Lock body scroll when mobile menu is open */
    useEffect(() => {
        document.body.style.overflow = mobileOpen ? 'hidden' : ''
        return () => { document.body.style.overflow = '' }
    }, [mobileOpen])

    return (
        <motion.nav
            className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
            <a href="#hero" className="navbar__logo">
                <span className="navbar__logo-bracket">&lt;</span>
                AS
                <span className="navbar__logo-bracket">/&gt;</span>
            </a>

            <div className="navbar__links">
                {navLinks.map((link) => (
                    <a key={link.label} href={link.href} className="navbar__link">
                        {link.label}
                    </a>
                ))}
            </div>

            <button
                className={`navbar__burger ${mobileOpen ? 'open' : ''}`}
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle navigation"
            >
                <span />
                <span />
                <span />
            </button>

            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        className="navbar__mobile"
                        variants={overlayVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                    >
                        {/* Animated background accents */}
                        <motion.div
                            className="navbar__mobile-glow navbar__mobile-glow--1"
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0, opacity: 0 }}
                            transition={{ duration: 0.6, ease: 'easeOut' }}
                        />
                        <motion.div
                            className="navbar__mobile-glow navbar__mobile-glow--2"
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0, opacity: 0 }}
                            transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
                        />

                        <motion.div
                            className="navbar__mobile-menu"
                            variants={menuVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                        >
                            {navLinks.map((link) => (
                                <motion.a
                                    key={link.label}
                                    href={link.href}
                                    className="navbar__mobile-link"
                                    variants={linkVariants}
                                    onClick={() => setMobileOpen(false)}
                                    whileTap={{ scale: 0.95, x: 8 }}
                                >
                                    <span className="navbar__mobile-num">{link.num}</span>
                                    <span className="navbar__mobile-label">{link.label}</span>
                                </motion.a>
                            ))}
                        </motion.div>

                        {/* Bottom line separator */}
                        <motion.div className="navbar__mobile-line" variants={lineVariants} />

                        {/* Bottom social links */}
                        <motion.div
                            className="navbar__mobile-footer"
                            variants={linkVariants}
                        >
                            <a href="https://t.me/arpitsingh47" target="_blank" rel="noopener noreferrer">
                                Telegram
                            </a>
                            <span className="navbar__mobile-dot" />
                            <a href="https://instagram.com/arpitsingh47" target="_blank" rel="noopener noreferrer">
                                Instagram
                            </a>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    )
}
