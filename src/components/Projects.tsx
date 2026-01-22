import React, { useState } from 'react';
// SciTrack Images
import scitrack1 from '../assets/projects/scitrack-1.png';
import scitrack2 from '../assets/projects/scitrack-2.png';
import scitrack3 from '../assets/projects/scitrack-3.png';
import scitrack4 from '../assets/projects/scitrack-4.png';
import scitrack5 from '../assets/projects/scitrack-5.png';

// ESS Images
import ess1 from '../assets/projects/ess-1.png';

// eSIMStar Images
import esimstar1 from '../assets/projects/esimstar-1.png';
import esimstar2 from '../assets/projects/esimstar-2.png';
import esimstar3 from '../assets/projects/esimstar-3.png';
import esimstar4 from '../assets/projects/esimstar-4.png';
import esimstar5 from '../assets/projects/esimstar-5.jpg';

// WorkTime Images
import worktime1 from '../assets/projects/worktime-1.png';

interface Project {
    title: string;
    category: string;
    description: string;
    role: string;
    techStack: string[];
    features: string[];
    impact?: string;
    images: string[];
    link?: string;
    icon?: string;
}

const projects: Project[] = [
    {
        title: "SciTrack",
        category: "Academic Capstone Project",
        description: "A Computer-Aided Learning application for Grade 5 students supporting interactive lessons, quizzes, and progress tracking.",
        role: "Full-stack Developer",
        techStack: ['PHP', 'HTML', 'CSS', 'JavaScript'],
        features: [
            'Interactive quiz system using vanilla JavaScript',
            'Progress tracking for teachers and students',
            'Admin/teacher interface for content management'
        ],
        images: [scitrack1, scitrack2, scitrack3, scitrack4, scitrack5],
        icon: "📖"
    },
    {
        title: "Mobile ESS Portal",
        category: "Client Project - Employee Self-Service",
        description: "A mobile application for employees to log time, request leave, and access payslips on-the-go with offline resilience.",
        role: "Lead Mobile Developer & Backend Integration",
        techStack: ['React Native', 'Node.js', 'Express', 'MySQL', 'Expo'],
        features: [
            'Secure authentication with JWT and token refresh flows',
            'Clock-in/clock-out with latency-tolerant submission',
            'Leave request workflow with approval statuses'
        ],
        impact: "Improved employee engagement and significantly reduced HR processing time for common requests.",
        images: [ess1],
        icon: "📱"
    },
    {
        title: "ESimStar",
        category: "E-Commerce Platform",
        description: "A production e-commerce platform for purchasing and activating eSIMs globally with integrated payment and provisioning.",
        role: "Full-stack Developer",
        techStack: ['Next.js', 'MedusaJS', 'PostgreSQL'],
        features: [
            'Server-side rendering for fast product pages',
            'Commerce backend flows with MedusaJS',
            'Integrated Stripe and PayPal checkout'
        ],
        impact: "Production-ready marketplace for digital telecom products with secure end-to-end payment and activation flows.",
        images: [esimstar1, esimstar2, esimstar3, esimstar4, esimstar5],
        link: "https://esimstar.com",
        icon: "🛒"
    },
    {
        title: "WorkTime",
        category: "Personal Project - Productivity Tracker",
        description: "A productivity tracker for measuring focused work sessions.",
        role: "Solo Developer",
        techStack: ['React', 'Node.js', 'PostgreSQL', 'Docker'],
        features: [
            'Timer and session tracking UI with history',
            'PostgreSQL schema design for sessions and reports',
            'Dockerized development stack'
        ],
        impact: "Practice in building end-to-end features, containerizing apps, and shipping a deployable product.",
        images: [worktime1],
        link: "https://worktime-app-theta.vercel.app/",
        icon: "⏱️"
    }
];

const ProjectCard: React.FC<{ project: Project; index: number }> = ({ project }) => {
    const [currentImg, setCurrentImg] = useState(0);

    const nextImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentImg((prev) => (prev + 1) % project.images.length);
    };

    const prevImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentImg((prev) => (prev - 1 + project.images.length) % project.images.length);
    };

    return (
        <div className="project-card">
            {/* Project Image Carousel */}
            <div className="project-image-container">
                <img
                    src={project.images[currentImg]}
                    alt={`${project.title} - Screenshot ${currentImg + 1}`}
                    className="project-img"
                />

                {/* Navigation Arrows */}
                {project.images.length > 1 && (
                    <>
                        <button onClick={prevImage} className="nav-arrow nav-prev">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="15 18 9 12 15 6"></polyline>
                            </svg>
                        </button>
                        <button onClick={nextImage} className="nav-arrow nav-next">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="9 18 15 12 9 6"></polyline>
                            </svg>
                        </button>

                        {/* Pagination Dots */}
                        <div className="pagination-dots">
                            {project.images.map((_, i) => (
                                <div
                                    key={i}
                                    onClick={(e) => { e.stopPropagation(); setCurrentImg(i); }}
                                    className={`dot ${i === currentImg ? 'dot-active' : 'dot-inactive'}`}
                                />
                            ))}
                        </div>
                    </>
                )}
            </div>

            {/* Project Details */}
            <div className="project-details">
                <h3 className="project-title">{project.title}</h3>
                <p className="proj-category">{project.category}</p>

                <p className="project-desc">
                    {project.description}
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>
                    <div>
                        <h4 className="detail-label">Role</h4>
                        <p className="detail-value">{project.role}</p>
                    </div>
                    <div>
                        <h4 className="detail-label">Tech Stack</h4>
                        <div className="tech-stack">
                            {project.techStack.map(tag => (
                                <span key={tag} className="tech-tag">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                <div style={{ marginBottom: project.impact ? '20px' : '0' }}>
                    <h4 className="detail-label">Key Features</h4>
                    <ul style={{ paddingLeft: '0', listStyle: 'none' }}>
                        {project.features.map(feat => (
                            <li key={feat} className="feature-item">
                                <span style={{ color: 'var(--primary)', marginRight: '8px' }}>›</span> {feat}
                            </li>
                        ))}
                    </ul>
                </div>

                {project.impact && (
                    <div style={{ marginBottom: '24px' }}>
                        <h4 className="detail-label">Impact</h4>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontStyle: 'italic' }}>{project.impact}</p>
                    </div>
                )}

                {project.link && (
                    <div style={{ marginTop: 'auto' }}>
                        <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-link"
                        >
                            View Website
                            <span style={{ marginLeft: '8px' }}>↗</span>
                        </a>
                    </div>
                )}
            </div>
        </div>
    );
};

const Projects: React.FC = () => {
    return (
        <section id="projects" className="projects-section">
            <div className="container projects-header">
                <h2 className="projects-title">Featured Projects</h2>
                <p className="text-muted">A selection of projects spanning from academic, work, and personal.</p>
            </div>

            <div className="projects-list">
                {projects.map((project, index) => (
                    <ProjectCard key={index} project={project} index={index} />
                ))}
            </div>
        </section>
    );
};

export default Projects;



