import React from 'react';
import { Mail, Github, Linkedin, ArrowRight } from 'lucide-react';

const Contact: React.FC = () => {
    return (
        <section id="contact" style={{ textAlign: 'center', padding: '100px 0' }} className="section-gradient">
            <div className="container">
                <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '16px' }}>Let's work together</h2>
                <p style={{ color: '#64748b', maxWidth: '600px', margin: '0 auto 40px' }}>
                    I'm always interested in hearing about new projects and opportunities. Whether you have a question or just want to say hi, feel free to reach out.
                </p>

                <p style={{ fontSize: '0.9rem', color: '#475569', marginBottom: '8px' }}>Primary Contact</p>
                <a href="https://gmail.com" style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '12px',
                    background: 'var(--primary)',
                    color: 'white',
                    padding: '16px 32px',
                    borderRadius: '12px',
                    fontWeight: 600,
                    marginBottom: '40px',
                    boxShadow: '0 10px 15px -3px rgba(99, 102, 241, 0.3)'
                }}>
                    <Mail size={20} />
                    ferrerjorenz@gmail.com
                    <ArrowRight size={18} />
                </a>

                <p style={{ fontSize: '0.9rem', color: '#475569', marginBottom: '16px' }}>Connect with me</p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
                    <a href="https://github.com/FerrerJorenz" target="_blank" rel="noreferrer" style={btnStyle}>
                        <Github size={20} />
                        GitHub
                    </a>
                    <a href="https://linkedin.com/in/joseph-lorenzo-ferrer-7bbb54386d" target="_blank" rel="noreferrer" style={btnStyle}>
                        <Linkedin size={20} />
                        LinkedIn
                    </a>
                </div>

                <div style={{ marginTop: '80px', borderTop: '1px solid #e2e8f0', paddingTop: '40px', fontSize: '0.9rem', color: '#94a3b8' }}>
                    Based in the Philippines • Available for remote opportunities worldwide
                </div>
            </div>
        </section>
    );
};

const btnStyle: React.CSSProperties = {
    padding: '12px 24px',
    background: 'white',
    border: '1px solid #e2e8f0',
    borderRadius: '12px',
    color: '#334155',
    fontWeight: 600,
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    transition: 'all 0.2s',
    boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)'
};

export default Contact;
