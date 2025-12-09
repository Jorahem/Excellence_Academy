import React from 'react';
import { Target, Eye, Heart, Clock } from 'lucide-react';
import './About.css';

const About = () => {
    const values = [
        {
            icon: <Target size={32} />,
            title: 'Our Mission',
            description: 'To provide exceptional education that nurtures intellectual curiosity, critical thinking, and character development, preparing students for success in an ever-changing world.',
            image: 'https://images.unsplash.com/photo-1509062522746-4cd167d00ec7?w=600&h=400&fit=crop'
        },
        {
            icon: <Eye size={32} />,
            title: 'Our Vision',
            description: 'To be the leading educational institution recognized for academic excellence, innovative teaching methods, and developing well-rounded individuals who contribute positively to society.',
            image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=600&h=400&fit=crop'
        },
        {
            icon: <Heart size={32} />,
            title: 'Our Values',
            description: 'Excellence, integrity, innovation, collaboration, and compassion form the foundation of everything we do. We believe in nurturing the whole child—academically, emotionally, and socially.',
            image: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600&h=400&fit=crop'
        }
    ];

    const timeline = [
        { year: '1999', event: 'Excellence Academy Founded', description: 'Started with 50 students and a vision for excellence' },
        { year: '2005', event: 'Campus Expansion', description: 'New science labs and sports facilities added' },
        { year: '2010', event: 'International Accreditation', description: 'Received prestigious international recognition' },
        { year: '2015', event: 'Technology Integration', description: 'Became a leader in educational technology' },
        { year: '2020', event: 'Innovation Center Launch', description: 'State-of-the-art STEM facility opened' },
        { year: '2024', event: '2,500+ Students', description: 'Serving the community with pride' }
    ];

    return (
        <section id="about" className="section about">
            <div className="container">
                <div className="section-title">
                    <h2>About Excellence Academy</h2>
                    <p className="section-subtitle">
                        Building foundations for lifelong learning and success since 1999
                    </p>
                </div>

                <div className="values-grid">
                    {values.map((value, index) => (
                        <div key={index} className="value-card">
                            <div className="value-image">
                                <img src={value.image} alt={value.title} />
                                <div className="value-overlay">
                                    <div className="value-icon">{value.icon}</div>
                                </div>
                            </div>
                            <div className="value-content">
                                <h3>{value.title}</h3>
                                <p>{value.description}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="timeline-section">
                    <h3 className="timeline-title">Our Journey</h3>
                    <div className="timeline">
                        {timeline.map((item, index) => (
                            <div key={index} className="timeline-item">
                                <div className="timeline-dot">
                                    <Clock size={20} />
                                </div>
                                <div className="timeline-content">
                                    <div className="timeline-year">{item.year}</div>
                                    <h4>{item.event}</h4>
                                    <p>{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
