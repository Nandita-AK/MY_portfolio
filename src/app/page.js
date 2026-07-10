import Link from 'next/link';

export default function Home() {
    return (
        <header className="hero" id="home">
            <div className="hero-content">
                <h2 className="greeting">Hi there, I'm</h2>
                <h1 className="name">Nandita AK</h1>
                <h3 className="role">AI & Data Science Student <span className="highlight">|</span> UI/UX Designer</h3>
                <p className="bio-short">Blending technical precision with creative vision. Currently pursuing B.Tech in AI & DS at BIT Sathiyamangalam.</p>
                <div className="cta-buttons">
                    <Link href="/contact" className="btn primary"><i className="fa-solid fa-envelope"></i> Let's Connect</Link>
                    <a href="https://github.com/Nandita-AK" target="_blank" rel="noopener noreferrer" className="btn secondary"><i className="fa-brands fa-github"></i> GitHub</a>
                </div>
            </div>
            <div className="hero-image-container">
                <div className="image-wrapper glass-card">
                    <img src="/image.png" alt="Nandita AK" className="profile-img" />
                </div>
            </div>
        </header>
    );
}
