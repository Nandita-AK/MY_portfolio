export default function About() {
    return (
        <section id="about" className="about section">
            <h2 className="section-title">About <span className="highlight">Me</span></h2>
            <div className="about-content glass-card">
                <div className="about-text">
                    <p>I am a passionate tech enthusiast currently in my <strong>B.Tech (AI & DS)</strong> journey (Batch 2024-2028) at <em>Bannari Amman Institute of Technology (BIT)</em>, Sathiyamangalam.</p>
                    <p>My interest lies at the intersection of data, automation, and human-centric design. I love building solutions that are not only functionally robust using AI and programming but also visually captivating and intuitive for the end user.</p>
                </div>
                <div className="stats">
                    <div className="stat">
                        <span className="stat-number">AI&DS</span>
                        <span className="stat-label">Major Focus</span>
                    </div>
                    <div className="stat">
                        <span className="stat-number">UI/UX</span>
                        <span className="stat-label">Creative Outlet</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
