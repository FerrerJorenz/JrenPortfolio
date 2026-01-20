import React from 'react';

const Navbar: React.FC = () => {
    return (
        <nav style={{
            height: 'var(--nav-height)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '0 24px'
        }}>
            <div style={{ fontWeight: 700, fontSize: '1.5rem', color: 'var(--primary)' }}>
                JLF
            </div>
            <ul style={{ display: 'flex', gap: '2rem', fontSize: '0.9rem', fontWeight: 500 }}>
                <li><a href="#about" style={{ color: 'var(--text-muted)' }}>About</a></li>
                <li><a href="#skills" style={{ color: 'var(--text-muted)' }}>Skills</a></li>
                <li><a href="#projects" style={{ color: 'var(--text-muted)' }}>Projects</a></li>
                <li><a href="#contact" style={{ color: 'var(--text-muted)' }}>Contact</a></li>
            </ul>
        </nav>
    );
};

export default Navbar;
