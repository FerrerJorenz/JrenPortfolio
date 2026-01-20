import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
    return (
        <footer style={{ padding: '60px 0', borderTop: '1px solid #e2e8f0', background: 'white' }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between' }}>
                <div style={{ maxWidth: '300px' }}>
                    <h3 style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '1.2rem', marginBottom: '16px' }}>JLF</h3>
                </div>

                <div>
                    <h4 style={{ fontWeight: 600, marginBottom: '16px', fontSize: '0.95rem' }}>Navigation</h4>
                    <ul style={{ color: '#64748b', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <li><a href="#about">About</a></li>
                        <li><a href="#skills">Skills</a></li>
                        <li><a href="#projects">Projects</a></li>
                        <li><a href="#contact">Contact</a></li>
                    </ul>
                </div>

                <div>
                    <h4 style={{ fontWeight: 600, marginBottom: '16px', fontSize: '0.95rem' }}>Connect</h4>
                    <div style={{ display: 'flex', gap: '12px' }}>
                        <a href="https://github.com/FerrerJorenz" target="_blank" rel="noreferrer" style={iconBox} aria-label="GitHub">
                            <Github size={18} />
                        </a>
                        <a href="https://linkedin.com/in/joseph-lorenzo-ferrer-7bbb54386/" target="_blank" rel="noreferrer" style={iconBox} aria-label="LinkedIn">
                            <Linkedin size={18} />
                        </a>
                        <a href="mailto:ferrerjorenz@gmail.com" style={iconBox} aria-label="Email">
                            <Mail size={18} />
                        </a>
                    </div>
                </div>
            </div>
            <div className="container" style={{ marginTop: '60px', display: 'flex', justifyContent: 'space-between', color: '#94a3b8', fontSize: '0.85rem' }}>
                <p>© 2026 Joseph Lorenzo Ferrer. All rights reserved.</p>
                <p>Crafted with React & Next.js</p>
            </div>
        </footer>
    );
};

const iconBox: React.CSSProperties = {
    width: '36px',
    height: '36px',
    background: '#f1f5f9',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#334155',
    cursor: 'pointer',
    transition: 'all 0.2s'
}

export default Footer;
