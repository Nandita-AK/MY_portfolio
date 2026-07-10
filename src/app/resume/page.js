"use client";
import React from 'react';
import './resume.css';

export default function Resume() {
    const handlePrint = () => {
        window.print();
    };

    return (
        <section className="resume-wrapper section">
            
            <div className="print-btn-container no-print">
                <button onClick={handlePrint} className="btn print-btn magnetic">
                    <i className="fa-solid fa-print"></i> Print
                </button>
            </div>

            <div className="resume-document">

                {/* Left Sidebar */}
                <aside className="resume-sidebar">
                    <img src="/image.png" alt="Nandita AK" className="resume-profile-img" />
                    
                    <div className="sidebar-section">
                        <h2 className="sidebar-title">Contact</h2>
                        <ul className="contact-list">
                            <li><i className="fa-solid fa-envelope"></i> <a href="mailto:nanditaak19@gmail.com">nanditaak19@gmail.com</a></li>
                            <li><i className="fa-solid fa-phone"></i> <a href="tel:+918668119523">+91 866 811 9523</a></li>
                            <li><i className="fa-solid fa-location-dot"></i> Sathiyamangalam, TN</li>
                        </ul>
                    </div>

                    <div className="sidebar-section">
                        <h2 className="sidebar-title">Profiles</h2>
                        <ul className="contact-list">
                            <li><i className="fa-brands fa-linkedin"></i> <a href="https://linkedin.com/in/nandita-a-k-97736b327/" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
                            <li><i className="fa-brands fa-github"></i> <a href="https://github.com/Nandita-AK" target="_blank" rel="noopener noreferrer">GitHub</a></li>
                            <li><i className="fa-brands fa-hackerrank"></i> <a href="https://www.hackerrank.com/profile/nanditaak19" target="_blank" rel="noopener noreferrer">HackerRank</a></li>
                            <li><i className="fa-solid fa-code"></i> <a href="https://leetcode.com/u/NanditaAK/" target="_blank" rel="noopener noreferrer">LeetCode</a></li>
                        </ul>
                    </div>

                    <div className="sidebar-section">
                        <h2 className="sidebar-title">Skills</h2>
                        
                        <div className="resume-skills-group">
                            <h4>Programming</h4>
                            <ul>
                                <li>C</li><li>Java</li><li>Python</li><li>DSA</li>
                            </ul>
                        </div>
                        
                        <div className="resume-skills-group">
                            <h4>Frontend</h4>
                            <ul>
                                <li>HTML</li><li>CSS</li><li>JavaScript</li><li>React</li><li>Next.js</li>
                            </ul>
                        </div>
                        
                        <div className="resume-skills-group">
                            <h4>Design</h4>
                            <ul>
                                <li>Figma</li><li>Framer</li><li>Wireframing</li><li>Prototyping</li>
                            </ul>
                        </div>
                        
                        <div className="resume-skills-group">
                            <h4>AI & Automation</h4>
                            <ul>
                                <li>Claude</li><li>N8N</li><li>Prompt Eng</li>
                            </ul>
                        </div>
                    </div>
                </aside>

                {/* Right Main Content */}
                <main className="resume-main">
                    <div className="resume-header-main" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                            <h1>Nandita AK</h1>
                            <p>AI & Data Science | UI/UX Designer</p>
                        </div>
                        <div className="qr-code-container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            <img src="/qr-code.png" alt="Portfolio QR Code" className="resume-qr-code" />
                            <span style={{ fontSize: '0.65rem', color: '#666', marginTop: '4px', letterSpacing: '0.5px' }}>Scan for Web</span>
                        </div>
                    </div>

                    <div className="resume-section">
                        <h2 className="resume-section-title">Profile</h2>
                        <p>Passionate tech enthusiast bridging the gap between technical precision and creative vision. Focused on building solutions that are robust utilizing Artificial Intelligence and Data Science, while maintaining visually captivating and highly intuitive human-centric UI/UX designs. Proven ability to architect workflows and design modern interfaces.</p>
                    </div>

                    <div className="resume-section">
                        <h2 className="resume-section-title">Education</h2>
                        <div className="resume-item">
                            <div className="resume-item-header">
                                <h3>B.Tech in Artificial Intelligence & Data Science</h3>
                                <span className="date">2024 - 2028</span>
                            </div>
                            <h4>Bannari Amman Institute of Technology (BIT)</h4>
                            <p>Currently pursuing core subjects including Data Structures, Algorithms, Machine Learning fundamentals, and Web Development. Actively participating in technical symposiums and design challenges.</p>
                        </div>
                    </div>

                    <div className="resume-section">
                        <h2 className="resume-section-title">Projects</h2>
                        
                        <div className="resume-item">
                            <div className="resume-item-header">
                                <h3>AI Sentiment Analyzer</h3>
                                <span className="date">2024</span>
                            </div>
                            <p>Developed a natural language processing model to predict customer sentiment from textual reviews. Integrated into an intuitive web dashboard for live data visualization, bridging AI backend logic with a clean frontend design.</p>
                        </div>

                        <div className="resume-item">
                            <div className="resume-item-header">
                                <h3>EduLearn App Redesign</h3>
                                <span className="date">2024</span>
                            </div>
                            <p>Conducted a comprehensive UI/UX case study focusing on accessible learning experiences. Delivered user flows, wireframes, high-fidelity mockups, and interactive prototypes using Figma.</p>
                        </div>

                        <div className="resume-item">
                            <div className="resume-item-header">
                                <h3>N8N Data Automation Pipeline</h3>
                                <span className="date">2024</span>
                            </div>
                            <p>Architected an automated workflow pipeline that triggers notifications and updates cloud databases instantly based on specific online webhook events, significantly reducing manual data entry overhead.</p>
                        </div>
                    </div>
                </main>

            </div>
        </section>
    );
}
