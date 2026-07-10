"use client";
import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);
    const [isMounted, setIsMounted] = useState(false);
    const canvasRef = useRef(null);

    useEffect(() => {
        setIsMounted(true);
        if (window.innerWidth < 768) return;

        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let animationFrameId;

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const particles = [];
        
        // Colors for engine flame and sparks
        const colors = ['#ff4d4d', '#ff9e3d', '#ffda45', '#7059F8', '#a78eff'];

        class Particle {
            constructor(x, y, isClick = false, dx = 0, dy = 0) {
                this.x = x;
                this.y = y;
                
                if (isClick) {
                    // Explosion Burst
                    const angle = Math.random() * Math.PI * 2;
                    const speed = Math.random() * 15 + 2;
                    this.vx = Math.cos(angle) * speed;
                    this.vy = Math.sin(angle) * speed;
                    this.decay = Math.random() * 0.02 + 0.015;
                    this.size = Math.random() * 6 + 2;
                } else {
                    // Engine exhaust (shoots backwards based on mouse movement speed)
                    this.vx = -dx * (Math.random() * 0.15) + (Math.random() - 0.5) * 3;
                    this.vy = -dy * (Math.random() * 0.15) + (Math.random() - 0.5) * 3;
                    this.decay = Math.random() * 0.03 + 0.02;
                    this.size = Math.random() * 6 + 2;
                }
                
                this.life = 1; // 1 to 0
                this.color = colors[Math.floor(Math.random() * colors.length)];
            }
            update() {
                this.x += this.vx;
                this.y += this.vy;
                // Add slight gravity/drag if wanted, but floating is fine
                this.vx *= 0.92;
                this.vy *= 0.92;
                this.life -= this.decay;
                this.size *= 0.94; // shrink over time
            }
            draw(ctx) {
                ctx.beginPath();
                ctx.arc(this.x, this.y, Math.max(0, this.size), 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${this.hexToRgb(this.color)}, ${this.life})`;
                ctx.fill();
            }
            hexToRgb(hex) {
                const r = parseInt(hex.slice(1, 3), 16);
                const g = parseInt(hex.slice(3, 5), 16);
                const b = parseInt(hex.slice(5, 7), 16);
                return `${r}, ${g}, ${b}`;
            }
        }

        let lastPos = { x: -100, y: -100 };

        const updateMousePosition = (e) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
            
            // Add flame trail particles
            const dx = e.clientX - lastPos.x;
            const dy = e.clientY - lastPos.y;
            const dist = Math.hypot(dx, dy);
            
            if (dist > 3) { // Only emit if moved a bit
                for (let i = 0; i < 3; i++) {
                    particles.push(new Particle(e.clientX, e.clientY, false, dx, dy));
                }
                lastPos = { x: e.clientX, y: e.clientY };
            }
        };

        const handleClick = (e) => {
            // Click explosion
            for (let i = 0; i < 40; i++) {
                particles.push(new Particle(e.clientX, e.clientY, true));
            }
        };
        
        const handleMouseOver = (e) => {
            if (e.target.closest('a, button, .clickable, .magnetic, .project-card')) {
                setIsHovering(true);
            } else {
                setIsHovering(false);
            }
        };

        const handleResize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        window.addEventListener('mousemove', updateMousePosition);
        window.addEventListener('click', handleClick);
        window.addEventListener('mouseover', handleMouseOver);
        window.addEventListener('resize', handleResize);

        const loop = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Use lighter composite operation for glowing sparks
            ctx.globalCompositeOperation = 'screen';
            
            for (let i = particles.length - 1; i >= 0; i--) {
                const p = particles[i];
                p.update();
                if (p.life <= 0 || p.size <= 0.1) {
                    particles.splice(i, 1);
                } else {
                    p.draw(ctx);
                }
            }
            animationFrameId = requestAnimationFrame(loop);
        };
        loop();

        return () => {
            window.removeEventListener('mousemove', updateMousePosition);
            window.removeEventListener('click', handleClick);
            window.removeEventListener('mouseover', handleMouseOver);
            window.removeEventListener('resize', handleResize);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    if (!isMounted || (typeof window !== 'undefined' && window.innerWidth < 768)) return null;

    return (
        <>
            <canvas 
                ref={canvasRef} 
                className="no-print"
                style={{ 
                    position: 'fixed', 
                    top: 0, 
                    left: 0, 
                    width: '100%', 
                    height: '100%', 
                    pointerEvents: 'none', 
                    zIndex: 9998 
                }} 
            />
            <motion.div
                className="custom-cursor-dot no-print"
                animate={{
                    x: mousePosition.x - 5,
                    y: mousePosition.y - 5,
                    scale: isHovering ? 0 : 1,
                    opacity: 1
                }}
                transition={{ type: 'tween', ease: 'backOut', duration: 0.1 }}
                style={{ zIndex: 9999 }}
            />
            <motion.div
                className="custom-cursor-outline no-print"
                animate={{
                    x: mousePosition.x - 20,
                    y: mousePosition.y - 20,
                    scale: isHovering ? 1.5 : 1,
                    backgroundColor: isHovering ? 'rgba(112, 89, 248, 0.1)' : 'rgba(0,0,0,0)',
                    borderColor: isHovering ? 'rgba(0,0,0,0)' : 'var(--gradient-1)'
                }}
                transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.5 }}
                style={{ zIndex: 9999 }}
            />
        </>
    );
}
