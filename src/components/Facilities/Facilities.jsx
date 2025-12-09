import React, { useState } from 'react';
import { FlaskConical, BookOpen, Dumbbell, Laptop, Music, Coffee } from 'lucide-react';
import './Facilities.css';

const Facilities = () => {
    const [activeTab, setActiveTab] = useState(0);

    const facilities = [
        {
            icon: <FlaskConical size={28} />,
            name: 'Science Labs',
            image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&h=600&fit=crop',
            features: [
                'State-of-the-art equipment',
                'Biology, Chemistry, Physics labs',
                'Safety-first environment',
                'Hands-on experiments',
                'Research facilities'
            ]
        },
        {
            icon: <BookOpen size={28} />,
            name: 'Library',
            image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=800&h=600&fit=crop',
            features: [
                '50,000+ books collection',
                'Digital resources access',
                'Quiet study areas',
                'Research assistance',
                'Reading programs'
            ]
        },
        {
            icon: <Dumbbell size={28} />,
            name: 'Sports Complex',
            image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&h=600&fit=crop',
            features: [
                'Olympic-size swimming pool',
                'Indoor basketball court',
                'Soccer fields',
                'Fitness center',
                'Track and field facilities'
            ]
        },
        {
            icon: <Laptop size={28} />,
            name: 'Computer Labs',
            image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=600&fit=crop',
            features: [
                'Latest technology',
                '1:1 device ratio',
                'Coding bootcamps',
                'Robotics workshop',
                'High-speed internet'
            ]
        },
        {
            icon: <Music size={28} />,
            name: 'Arts Center',
            image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&h=600&fit=crop',
            features: [
                'Music practice rooms',
                'Art studios',
                'Theater auditorium',
                'Dance studio',
                'Exhibition spaces'
            ]
        },
        {
            icon: <Coffee size={28} />,
            name: 'Cafeteria',
            image: 'https://images.unsplash.com/photo-1567521464027-f127ff144326?w=800&h=600&fit=crop',
            features: [
                'Nutritious meal plans',
                'Dietary accommodations',
                'Modern dining space',
                'Organic options',
                'Hydration stations'
            ]
        }
    ];

    return (
        <section id="facilities" className="section facilities">
            <div className="container">
                <div className="section-title">
                    <h2>World-Class Facilities</h2>
                    <p className="section-subtitle">
                        Modern facilities designed to enhance learning and development
                    </p>
                </div>

                <div className="facilities-tabs">
                    <div className="tab-buttons">
                        {facilities.map((facility, index) => (
                            <button
                                key={index}
                                className={`tab-button ${activeTab === index ? 'active' : ''}`}
                                onClick={() => setActiveTab(index)}
                            >
                                {facility.icon}
                                <span>{facility.name}</span>
                            </button>
                        ))}
                    </div>

                    <div className="tab-content">
                        <div className="facility-showcase">
                            <div className="facility-image">
                                <img src={facilities[activeTab].image} alt={facilities[activeTab].name} />
                            </div>
                            <div className="facility-details">
                                <h3>{facilities[activeTab].name}</h3>
                                <ul className="facility-features">
                                    {facilities[activeTab].features.map((feature, idx) => (
                                        <li key={idx}>
                                            <span className="feature-icon">✓</span>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Facilities;
