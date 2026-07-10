"use client";
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MagneticHover from './MagneticHover';

const Sparkle = ({ x, y, color }) => (
    <motion.div
        initial={{ opacity: 1, scale: 0, x, y }}
        animate={{ 
            opacity: 0, 
            scale: [0, 1.2, 0], 
            x: x + (Math.random() - 0.5) * 120, 
            y: y + (Math.random() - 0.5) * 120 
        }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        style={{
            position: 'absolute',
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            backgroundColor: color,
            pointerEvents: 'none',
            zIndex: 10,
            boxShadow: `0 0 10px ${color}`
        }}
    />
);

const SocialButton = ({ href, icon, color, title, isSolid }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [sparkles, setSparkles] = useState([]);

    const handleClick = (e) => {
        e.preventDefault();
        // Generate sparkles from center of button
        const newSparkles = Array.from({ length: 15 }).map((_, i) => ({
            id: Date.now() + i,
            x: 25, // roughly center of 60px button
            y: 25,
            color: color === '#333333' ? '#ffffff' : color // white sparkles for github
        }));
        
        setSparkles(newSparkles);
        
        // Wait 0.5s to show sparkles, then open link and clean up
        setTimeout(() => {
            window.open(href, '_blank', 'noopener,noreferrer');
            setSparkles([]);
        }, 500);
    };

    return (
        <MagneticHover>
            <div style={{ position: 'relative' }}>
                <a 
                    href={href} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="social-btn" 
                    title={title}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    onClick={handleClick}
                    style={{
                        backgroundColor: isHovered ? color : 'rgba(112, 89, 248, 0.05)',
                        borderColor: isHovered ? color : 'var(--glass-border)',
                        color: isHovered ? '#fff' : 'var(--text-primary)',
                        transition: 'all 0.3s ease',
                        position: 'relative',
                        zIndex: 2
                    }}
                >
                    <i className={isSolid ? `fa-solid ${icon}` : `fa-brands ${icon}`}></i>
                </a>
                <AnimatePresence>
                    {sparkles.map(s => (
                        <Sparkle key={s.id} x={s.x} y={s.y} color={s.color} />
                    ))}
                </AnimatePresence>
            </div>
        </MagneticHover>
    );
};

const AchievementBadge = ({ href, icon, color, title, isSolid }) => {
    const [isHovered, setIsHovered] = useState(false);
    
    return (
        <MagneticHover>
            <a 
                href={href} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="achievement-badge"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px 28px',
                    borderRadius: '50px',
                    backgroundColor: isHovered ? color : 'rgba(255, 255, 255, 0.02)',
                    border: `1px solid ${isHovered ? color : 'var(--glass-border)'}`,
                    color: isHovered ? '#fff' : 'var(--text-primary)',
                    textDecoration: 'none',
                    fontWeight: 'bold',
                    transition: 'all 0.3s ease',
                    boxShadow: isHovered ? `0 10px 20px ${color}40` : 'none',
                    transform: isHovered ? 'translateY(-3px)' : 'none'
                }}
            >
                <i className={isSolid ? `fa-solid ${icon}` : `fa-brands ${icon}`} style={{ fontSize: '1.3rem' }}></i>
                <span style={{ fontFamily: 'Times New Roman, serif', fontSize: '1.1rem' }}>{title}</span>
            </a>
        </MagneticHover>
    );
};

export default function Footer() {
    return (
        <footer id="contact" className="footer glass-card" style={{ padding: '100px 20px 60px', minHeight: '450px', display: 'flex', flexDirection: 'column', justifyContent: 'center', marginTop: '60px' }}>
            <div className="contact-content">
                <h2 style={{ fontSize: '3rem', marginBottom: '15px' }}>Let's <span className="highlight">Connect</span></h2>
                <p style={{ marginBottom: '50px', fontSize: '1.1rem', color: '#999' }}>I'm always open to discussing tech, design, or new opportunities.</p>
                
                <div className="achievements-section" style={{ marginBottom: '50px' }}>
                    <h4 style={{ color: '#7059F8', textTransform: 'uppercase', letterSpacing: '3px', fontSize: '0.85rem', marginBottom: '25px', opacity: 0.9 }}>Achievements</h4>
                    <div style={{ display: 'flex', gap: '25px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <AchievementBadge href="https://www.hackerrank.com/profile/nanditaak19" icon="fa-hackerrank" color="#2EC866" title="HackerRank" />
                        <AchievementBadge href="https://leetcode.com/u/NanditaAK/" icon="fa-code" color="#FFA116" title="LeetCode" isSolid={true} />
                    </div>
                </div>

                <div className="social-links-section">
                    <h4 style={{ color: '#7059F8', textTransform: 'uppercase', letterSpacing: '3px', fontSize: '0.85rem', marginBottom: '25px', opacity: 0.9 }}>Social Media</h4>
                    <div className="social-links">
                        <SocialButton href="https://www.linkedin.com/in/nandita-a-k-97736b327/" icon="fa-linkedin-in" color="#0077b5" title="LinkedIn" />
                        <SocialButton href="https://github.com/Nandita-AK" icon="fa-github" color="#333333" title="GitHub" />
                        <SocialButton href="https://www.instagram.com/_daffo_dreams_?igsh=c2hraGJqZ3MzcHl2" icon="fa-instagram" color="#E1306C" title="Instagram" />
                        <SocialButton href="https://wa.me/918668119523" icon="fa-whatsapp" color="#25D366" title="WhatsApp" />
                        <SocialButton href="tel:8668119523" icon="fa-phone" color="#00aff0" title="Phone" isSolid={true} />
                    </div>
                </div>
                
                <p className="copyright" style={{ marginTop: '70px', opacity: 0.5 }}>© 2024 Nandita AK. Built with ❤️</p>
            </div>
        </footer>
    );
}
