export default function Projects() {
    return (
        <section id="projects" className="projects section">
            <h2 className="section-title">Featured <span className="highlight">Projects</span></h2>
            <p className="section-subtitle">Check out some of my recent work bridging AI and Design</p>
            <div className="projects-grid">
                <div className="project-card glass-card">
                    <div className="project-img-container">
                        <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600" alt="AI Sentiment Analyzer" />
                    </div>
                    <div className="project-info">
                        <h3>AI Sentiment Analyzer</h3>
                        <p>A natural language processing model that predicts customer sentiment from textual reviews, visualizing the data in an intuitive dashboard.</p>
                        <a href="https://github.com/Nandita-AK" target="_blank" rel="noopener noreferrer" className="btn-text">View Source <i className="fa-solid fa-arrow-right"></i></a>
                    </div>
                </div>

                <div className="project-card glass-card">
                    <div className="project-img-container">
                        <img src="https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=600" alt="UI/UX Case Study" />
                    </div>
                    <div className="project-info">
                        <h3>EduLearn App Redesign</h3>
                        <p>A comprehensive UI/UX case study and prototype created with Figma focusing on accessible learning experiences for mobile users.</p>
                        <a href="https://github.com/Nandita-AK" target="_blank" rel="noopener noreferrer" className="btn-text">View Prototype <i className="fa-solid fa-arrow-right"></i></a>
                    </div>
                </div>

                <div className="project-card glass-card">
                    <div className="project-img-container">
                        <img src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=600" alt="Automation Pipeline" />
                    </div>
                    <div className="project-info">
                        <h3>N8N Data Automation</h3>
                        <p>An automated workflow pipeline built with N8N that triggers notifications and updates databases instantly based on specific online events.</p>
                        <a href="https://github.com/Nandita-AK" target="_blank" rel="noopener noreferrer" className="btn-text">View Details <i className="fa-solid fa-arrow-right"></i></a>
                    </div>
                </div>
            </div>
            <div className="more-projects">
                <a href="https://github.com/Nandita-AK" target="_blank" rel="noopener noreferrer" className="btn secondary">View More on GitHub</a>
            </div>
        </section>
    );
}
