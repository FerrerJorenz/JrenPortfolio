import React from 'react';

const About: React.FC = () => {
    return (
        <section id="about" className="container" style={{ padding: '100px 24px' }}>
            <div style={{ display: 'flex' }}>
                <div style={{ width: '30%' }}>
                    <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '8px' }}>About me</h2>
                    <div style={{ width: '60px', height: '4px', background: 'var(--primary)', borderRadius: '2px' }}></div>
                </div>
                <div style={{ width: '70%' }}>
                    <p style={{ marginBottom: '24px', fontSize: '1.1rem', color: '#475569', lineHeight: 1.7 }}>
                        A software developer with hands-on experience in Node.js backends, Next.js frontends, and React Native mobile apps. I build server-first systems such as APIs, payment flows, data models, and deployment pipelines, with a focus on reliability and clear design.
                    </p>
                    <p style={{ marginBottom: '40px', fontSize: '1.1rem', color: '#475569', lineHeight: 1.7 }}>
                        My experience ranges from academic projects to production systems that handle real user data and transactions.
                    </p>

                    <div style={{ display: 'flex', gap: '100px' }}>
                        <div>
                            <h3 style={{ color: 'var(--primary)', fontSize: '0.9rem', textTransform: 'uppercase', marginBottom: '8px', fontWeight: 700 }}>Location</h3>
                            <p style={{ color: '#64748b' }}>Philippines</p>
                        </div>
                        <div>
                            <h3 style={{ color: 'var(--primary)', fontSize: '0.9rem', textTransform: 'uppercase', marginBottom: '8px', fontWeight: 700 }}>Email</h3>
                            <p style={{ color: '#64748b' }}>ferrerjorenz@gmail.com</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
