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

const ProjectCard: React.FC<{ project: Project; index: number }> = ({ project, index }) => {
    const [currentImg, setCurrentImg] = useState(0);
    const [isHovered, setIsHovered] = useState(false);

    const nextImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentImg((prev) => (prev + 1) % project.images.length);
    };

    const prevImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentImg((prev) => (prev - 1 + project.images.length) % project.images.length);
    };

    return (
        <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
                borderRadius: '24px',
                padding: '32px',
                display: 'flex',
                flexDirection: window.innerWidth < 1100 ? 'column' : (index % 2 === 0 ? 'row' : 'row-reverse'),
                gap: '48px',
                boxShadow: '0 4px 20px -5px rgba(0, 0, 0, 0.1)',
                transition: 'transform 0.3s ease',
                width: '100%',
                margin: '0 auto'
            }}
        >
            {/* Project Image Carousel */}
            <div style={{
                flex: 2, // Larger image container for "whole picture"
                borderRadius: '16px',
                overflow: 'hidden',
                position: 'relative',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                aspectRatio: '16 / 9',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: '#f8fafc' // Matches background to avoid "black space"
            }}>
                <img
                    src={project.images[currentImg]}
                    alt={`${project.title} - Screenshot ${currentImg + 1}`}
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain', // Preserve full view
                        display: 'block',
                        transition: 'opacity 0.4s ease'
                    }}
                />

                {/* Navigation Arrows - Premium Glassmorphism */}
                {project.images.length > 1 && (
                    <>
                        <button
                            onClick={prevImage}
                            style={{
                                position: 'absolute',
                                left: '16px',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                background: 'rgba(255, 255, 255, 0.2)',
                                backdropFilter: 'blur(10px)',
                                border: '1px solid rgba(255,255,255,0.3)',
                                borderRadius: '50%',
                                width: '48px',
                                height: '48px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                zIndex: 10,
                                opacity: isHovered ? 1 : 0,
                                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                color: '#1e293b'
                            }}
                            onMouseOver={(e) => {
                                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.6)';
                                e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)';
                            }}
                            onMouseOut={(e) => {
                                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
                                e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
                            }}
                        >
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="15 18 9 12 15 6"></polyline>
                            </svg>
                        </button>
                        <button
                            onClick={nextImage}
                            style={{
                                position: 'absolute',
                                right: '16px',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                background: 'rgba(255, 255, 255, 0.2)',
                                backdropFilter: 'blur(10px)',
                                border: '1px solid rgba(255,255,255,0.3)',
                                borderRadius: '50%',
                                width: '48px',
                                height: '48px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                zIndex: 10,
                                opacity: isHovered ? 1 : 0,
                                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                color: '#1e293b'
                            }}
                            onMouseOver={(e) => {
                                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.6)';
                                e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)';
                            }}
                            onMouseOut={(e) => {
                                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
                                e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
                            }}
                        >
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="9 18 15 12 9 6"></polyline>
                            </svg>
                        </button>

                        {/* Pagination Dots - Discrete */}
                        <div style={{
                            position: 'absolute',
                            bottom: '20px',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            display: 'flex',
                            gap: '10px',
                            padding: '8px 16px',
                            background: 'rgba(255,255,255,0.5)',
                            backdropFilter: 'blur(4px)',
                            borderRadius: '20px',
                            zIndex: 10,
                            opacity: isHovered ? 1 : 0.6,
                            transition: 'opacity 0.3s ease'
                        }}>
                            {project.images.map((_, i) => (
                                <div
                                    key={i}
                                    onClick={(e) => { e.stopPropagation(); setCurrentImg(i); }}
                                    style={{
                                        width: i === currentImg ? '20px' : '8px',
                                        height: '8px',
                                        borderRadius: '4px',
                                        background: i === currentImg ? 'var(--primary)' : 'rgba(0,0,0,0.2)',
                                        cursor: 'pointer',
                                        transition: 'all 0.3s ease'
                                    }}
                                />
                            ))}
                        </div>
                    </>
                )}
            </div>

            {/* Project Details */}
            <div style={{ flex: 1, padding: '10px 0', display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '4px' }}>{project.title}</h3>
                <p style={{ color: 'var(--primary)', fontWeight: 600, marginBottom: '20px' }}>{project.category}</p>

                <p style={{ color: '#475569', marginBottom: '24px', lineHeight: 1.6 }}>
                    {project.description}
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>
                    <div>
                        <h4 style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Role</h4>
                        <p style={{ color: '#64748b', fontSize: '0.9rem' }}>{project.role}</p>
                    </div>
                    <div>
                        <h4 style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Tech Stack</h4>
                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                            {project.techStack.map(tag => (
                                <span key={tag} style={{
                                    background: '#ede9fe',
                                    color: 'var(--primary)',
                                    padding: '2px 10px',
                                    borderRadius: '20px',
                                    fontSize: '0.75rem',
                                    fontWeight: 600
                                }}>
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                <div style={{ marginBottom: project.impact ? '20px' : '0' }}>
                    <h4 style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Key Features</h4>
                    <ul style={{ paddingLeft: '0', listStyle: 'none' }}>
                        {project.features.map(feat => (
                            <li key={feat} style={{ marginBottom: '6px', color: '#64748b', fontSize: '0.9rem', display: 'flex' }}>
                                <span style={{ color: 'var(--primary)', marginRight: '8px' }}>›</span> {feat}
                            </li>
                        ))}
                    </ul>
                </div>

                {project.impact && (
                    <div style={{ marginBottom: '24px' }}>
                        <h4 style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Impact</h4>
                        <p style={{ color: '#64748b', fontSize: '0.9rem', fontStyle: 'italic' }}>{project.impact}</p>
                    </div>
                )}

                {project.link && (
                    <div style={{ marginTop: 'auto' }}>
                        <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                background: 'var(--gradient-primary)',
                                color: 'white',
                                padding: '10px 24px',
                                borderRadius: '12px',
                                fontWeight: 600,
                                fontSize: '0.9rem',
                                boxShadow: '0 4px 6px -1px rgba(99, 102, 241, 0.4)',
                                transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                            }}
                            onMouseOver={(e) => {
                                e.currentTarget.style.transform = 'translateY(-2px)';
                                e.currentTarget.style.boxShadow = '0 6px 12px -1px rgba(99, 102, 241, 0.5)';
                            }}
                            onMouseOut={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(99, 102, 241, 0.4)';
                            }}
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
        <section id="projects" style={{
            padding: '100px 24px',
            background: 'linear-gradient(to bottom, #f8fafc, #f1f5f9)',
            borderRadius: '32px',
            marginTop: '40px',
            maxWidth: '1400px',
            margin: '40px auto'
        }}>
            <div className="container" style={{ marginBottom: '60px', maxWidth: '1200px' }}>
                <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '16px' }}>Featured Projects</h2>
                <p style={{ color: 'var(--text-muted)' }}>A selection of projects spanning from academic, work, and personal.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '48px', padding: '0 24px' }}>
                {projects.map((project, index) => (
                    <ProjectCard key={index} project={project} index={index} />
                ))}
            </div>
        </section>
    );
};

export default Projects;



