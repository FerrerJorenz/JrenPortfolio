import React from 'react';
import { Mail, Github, Linkedin, ArrowRight } from 'lucide-react';

const Contact: React.FC = () => {
    return (
        <section id="contact" className="contact-section section-gradient">
            <div className="container">
                <h2 className="contact-title">Let's work together</h2>
                <p className="contact-desc">
                    I'm always interested in hearing about new projects and opportunities. Whether you have a question or just want to say hi, feel free to reach out.
                </p>

                <p className="contact-label">Primary Contact</p>
                <a href="https://gmail.com" className="contact-primary-btn">
                    <Mail size={20} />
                    ferrerjorenz@gmail.com
                    <ArrowRight size={18} />
                </a>

                <p className="contact-label">Connect with me</p>
                <div className="contact-connect-box">
                    <a href="https://github.com/FerrerJorenz" target="_blank" rel="noreferrer" className="contact-btn">
                        <Github size={20} />
                        GitHub
                    </a>
                    <a href="https://linkedin.com/in/joseph-lorenzo-ferrer-7bbb54386d" target="_blank" rel="noreferrer" className="contact-btn">
                        <Linkedin size={20} />
                        LinkedIn
                    </a>
                </div>

                <div className="contact-footer">
                    Based in the Philippines • Available for remote opportunities worldwide
                </div>
            </div>
        </section>
    );
};

export default Contact;
