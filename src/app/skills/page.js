"use client";
import React from 'react';

const skillCategories = [
    {
        title: "Programming",
        skills: [
            { name: "C", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg" },
            { name: "Java (Basics)", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
            { name: "Python", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
            { name: "Data Structures", img: "https://img.icons8.com/color/256/mind-map.png" },
            { name: "Algorithms", img: "https://img.icons8.com/color/256/rubiks-cube.png" }
        ],
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=100&w=2000"
    },
    {
        title: "UI/UX Design",
        skills: [
            { name: "Figma", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
            { name: "Framer", img: "https://cdn.simpleicons.org/framer" },
            { name: "Canva", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/canva/canva-original.svg" },
            { name: "Wireframing", img: "https://img.icons8.com/color/256/prototype.png" },
            { name: "Prototyping", img: "https://img.icons8.com/color/256/web-design.png" }
        ],
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=100&w=2000"
    },
    {
        title: "Frontend",
        skills: [
            { name: "HTML", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
            { name: "CSS", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
            { name: "JavaScript", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
            { name: "React", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
            { name: "Next.js", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" }
        ],
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=100&w=2000"
    },
    {
        title: "AI & Automation",
        skills: [
            { name: "Claude", img: "https://img.icons8.com/color/256/chatgpt.png" },
            { name: "N8N", img: "https://cdn.simpleicons.org/n8n/EA4B71" },
            { name: "Prompt Engineering", img: "https://img.icons8.com/color/256/console.png" },
            { name: "Workflow", img: "https://img.icons8.com/color/256/flow-chart.png" }
        ],
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=100&w=2000"
    },
    {
        title: "Marketing",
        skills: [
            { name: "Content", img: "https://img.icons8.com/color/256/commercial.png" },
            { name: "Strategy", img: "https://img.icons8.com/color/256/positive-dynamic.png" },
            { name: "SEO", img: "https://img.icons8.com/color/256/google-web-search.png" },
            { name: "Copywriting", img: "https://img.icons8.com/color/256/pen.png" }
        ],
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=100&w=2000"
    },
    {
        title: "Soft Skills",
        skills: [
            { name: "Communication", img: "https://img.icons8.com/color/256/communication.png" },
            { name: "Leadership", img: "https://img.icons8.com/color/256/leadership.png" },
            { name: "Teamwork", img: "https://img.icons8.com/color/256/teamwork.png" },
            { name: "Problem Solving", img: "https://img.icons8.com/color/256/puzzle.png" }
        ],
        image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=100&w=2000"
    }
];

export default function Skills() {
    return (
        <section id="skills" className="skills section" style={{ paddingBottom: '100px' }}>
            <div className="skills-header-banner" style={{ position: 'relative', width: '100%', aspectRatio: '16/4', borderRadius: '24px', overflow: 'hidden', border: '1px solid var(--glass-border)', marginTop: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img 
                    src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=100&w=2400" 
                    alt="Technology and Expertise" 
                    style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: 0 }} 
                />
                <h2 style={{ 
                    position: 'relative', 
                    zIndex: 1, 
                    fontFamily: 'Times New Roman, serif', 
                    fontSize: 'clamp(2.5rem, 6vw, 6rem)',
                    margin: 0,
                    color: 'white',
                    mixBlendMode: 'difference',
                    textTransform: 'uppercase',
                    letterSpacing: '5px',
                    textAlign: 'center'
                }}>
                    My Expertise
                </h2>
            </div>
            <div className="skills-container" style={{ display: 'flex', flexDirection: 'column', gap: '80px', marginTop: '50px' }}>
                {skillCategories.map((category, idx) => (
                    <div key={idx} className="skill-category-block">
                        <h3 style={{ fontSize: '2.5rem', marginBottom: '20px', fontFamily: 'Times New Roman, serif' }}>
                            {category.title}
                        </h3>
                        
                        <div className="skills-marquee-wrapper" style={{ overflowX: 'hidden', paddingBottom: '30px', paddingTop: '10px', whiteSpace: 'nowrap', cursor: 'grab' }}>
                            <div className="skills-marquee-inner" style={{ display: 'inline-flex', gap: '30px', animation: 'marquee 40s linear infinite', width: 'max-content' }}>
                                {[...category.skills, ...category.skills, ...category.skills, ...category.skills].map((skill, i) => {
                                    return (
                                        <div key={i} className="glass-card magnetic" style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: '20px', padding: '30px', borderRadius: '24px', border: '1px solid var(--glass-border)', minWidth: '220px' }}>
                                            <div style={{ width: '140px', height: '140px', borderRadius: '20px', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.02)', padding: '15px' }}>
                                                <img 
                                                    src={skill.img} 
                                                    alt={skill.name} 
                                                    style={{ 
                                                        width: '100%', 
                                                        height: '100%', 
                                                        objectFit: 'contain'
                                                    }} 
                                                />
                                            </div>
                                            <span style={{ fontSize: '1.4rem', fontWeight: 'bold', fontFamily: 'Times New Roman, serif' }}>{skill.name}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="category-wide-image" style={{ width: '100%', height: '400px', borderRadius: '24px', overflow: 'hidden', marginTop: '30px', border: '1px solid var(--glass-border)' }}>
                            <img 
                                src={category.image} 
                                alt={category.title} 
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                        </div>
                    </div>
                ))}
            </div>
            
            <style jsx global>{`
                @keyframes marquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                .skills-marquee-wrapper::-webkit-scrollbar {
                    height: 8px;
                }
                .skills-marquee-wrapper::-webkit-scrollbar-track {
                    background: rgba(255, 255, 255, 0.05);
                    border-radius: 10px;
                }
                .skills-marquee-wrapper::-webkit-scrollbar-thumb {
                    background: var(--gradient-1);
                    border-radius: 10px;
                }
                .skills-marquee-inner:hover {
                    animation-play-state: paused;
                }
            `}</style>
        </section>
    );
}
