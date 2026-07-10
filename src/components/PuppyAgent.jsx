"use client";
import React, { useRef, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, Environment, ContactShadows, Float, Sparkles } from '@react-three/drei';
import { motion, useScroll, useTransform } from 'framer-motion';
import * as THREE from 'three';

// Preload the model so it renders instantly
useGLTF.preload('/Meshy_AI_Chibi_Figure_0710090902_texture.glb');

function AvatarModel({ action }) {
    const { scene } = useGLTF('/Meshy_AI_Chibi_Figure_0710090902_texture.glb');
    const group = useRef();
    const sparklesRef = useRef();

    // Mouse tracking and animation
    useFrame((state) => {
        if (!group.current) return;
        
        // Smoothly rotate character to look at mouse
        if (action === 'idle') {
            const targetX = (state.mouse.x * Math.PI) / 3;
            const targetY = (state.mouse.y * Math.PI) / 5;
            
            group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, targetX, 0.05);
            group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -targetY, 0.05);
        } else if (action === 'spin') {
            // Rapid spin on click
            group.current.rotation.y += 0.25;
            if (sparklesRef.current) {
                sparklesRef.current.rotation.y -= 0.1; // Counter-rotate sparkles for a vortex effect
            }
        }
    });

    return (
        <group ref={group} dispose={null}>
            <primitive object={scene} scale={1.4} position={[0, -0.7, 0]} />
            
            {/* Fire/Sparkle Swarm Effect when active */}
            {action === 'spin' && (
                <group ref={sparklesRef}>
                    <Sparkles 
                        count={100} 
                        scale={3} 
                        size={6} 
                        speed={2} 
                        noise={2}
                        opacity={1} 
                        color="#ff9e3d" 
                    />
                    <Sparkles 
                        count={40} 
                        scale={3.5} 
                        size={10} 
                        speed={3} 
                        noise={3}
                        opacity={0.8} 
                        color="#7059F8" 
                    />
                </group>
            )}
        </group>
    );
}

export default function PuppyAgent() {
    const [action, setAction] = useState('idle');
    const { scrollYProgress } = useScroll();
    const [windowHeight, setWindowHeight] = useState(800);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
        setWindowHeight(window.innerHeight - 300);

        const handleClick = () => {
            setAction('spin');
            setTimeout(() => {
                setAction('idle');
            }, 1200); // Slightly longer for the fire effect
        };

        const handleResize = () => setWindowHeight(window.innerHeight - 300);

        window.addEventListener('click', handleClick);
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('click', handleClick);
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    // Translate Y based on scroll progress so the avatar travels up and down the page!
    const yPos = useTransform(scrollYProgress, [0, 1], [0, windowHeight]);

    // Don't render on mobile or server
    if (!isMounted || (typeof window !== 'undefined' && window.innerWidth < 768)) return null;

    // Framer motion variants for the container (bouncing)
    const containerVariants = {
        idle: { y: 0, scale: 1 },
        spin: { y: -20, scale: 1.1, transition: { type: 'spring', stiffness: 300 } }
    };

    return (
        <motion.div
            className="3d-avatar-container no-print"
            style={{
                position: 'fixed',
                left: '10px',
                top: '50px',
                y: yPos,
                zIndex: 9000,
                width: '160px', // Tight footprint so it doesn't cover text
                height: '240px', // Tall enough for no clipping
                cursor: 'pointer',
                userSelect: 'none',
            }}
            variants={containerVariants}
            animate={action}
            whileHover={{ scale: 1.1 }}
            onClick={(e) => {
                e.stopPropagation();
                setAction('spin');
                setTimeout(() => setAction('idle'), 1200);
            }}
        >
            <Canvas dpr={[1, 2]} camera={{ position: [0, 0.5, 5], fov: 45 }}>
                {/* Lighting setup for the 3D model */}
                <ambientLight intensity={0.7} />
                <directionalLight position={[10, 10, 5]} intensity={1.2} castShadow />
                <spotLight position={[-10, 10, 10]} angle={0.2} penumbra={1} intensity={1} />
                
                <Suspense fallback={null}>
                    <Float speed={2} rotationIntensity={0.2} floatIntensity={1.5}>
                        <AvatarModel action={action} />
                    </Float>
                    <Environment preset="city" />
                    <ContactShadows position={[0, -1.0, 0]} opacity={0.5} scale={5} blur={2.5} far={4} />
                </Suspense>
            </Canvas>
        </motion.div>
    );
}
