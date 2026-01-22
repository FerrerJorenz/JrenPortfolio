import React from 'react';

const Skills: React.FC = () => {
    const categories = [
        { title: 'Languages', items: ['JavaScript', 'TypeScript', 'PHP', 'HTML', 'CSS'], icon: '</>' },
        { title: 'Frontend', items: ['Next.js', 'React', 'React Native', 'Tailwind CSS'], icon: '🌐' },
        { title: 'Backend', items: ['Node.js', 'Express', 'MedusaJS', 'REST APIs'], icon: '💾' },
        { title: 'Databases', items: ['PostgreSQL', 'MySQL', 'Firebase', 'SQLite'], icon: '🗄️' },
        { title: 'DevOps & Tools', items: ['Docker', 'Vercel', 'Railway', 'Git/GitHub', 'Nginx', 'Apache', 'CI/CD'], icon: '🛠️' },
        { title: 'Mobile', items: ['Android Studio', 'Expo', 'React Native'], icon: '📱' },
    ];

    return (
        <section id="skills" className="skills-section section-padding">
            <div className="container">
                <div className="skills-header">
                    <h2 className="skills-title">Technical Skills</h2>
                    <p className="text-muted">The tools and technologies I have used to build robust, scalable solutions</p>
                </div>

                <div className="skills-grid">
                    {categories.map((cat) => (
                        <div key={cat.title} className="skill-card">
                            <div className="skill-card-header">
                                <div className="skill-icon">
                                    {cat.icon}
                                </div>
                                <h3 className="skill-card-title">{cat.title}</h3>
                            </div>
                            <ul className="skill-list">
                                {cat.items.map(item => (
                                    <li key={item} className="skill-item">
                                        <span className="skill-bullet"></span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
