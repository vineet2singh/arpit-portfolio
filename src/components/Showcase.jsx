import { useState } from 'react'
import { motion } from 'framer-motion'
import './Showcase.css'

const skills = [
    {
        name: 'Python',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" width="28" height="28">
                <path d="M11.914 0C5.82 0 6.2 2.656 6.2 2.656l.007 2.752h5.814v.826H3.9S0 5.789 0 11.969c0 6.18 3.403 5.96 3.403 5.96h2.03v-2.867s-.109-3.402 3.35-3.402h5.766s3.24.052 3.24-3.134V3.188S18.28 0 11.914 0zM8.708 1.84a1.052 1.052 0 110 2.104 1.052 1.052 0 010-2.104z" fill="#3776AB" />
                <path d="M12.086 24c6.094 0 5.714-2.656 5.714-2.656l-.007-2.752h-5.814v-.826h8.121S24 18.211 24 12.031c0-6.18-3.403-5.96-3.403-5.96h-2.03v2.867s.109 3.402-3.35 3.402H9.451s-3.24-.052-3.24 3.134v5.338S5.72 24 12.086 24zm3.206-1.84a1.052 1.052 0 110-2.104 1.052 1.052 0 010 2.104z" fill="#FFD43B" />
            </svg>
        ),
        category: 'Language',
        color: '#3776AB',
    },
    {
        name: 'Java',
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
                <path d="M8.851 18.56s-.917.534.653.714c1.902.218 2.874.187 4.969-.211 0 0 .552.346 1.321.646-4.699 2.013-10.633-.118-6.943-1.149zm-.575-2.627s-1.028.762.542.924c2.032.209 3.636.227 6.413-.308 0 0 .384.389.987.602-5.679 1.661-12.007.13-7.942-.618z" fill="#E76F00" />
                <path d="M13.585 10.201c1.157 1.332-.304 2.533-.304 2.533s2.939-1.52 1.59-3.418c-1.261-1.772-2.228-2.654 3.007-5.68 0 0-8.216 2.052-4.293 6.565z" fill="#E76F00" />
                <path d="M19.595 20.111s.679.559-.747.991c-2.712.822-11.288 1.069-13.669.033-.855-.373.75-.89 1.254-.998.527-.114.828-.093.828-.093-.953-.671-6.156 1.318-2.643 1.886 9.58 1.55 17.462-.7 14.977-1.819zm-9.59-6.89s-4.362 1.036-1.544 1.412c1.189.159 3.561.123 5.77-.062 1.806-.152 3.618-.477 3.618-.477s-.637.272-1.098.586c-4.432 1.165-12.986.623-10.522-.569 2.082-1.006 3.776-.89 3.776-.89z" fill="#E76F00" />
                <path d="M17.128 14.956c4.502-2.34 2.421-4.589.968-4.285-.356.075-.515.14-.515.14s.132-.207.385-.296c2.875-1.011 5.086 2.981-.928 4.562 0 0 .07-.062.09-.121z" fill="#E76F00" />
                <path d="M14.401 0s2.494 2.494-2.365 6.33c-3.896 3.077-.889 4.832 0 6.836-2.274-2.053-3.943-3.858-2.824-5.54 1.644-2.469 6.197-3.665 5.189-7.626z" fill="#E76F00" />
                <path d="M9.734 23.924c4.322.277 10.959-.154 11.116-2.198 0 0-.302.775-3.572 1.391-3.688.694-8.239.613-10.937.168 0 0 .553.457 3.393.639z" fill="#E76F00" />
            </svg>
        ),
        category: 'Language',
        color: '#E76F00',
    },
    {
        name: 'C++',
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
                <path d="M22.394 6a.97.97 0 00-.347-.672l-.003-.002-.003-.002a.972.972 0 00-.384-.184C20.496 4.452 13.682 1.25 12.68.8c-.484-.218-1.063-.204-1.56.044-.428.214-7.18 3.396-8.291 3.918A1.028 1.028 0 002 5.868v12.264c0 .374.198.72.523.903.636.358 7.883 4.404 8.721 4.855.42.226.955.244 1.39.06.705-.3 8.274-4.097 8.983-4.452a.974.974 0 00.383-.373.98.98 0 00.14-.488V6.27a.97.97 0 00-.746-.27zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.109-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm5.778-5.555h-.889v.889h-.889v-.889h-.889v-.889H16v-.889h.889v-.889h.889v.889h.889v.889zm3.555 0h-.889v.889h-.889v-.889h-.889v-.889h.889v-.889h.889v.889h.889v.889z" fill="#659AD2" />
            </svg>
        ),
        category: 'Language',
        color: '#659AD2',
    },
    {
        name: 'HTML/CSS',
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
                <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.076-.914.203-2.129.033-.418H6.278l.074.834.671 7.573h7.894l-.296 3.234-2.633.726-2.612-.723-.168-1.918H6.691l.332 3.726 5.007 1.346 4.956-1.346.636-7.234.057-.656H8.531z" fill="#E44D26" />
            </svg>
        ),
        category: 'Frontend',
        color: '#E44D26',
    },
    {
        name: 'JavaScript',
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
                <path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.405-.6-.585-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.81-.18-1.26-.63-1.755-1.44l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z" fill="#F7DF1E" />
            </svg>
        ),
        category: 'Language',
        color: '#F7DF1E',
    },
    {
        name: 'React',
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
                <path d="M14.23 12.004a2.236 2.236 0 01-2.235 2.236 2.236 2.236 0 01-2.236-2.236 2.236 2.236 0 012.235-2.236 2.236 2.236 0 012.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.31 0-.594.068-.856.182C4.984 2.113 4.295 4.26 4.598 7.25c-2.528.933-4.1 2.34-4.1 3.756 0 1.424 1.594 2.846 4.145 3.78-.31 2.955.614 5.073 1.89 5.66.263.12.553.18.862.18 1.35 0 3.116-.962 4.897-2.628 1.786 1.675 3.556 2.647 4.91 2.647.304 0 .588-.06.846-.175 1.27-.567 1.98-2.72 1.674-5.7 2.487-.93 4.058-2.338 4.058-3.754 0-1.418-1.582-2.84-4.09-3.77.297-2.93-.405-5.06-1.674-5.645a1.93 1.93 0 00-.843-.173zM12 15.172a3.172 3.172 0 110-6.344 3.172 3.172 0 010 6.344z" fill="#61DAFB" />
            </svg>
        ),
        category: 'Frontend',
        color: '#61DAFB',
    },
    {
        name: 'Node.js',
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
                <path d="M11.998 24c-.321 0-.641-.084-.922-.247l-2.936-1.737c-.438-.245-.224-.332-.08-.383.585-.203.703-.25 1.326-.604.066-.037.152-.023.22.015l2.256 1.339c.082.045.198.045.275 0l8.795-5.076c.082-.047.134-.141.134-.238V6.921c0-.1-.053-.192-.137-.242l-8.791-5.072a.27.27 0 00-.271 0L3.075 6.68c-.086.05-.14.143-.14.242v10.15c0 .097.054.189.137.236l2.409 1.392c1.307.654 2.108-.116 2.108-.89V7.787c0-.142.114-.253.256-.253h1.115c.139 0 .255.112.255.253v10.021c0 1.745-.95 2.745-2.604 2.745-.508 0-.909 0-2.026-.551L2.28 18.675c-.57-.329-.922-.943-.922-1.604V6.921c0-.66.352-1.276.922-1.605L11.075.24a1.762 1.762 0 011.846 0l8.794 5.076c.57.329.924.945.924 1.605v10.15c0 .66-.354 1.273-.924 1.604l-8.794 5.078c-.28.163-.6.247-.923.247z" fill="#539E43" />
            </svg>
        ),
        category: 'Backend',
        color: '#539E43',
    },
    {
        name: 'Git',
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
                <path d="M23.546 10.93L13.067.452a1.55 1.55 0 00-2.188 0L8.708 2.627l2.76 2.76a1.838 1.838 0 012.327 2.341l2.66 2.66a1.838 1.838 0 011.9 3.039 1.837 1.837 0 01-2.6 0 1.846 1.846 0 01-.404-2.015l-2.48-2.48v6.528a1.834 1.834 0 01.5.26 1.838 1.838 0 010 2.6 1.838 1.838 0 01-2.6 0 1.838 1.838 0 010-2.598c.19-.192.42-.332.666-.415V9.385a1.84 1.84 0 01-.666-.415 1.843 1.843 0 01-.378-2.004L8.2 4.18.453 11.93a1.548 1.548 0 000 2.188l10.48 10.477a1.55 1.55 0 002.186 0l10.427-10.477a1.548 1.548 0 000-2.188" fill="#F05033" />
            </svg>
        ),
        category: 'Tool',
        color: '#F05033',
    },
    {
        name: 'Premiere Pro',
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
                <path d="M10.75 2.567v18.866a.442.442 0 01-.44.442H3.335a.442.442 0 01-.442-.442V2.567c0-.244.198-.442.442-.442h6.975c.244 0 .44.198.44.442zM21.107 7.8v8.4c0 .244-.198.442-.442.442h-6.04a.442.442 0 01-.442-.442V7.8c0-.244.198-.442.442-.442h6.04c.244 0 .442.198.442.442z" fill="#9999FF" />
                <path d="M8.236 8.727H6.342v4.56h1.067c.578 0 1.023-.133 1.335-.4.311-.266.467-.656.467-1.17V9.9c0-.42-.122-.742-.364-.964-.244-.223-.578-.234-.611-.21z" fill="#9999FF" />
            </svg>
        ),
        category: 'Creative',
        color: '#9999FF',
    },
    {
        name: 'After Effects',
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
                <path d="M10.75 2.567v18.866a.442.442 0 01-.44.442H3.335a.442.442 0 01-.442-.442V2.567c0-.244.198-.442.442-.442h6.975c.244 0 .44.198.44.442zM21.107 7.8v8.4c0 .244-.198.442-.442.442h-6.04a.442.442 0 01-.442-.442V7.8c0-.244.198-.442.442-.442h6.04c.244 0 .442.198.442.442z" fill="#9999FF" />
                <path d="M8.5 13.574l-.772-2.636-.792 2.636H8.5zm.415 1.353H5.858l-.508 1.694H4.108L6.71 8.727H8.04l2.594 5.894h-1.22l-.498-1.694zM18.208 12.16h-2.75v1.27h2.442v.978h-2.442v1.428h2.85v.978h-3.95V11.18h3.85v.978z" fill="#9999FF" />
            </svg>
        ),
        category: 'Creative',
        color: '#9999FF',
    },
]

