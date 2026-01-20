import React from 'react';

const Hero: React.FC = () => {
    return (
        <section style={{
            minHeight: 'calc(100vh - var(--nav-height))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 0 60px 0',
            background: 'radial-gradient(circle at 50% 50%, #ffffff 0%, #f8fafc 100%)' // Subtle radial
        }} className="container">

            {/* Left Content */}
            <div style={{ flex: 1, paddingRight: '40px' }}>
                <div style={{
                    display: 'inline-block',
                    padding: '8px 16px',
                    background: '#ede9fe',
                    color: 'var(--primary)',
                    borderRadius: '20px',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    marginBottom: '24px'
                }}>
                    ✨ Full-stack developer
                </div>

                <h1 style={{ fontSize: '4rem', lineHeight: 1.1, marginBottom: '24px', fontWeight: 800 }}>
                    Joseph Lorenzo <span style={{ color: 'var(--primary)' }}>Ferrer</span>
                </h1>

                <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '500px', marginBottom: '32px' }}>
                    I build reliable server-side systems and turn product ideas into secure, scalable services. I prefer the backend, but I ship end-to-end featuresAPIs, dashboards, and mobile clients.
                </p>

                <div style={{ display: 'flex', gap: '16px', marginBottom: '40px' }}>
                    <a href="#contact" style={{
                        padding: '12px 24px',
                        background: 'var(--primary)',
                        color: 'white',
                        borderRadius: '8px',
                        fontWeight: 600,
                        display: 'inline-block'
                    }}>
                        Let's collaborate →
                    </a>

                    <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" style={{
                        padding: '12px 24px',
                        border: '1px solid #e2e8f0',
                        borderRadius: '8px',
                        fontWeight: 600,
                        display: 'inline-block'
                    }}>
                        Resume
                    </a>
                </div>
            </div>

            {/* Right Content - Code Card */}
            <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end' }}>
                <div style={{
                    background: 'var(--gradient-card)',
                    border: '1px solid white',
                    padding: '40px',
                    borderRadius: '24px',
                    boxShadow: '0 20px 25px -5px rgba(99, 102, 241, 0.1), 0 10px 10px -5px rgba(99, 102, 241, 0.04)',
                    width: '450px',
                    aspectRatio: '1/1',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative'
                }}>
                    {/* Decorative blob behind */}
                    <div style={{
                        position: 'absolute',
                        top: '-20px',
                        right: '-20px',
                        width: '100px',
                        height: '100px',
                        background: 'var(--primary)',
                        filter: 'blur(60px)',
                        opacity: 0.2,
                        borderRadius: '50%',
                        zIndex: -1
                    }}></div>

                    {/* Inner Code Block */}
                    <div style={{
                        fontFamily: 'monospace',
                        color: '#4c1d95',
                        fontSize: '0.9rem',
                        lineHeight: 1.6
                    }}>
                        <p><span style={{ color: 'var(--primary)' }}>const</span> <span style={{ color: '#a855f7' }}>developer</span> =</p>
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
