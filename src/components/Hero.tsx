import React from 'react';

const Hero: React.FC = () => {
    return (
        <section className="container hero-section">

            {/* Left Content */}
            <div className="hero-left">
                <div className="hero-badge">
                    ✨ Full-stack developer
                </div>

                <h1 className="hero-title">
                    Joseph Lorenzo <span className="text-primary">Ferrer</span>
                </h1>

                <p className="hero-description">
                    I build reliable server-side systems and turn product ideas into secure, scalable services. I prefer the backend, but I ship end-to-end features—APIs, dashboards, and mobile clients.
                </p>

                <div className="hero-buttons">
                    <a href="#contact" className="hero-btn hero-btn-primary">
                        Let's collaborate →
                    </a>

                    <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="hero-btn hero-btn-outline">
                        Resume
                    </a>
                </div>
            </div>

            {/* Right Content - Code Card */}
            <div className="hero-right">
                <div className="code-card">
                    {/* Decorative blob behind */}
                    <div className="blob"></div>

                    {/* Inner Code Block */}
                    <div className="code-block">
                        <p><span className="text-primary">const</span> <span style={{ color: 'var(--secondary)' }}>developer</span> =</p>
                        <p>{'{'}</p>
                        <p style={{ paddingLeft: '20px' }}>stack: ['Node.js', 'React'],</p>
                        <p style={{ paddingLeft: '20px' }}>focus: 'backend-first architecture',</p>
                        <p style={{ paddingLeft: '20px' }}>principles: ['clarity', 'scalability', 'reliability'],</p>
                        <p style={{ paddingLeft: '20px' }}>craft: 'systems that work'</p>
                        <p>{'}'}</p>
                    </div>
                </div>
            </div>
        </section>
    );
};


export default Hero;
