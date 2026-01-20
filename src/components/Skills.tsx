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
        <section id="skills" style={{ background: '#ffffff', padding: '100px 0' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                    <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '16px' }}>Technical Skills</h2>
                    <p style={{ color: 'var(--text-muted)' }}>The tools and technologies I have used to build robust, scalable solutions</p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '24px'
                }}>
                    {categories.map((cat) => (
                        <div key={cat.title} style={{
                            background: '#f1f5f9',
                            padding: '32px',
                            borderRadius: '16px',
                            border: '1px solid #e2e8f0'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '24px' }}>
                                <div style={{
                                    width: '40px',
                                    height: '40px',
                                    background: '#ddd6fe',
                                    color: 'var(--primary)',
                                    borderRadius: '8px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    marginRight: '12px',
                                    fontWeight: 'bold'
                                }}>
                                    {cat.icon}
                                </div>
                                <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>{cat.title}</h3>
                            </div>
                            <ul style={{ paddingLeft: '20px' }}>
                                {cat.items.map(item => (
                                    <li key={item} style={{
                                        marginBottom: '8px',
                                        color: '#475569',
                                        fontSize: '0.95rem',
                                        position: 'relative'
                                    }}>
                                        <span style={{
                                            position: 'absolute',
                                            left: '-20px',
                                            top: '8px',
                                            width: '6px',
                                            height: '6px',
                                            background: 'var(--primary)',
                                            borderRadius: '50%'
                                        }}></span>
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