const projects = [
    {
        title: 'Telegram Bot Suite',
        category: 'Bot Development',
        gradient: 'linear-gradient(135deg, #0a1628 0%, #0d2137 100%)',
        accentColor: '#00e5ff',
        illustration: (
            <svg viewBox="0 0 260 150" fill="none" className="showcase__marquee-svg">
                <rect x="30" y="20" width="200" height="110" rx="8" fill="#0d1117" stroke="#1a2a3a" strokeWidth="1" />
                <circle cx="48" cy="34" r="4" fill="#ff5f57" /><circle cx="62" cy="34" r="4" fill="#ffbd2e" /><circle cx="76" cy="34" r="4" fill="#28ca41" />
                <line x1="30" y1="44" x2="230" y2="44" stroke="#1a2a3a" strokeWidth="1" />
                <rect x="44" y="54" width="60" height="6" rx="3" fill="#00e5ff" opacity="0.6" />
                <rect x="110" y="54" width="40" height="6" rx="3" fill="#ffab40" opacity="0.4" />
                <rect x="44" y="68" width="30" height="6" rx="3" fill="#7c3aed" opacity="0.5" />
                <rect x="80" y="68" width="80" height="6" rx="3" fill="#00e5ff" opacity="0.3" />
                <rect x="44" y="82" width="50" height="6" rx="3" fill="#28ca41" opacity="0.4" />
                <rect x="44" y="96" width="90" height="6" rx="3" fill="#ffab40" opacity="0.3" />
                <rect x="44" y="110" width="20" height="6" rx="3" fill="#00e5ff" opacity="0.7" />
                <rect x="70" y="110" width="2" height="8" fill="#00e5ff" opacity="0.9"><animate attributeName="opacity" values="1;0;1" dur="1.2s" repeatCount="indefinite" /></rect>
                <circle cx="200" cy="90" r="18" fill="#00e5ff" fillOpacity="0.08" stroke="#00e5ff" strokeWidth="1" strokeOpacity="0.3" />
            </svg>
        ),
    },
    {
        title: 'Cinematic Reels Pack',
        category: 'Video Editing',
        gradient: 'linear-gradient(135deg, #1a0a0a 0%, #2d1515 100%)',
        accentColor: '#ff6b2b',
        illustration: (
            <svg viewBox="0 0 260 150" fill="none" className="showcase__marquee-svg">
                <rect x="20" y="30" width="220" height="90" rx="6" fill="#1a1010" stroke="#3d2020" strokeWidth="1" />
                {[0, 1, 2, 3, 4, 5, 6, 7].map(i => <rect key={i} x={35 + i * 27} y="34" width="8" height="6" rx="1.5" fill="#2a1515" stroke="#4d2525" strokeWidth="0.5" />)}
                {[0, 1, 2, 3, 4, 5, 6, 7].map(i => <rect key={`b${i}`} x={35 + i * 27} y="110" width="8" height="6" rx="1.5" fill="#2a1515" stroke="#4d2525" strokeWidth="0.5" />)}
                <rect x="35" y="48" width="55" height="55" rx="3" fill="#ff6b2b" fillOpacity="0.12" stroke="#ff6b2b" strokeWidth="0.5" strokeOpacity="0.3" />
                <circle cx="62" cy="75" r="14" fill="#ff6b2b" fillOpacity="0.2" stroke="#ff6b2b" strokeWidth="1.5" />
                <polygon points="58,68 58,82 72,75" fill="#ff6b2b" opacity="0.8" />
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => <rect key={`w${i}`} x={110 + i * 8} y={75 - (10 + Math.sin(i) * 12)} width="3" height={20 + Math.sin(i) * 24} rx="1.5" fill="#ff6b2b" opacity={0.2 + i * 0.05} />)}
            </svg>
        ),
    },
    {
        title: 'E-Commerce Dashboard',
        category: 'Web Development',
        gradient: 'linear-gradient(135deg, #080d18 0%, #0f1a2e 100%)',
        accentColor: '#00e5ff',
        illustration: (
            <svg viewBox="0 0 260 150" fill="none" className="showcase__marquee-svg">
                <rect x="20" y="15" width="220" height="120" rx="8" fill="#0a1220" stroke="#1a2a40" strokeWidth="1" />
                <rect x="20" y="15" width="220" height="22" rx="8" fill="#0d1628" />
                <circle cx="36" cy="26" r="3.5" fill="#ff5f57" /><circle cx="48" cy="26" r="3.5" fill="#ffbd2e" /><circle cx="60" cy="26" r="3.5" fill="#28ca41" />
                <rect x="24" y="40" width="45" height="90" fill="#0d1628" />
                <rect x="30" y="48" width="30" height="4" rx="2" fill="#00e5ff" opacity="0.4" />
                <rect x="30" y="58" width="24" height="3" rx="1.5" fill="#ffffff" opacity="0.1" />
                <rect x="30" y="66" width="28" height="3" rx="1.5" fill="#ffffff" opacity="0.1" />
                <rect x="75" y="44" width="80" height="50" rx="4" fill="#0f1a2e" stroke="#1a2a40" strokeWidth="0.5" />
                <polyline points="82,82 95,70 108,76 121,58 134,64 147,50" stroke="#00e5ff" strokeWidth="1.5" fill="none" />
                <rect x="162" y="44" width="72" height="22" rx="4" fill="#0f1a2e" stroke="#1a2a40" strokeWidth="0.5" />
                <rect x="168" y="50" width="20" height="4" rx="2" fill="#28ca41" opacity="0.5" />
                <rect x="162" y="72" width="72" height="22" rx="4" fill="#0f1a2e" stroke="#1a2a40" strokeWidth="0.5" />
                <rect x="168" y="78" width="20" height="4" rx="2" fill="#ff6b2b" opacity="0.5" />
            </svg>
        ),
    },
    {
        title: 'Community Manager Bot',
        category: 'Bot Development',
        gradient: 'linear-gradient(135deg, #0a1020 0%, #131a30 100%)',
        accentColor: '#7c3aed',
        illustration: (
            <svg viewBox="0 0 260 150" fill="none" className="showcase__marquee-svg">
                <rect x="40" y="20" width="120" height="30" rx="12" fill="#7c3aed" fillOpacity="0.12" stroke="#7c3aed" strokeWidth="0.8" />
                <rect x="50" y="30" width="60" height="5" rx="2.5" fill="#7c3aed" opacity="0.3" />
                <rect x="100" y="60" width="130" height="30" rx="12" fill="#00e5ff" fillOpacity="0.08" stroke="#00e5ff" strokeWidth="0.8" />
                <rect x="110" y="70" width="70" height="5" rx="2.5" fill="#00e5ff" opacity="0.3" />
                <rect x="30" y="100" width="140" height="30" rx="12" fill="#7c3aed" fillOpacity="0.08" stroke="#7c3aed" strokeWidth="0.8" />
                <rect x="40" y="110" width="80" height="5" rx="2.5" fill="#7c3aed" opacity="0.25" />
                <circle cx="210" cy="40" r="22" fill="#7c3aed" fillOpacity="0.1" stroke="#7c3aed" strokeWidth="1" />
                <circle cx="205" cy="39" r="2" fill="#7c3aed" /><circle cx="215" cy="39" r="2" fill="#7c3aed" />
                <circle cx="210" cy="40" r="30" stroke="#7c3aed" strokeWidth="0.5" opacity="0.15" fill="none" />
            </svg>
        ),
    },
    {
        title: 'Motion Graphics Reel',
        category: 'Video Editing',
        gradient: 'linear-gradient(135deg, #18100a 0%, #2a1a0a 100%)',
        accentColor: '#ffab40',
        illustration: (
            <svg viewBox="0 0 260 150" fill="none" className="showcase__marquee-svg">
                <rect x="30" y="20" width="200" height="110" rx="6" fill="#140e08" stroke="#3d2a10" strokeWidth="1" />
                <circle cx="100" cy="70" r="28" stroke="#ffab40" strokeWidth="1.5" fill="#ffab40" fillOpacity="0.06">
                    <animateTransform attributeName="transform" type="rotate" values="0 100 70;360 100 70" dur="8s" repeatCount="indefinite" />
                </circle>
                <rect x="135" y="45" width="50" height="50" rx="2" stroke="#ff6b2b" strokeWidth="1" fill="#ff6b2b" fillOpacity="0.05" transform="rotate(15 160 70)" />
                <polygon points="80,90 60,120 100,120" stroke="#ffab40" strokeWidth="1" fill="#ffab40" fillOpacity="0.08" />
                <line x1="60" y1="40" x2="180" y2="40" stroke="#ffab40" strokeWidth="0.5" opacity="0.2" strokeDasharray="4 4">
                    <animate attributeName="strokeDashoffset" values="0;-16" dur="1s" repeatCount="indefinite" />
                </line>
                <circle cx="70" cy="40" r="3" fill="#ffab40" opacity="0.6" /><circle cx="130" cy="40" r="3" fill="#ffab40" opacity="0.4" /><circle cx="170" cy="40" r="3" fill="#ffab40" opacity="0.8" />
                <rect x="30" y="115" width="200" height="12" fill="#1a1208" />
                <rect x="60" y="117" width="40" height="8" rx="2" fill="#ffab40" opacity="0.3" />
                <rect x="110" y="117" width="30" height="8" rx="2" fill="#ff6b2b" opacity="0.25" />
                <rect x="150" y="117" width="50" height="8" rx="2" fill="#ffab40" opacity="0.2" />
            </svg>
        ),
    },
    {
        title: 'Portfolio Website',
        category: 'Web Development',
        gradient: 'linear-gradient(135deg, #080818 0%, #101028 100%)',
        accentColor: '#00e5ff',
        illustration: (
            <svg viewBox="0 0 260 150" fill="none" className="showcase__marquee-svg">
                <rect x="25" y="18" width="210" height="115" rx="8" fill="#0a0a1a" stroke="#1a1a3a" strokeWidth="1" />
                <rect x="25" y="18" width="210" height="20" rx="8" fill="#0e0e22" />
                <circle cx="40" cy="28" r="3" fill="#ff5f57" /><circle cx="51" cy="28" r="3" fill="#ffbd2e" /><circle cx="62" cy="28" r="3" fill="#28ca41" />
                <rect x="30" y="42" width="200" height="50" fill="#08081a" />
                <rect x="80" y="52" width="100" height="8" rx="3" fill="#00e5ff" opacity="0.25" />
                <rect x="95" y="64" width="70" height="5" rx="2.5" fill="#ffffff" opacity="0.08" />
                <rect x="105" y="74" width="50" height="10" rx="5" fill="#ff6b2b" fillOpacity="0.2" stroke="#ff6b2b" strokeWidth="0.5" />
                <rect x="35" y="98" width="58" height="30" rx="4" fill="#ffffff" fillOpacity="0.03" stroke="#1a1a3a" strokeWidth="0.5" />
                <rect x="101" y="98" width="58" height="30" rx="4" fill="#ffffff" fillOpacity="0.03" stroke="#1a1a3a" strokeWidth="0.5" />
                <rect x="167" y="98" width="58" height="30" rx="4" fill="#ffffff" fillOpacity="0.03" stroke="#1a1a3a" strokeWidth="0.5" />
                <rect x="41" y="104" width="30" height="4" rx="2" fill="#00e5ff" opacity="0.15" />
                <rect x="107" y="104" width="25" height="4" rx="2" fill="#00e5ff" opacity="0.12" />
                <rect x="173" y="104" width="35" height="4" rx="2" fill="#00e5ff" opacity="0.1" />
            </svg>
        ),
    },
]

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
}

