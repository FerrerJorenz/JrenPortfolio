import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
    return (
        <footer className="footer">
            <div className="container footer-main">
                <div className="footer-brand">
                    <h3 className="footer-brand-title">JLF</h3>
                </div>

                <div>
                    <h4 className="footer-column-title">Navigation</h4>
                    <ul className="footer-links">
                        <li><a href="#about">About</a></li>
                        <li><a href="#skills">Skills</a></li>
                        <li><a href="#projects">Projects</a></li>
                        <li><a href="#contact">Contact</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="footer-column-title">Connect</h4>
                    <div className="footer-socials">
                        <a href="https://github.com/FerrerJorenz" target="_blank" rel="noreferrer" className="icon-box" aria-label="GitHub">
                            <Github size={18} />
                        </a>
                        <a href="https://linkedin.com/in/joseph-lorenzo-ferrer-7bbb54386/" target="_blank" rel="noreferrer" className="icon-box" aria-label="LinkedIn">
                            <Linkedin size={18} />
                        </a>
                        <a href="mailto:ferrerjorenz@gmail.com" className="icon-box" aria-label="Email">
                            <Mail size={18} />
                        </a>
                    </div>
                </div>
            </div>
            <div className="container footer-bottom">
                <p>© 2026 Joseph Lorenzo Ferrer. All rights reserved.</p>
                <p>Crafted with React & Next.js</p>
            </div>
        </footer>
    );
};

export default Footer;
