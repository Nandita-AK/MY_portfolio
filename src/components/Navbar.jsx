"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Menu, X } from 'lucide-react';
import MagneticHover from './MagneticHover';

export default function Navbar() {
    const pathname = usePathname();
    const [theme, setTheme] = useState('dark');
    const [mounted, setMounted] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        setMounted(true);
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) {
            setTheme(savedTheme);
            document.body.setAttribute('data-theme', savedTheme);
        }
    }, []);

    const toggleTheme = () => {
        const newTheme = theme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
        localStorage.setItem('theme', newTheme);
        if (newTheme === 'light') {
            document.body.setAttribute('data-theme', 'light');
        } else {
            document.body.removeAttribute('data-theme');
        }
    };

    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false);
    };

    return (
        <nav className="glass-nav glass-card">
            <div className="logo">Nandita AK.</div>
            <ul className={`nav-links ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
                <li onClick={closeMobileMenu}><Link href="/" className={pathname === '/' ? 'active' : ''}>Home</Link></li>
                <li onClick={closeMobileMenu}><Link href="/about" className={pathname === '/about' ? 'active' : ''}>About</Link></li>
                <li onClick={closeMobileMenu}><Link href="/skills" className={pathname === '/skills' ? 'active' : ''}>Skills</Link></li>
                <li onClick={closeMobileMenu}><Link href="/projects" className={pathname === '/projects' ? 'active' : ''}>Projects</Link></li>
                <li onClick={closeMobileMenu}><Link href="/resume" className={pathname === '/resume' ? 'active' : ''}>Resume</Link></li>
                <li onClick={closeMobileMenu}><Link href="/contact" className={pathname === '/contact' ? 'active' : ''}>Contact</Link></li>
            </ul>
            
            <div className="nav-controls" style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                <MagneticHover>
                    <button id="theme-toggle" className="theme-toggle-btn" aria-label="Toggle Theme" onClick={toggleTheme}>
                        {mounted && (
                            <AnimatePresence mode="wait" initial={false}>
                                <motion.div
                                    key={theme}
                                    initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                                    exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
                                    transition={{ duration: 0.3 }}
                                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                                >
                                    {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                                </motion.div>
                            </AnimatePresence>
                        )}
                    </button>
                </MagneticHover>

                <button 
                    className="mobile-menu-btn" 
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
                    aria-label="Toggle Menu"
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>
        </nav>
    );
}