const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.8, rotateX: 15 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        rotateX: 0,
        transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
}

/* Tilt effect hook */
function useTilt() {
    const [style, setStyle] = useState({})

    const handleMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top
        const centerX = rect.width / 2
        const centerY = rect.height / 2
        const rotateX = ((y - centerY) / centerY) * -8
        const rotateY = ((x - centerX) / centerX) * 8
        const glowX = (x / rect.width) * 100
        const glowY = (y / rect.height) * 100

        setStyle({
            transform: `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.04, 1.04, 1.04)`,
            '--glow-x': `${glowX}%`,
            '--glow-y': `${glowY}%`,
        })
    }

    const handleLeave = () => {
        setStyle({
            transform: 'perspective(600px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
            '--glow-x': '50%',
            '--glow-y': '50%',
        })
    }

    return { style, handleMove, handleLeave }
}

function SkillCard({ skill }) {
    const { style, handleMove, handleLeave } = useTilt()

    return (
        <motion.div
            className="skill-card"
            variants={cardVariants}
            onMouseMove={handleMove}
            onMouseLeave={handleLeave}
            style={{ ...style, '--card-color': skill.color }}
            whileTap={{ scale: 0.97 }}
        >
            {/* Animated border glow */}
            <div className="skill-card__glow" />
            {/* Floating light that follows cursor */}
            <div className="skill-card__spotlight" />

            <div className="skill-card__icon">{skill.icon}</div>
            <h4 className="skill-card__name">{skill.name}</h4>
            <span className="skill-card__category">{skill.category}</span>

            {/* Animated corner accent */}
            <div className="skill-card__corner skill-card__corner--tl" />
            <div className="skill-card__corner skill-card__corner--br" />
        </motion.div>
    )
}

