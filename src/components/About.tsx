import React from 'react';

const About: React.FC = () => {
    return (
        <section id="about" className="container section-padding">
            <div className="about-container">
                <div className="about-left">
                    <h2 className="about-title">About me</h2>
                    <div className="about-underline"></div>
                </div>
                <div className="about-right">
                    <p className="about-text">
                        A software developer with hands-on experience in Node.js backends, Next.js frontends, and React Native mobile apps. I build server-first systems such as APIs, payment flows, data models, and deployment pipelines, with a focus on reliability and clear design.
                    </p>
                    <p className="about-text">
                        My experience ranges from academic projects to production systems that handle real user data and transactions.
                    </p>

                    <div className="about-details">
                        <div>
                            <h3 className="about-detail-title">Location</h3>
                            <p className="about-detail-text">Philippines</p>
                        </div>
                        <div>
                            <h3 className="about-detail-title">Email</h3>
                            <p className="about-detail-text">ferrerjorenz@gmail.com</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
