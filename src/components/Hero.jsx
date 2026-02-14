import { useState, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Float, OrbitControls } from '@react-three/drei'
import { motion } from 'framer-motion'
import FloatingCore from './three/FloatingCore.jsx'
import Particles from './three/Particles.jsx'
import './Hero.css'

export default function Hero() {
    const [hovered, setHovered] = useState(false)

    return (
        <section className="hero section" id="hero">
            {/* ── 3D Canvas Background ── */}
            <div
                className="hero__canvas-wrap"
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
            >
                <Canvas
                    camera={{ position: [0, 0, 7], fov: 50 }}
                    dpr={[1, 2]}
                    gl={{ antialias: true, alpha: true }}
                >
                    <ambientLight intensity={0.2} />
                    <directionalLight position={[5, 5, 5]} intensity={0.4} color="#b0c4ff" />

                    <Suspense fallback={null}>
                        <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
                            <FloatingCore hovered={hovered} />
                        </Float>
                        <Particles />
                    </Suspense>

                    <OrbitControls
                        enableZoom={false}
                        enablePan={false}
                        autoRotate
                        autoRotateSpeed={0.4}
                        maxPolarAngle={Math.PI / 1.8}
                        minPolarAngle={Math.PI / 2.2}
                    />
                </Canvas>
            </div>

            {/* ── Foreground Content ── */}
            <div className="hero__content">
                <motion.p
                    className="hero__subtitle"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                >
                    Digital Architect | Coding &bull; Designing &bull; Editing
                </motion.p>

                <motion.h1
                    className="hero__title"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.5 }}
                >
                    ARPIT SINGH
                </motion.h1>

                <motion.p
                    className="hero__motto"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1 }}
                >
                    &ldquo;If you can dream it, I can code it.&rdquo;
                </motion.p>

                <motion.a
                    href="#services"
                    className="hero__cta"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 1.3 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <span className="hero__cta-icon">&#9654;</span>
                    View Projects
                </motion.a>
            </div>

            {/* ── Social Bar ── */}
            <motion.div
                className="hero__socials"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 1.5 }}
            >
                <a
                    href="https://t.me/arpitsingh47"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hero__social-link"
                    aria-label="Telegram"
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                    </svg>
                </a>
                <a
                    href="https://instagram.com/arpitsingh47"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hero__social-link"
                    aria-label="Instagram"
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
                    </svg>
                </a>
                <div className="hero__social-line" />
            </motion.div>

            {/* ── Bottom gradient fade ── */}
            <div className="hero__bottom-fade" />
        </section>
    )
}