export default function Showcase() {
    return (
        <section className="showcase section reveal-section" id="showcase">
            {/* ── Heading ── */}
            <div className="showcase__header reveal-item">
                <p className="showcase__label">Portfolio</p>
                <h2 className="showcase__heading">Selected Work</h2>
            </div>

            {/* ── Marquee ── */}
            <div className="showcase__marquee-wrap reveal-item">
                <div className="showcase__marquee">
                    {[...projects, ...projects].map((p, i) => (
                        <div key={i} className="showcase__marquee-card glass-card" style={{ '--card-accent': p.accentColor }}>
                            <div className="showcase__marquee-thumb" style={{ background: p.gradient }}>
                                {p.illustration}
                                <span className="showcase__marquee-play">&#9654;</span>
                            </div>
                            <h4 className="showcase__marquee-title">{p.title}</h4>
                            <p className="showcase__marquee-cat">{p.category}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* ── Tech Stack ── */}
            <div className="showcase__skills reveal-item">
                <p className="showcase__skills-label">Tech Stack</p>
                <h3 className="showcase__skills-heading">Tools &amp; Technologies</h3>

                <motion.div
                    className="showcase__skills-grid"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                >
                    {skills.map((skill) => (
                        <SkillCard key={skill.name} skill={skill} />
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
