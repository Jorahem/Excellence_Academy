import React, { useState } from 'react';
import { Mail, Linkedin } from 'lucide-react';
import './Faculty.css';

const Faculty = () => {
    const [expandedBio, setExpandedBio] = useState(null);

    const faculty = [
        {
            name: 'Dr. Elizabeth Carter',
            title: 'Principal',
            subject: 'Educational Leadership',
            image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop',
            qualifications: 'Ph.D. in Education, 20+ years experience',
            bio: 'Dr. Carter brings two decades of educational leadership experience to Excellence Academy. Her vision of holistic education has transformed countless lives and established our school as a leader in academic excellence.'
        },
        {
            name: 'Prof. Michael Zhang',
            title: 'Head of Sciences',
            subject: 'Physics & Chemistry',
            image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
            qualifications: 'M.Sc. Physics, 15 years teaching',
            bio: 'Professor Zhang is passionate about making science accessible and exciting. His innovative teaching methods have inspired numerous students to pursue STEM careers at top universities.'
        },
        {
            name: 'Ms. Sarah Williams',
            title: 'Mathematics Department',
            subject: 'Advanced Mathematics',
            image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop',
            qualifications: 'M.A. Mathematics, 12 years experience',
            bio: 'Ms. Williams specializes in making complex mathematical concepts understandable and enjoyable. Her students consistently achieve outstanding results in national competitions.'
        },
        {
            name: 'Dr. James Anderson',
            title: 'English & Literature',
            subject: 'Language Arts',
            image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop',
            qualifications: 'Ph.D. Literature, Published Author',
            bio: 'An accomplished author and educator, Dr. Anderson fosters creativity and critical thinking through literature. He mentors students in writing and public speaking competitions.'
        },
        {
            name: 'Ms. Priya Patel',
            title: 'Computer Science',
            subject: 'Programming & Robotics',
            image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=400&fit=crop',
            qualifications: 'M.S. Computer Science, Industry Expert',
            bio: 'With a background in software engineering, Ms. Patel brings real-world experience to the classroom. She leads our award-winning robotics team and coding programs.'
        },
        {
            name: 'Mr. David Kim',
            title: 'Arts Director',
            subject: 'Fine Arts & Music',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
            qualifications: 'M.F.A., Professional Musician',
            bio: 'Mr. Kim is a professional musician and artist who believes in arts education for all. His students have received state and national recognition for their performances.'
        }
    ];

    const toggleBio = (index) => {
        setExpandedBio(expandedBio === index ? null : index);
    };

    return (
        <section id="faculty" className="section faculty">
            <div className="container">
                <div className="section-title">
                    <h2>Meet Our Faculty</h2>
                    <p className="section-subtitle">
                        Expert educators dedicated to inspiring and guiding every student
                    </p>
                </div>

                <div className="faculty-grid">
                    {faculty.map((member, index) => (
                        <div
                            key={index}
                            className={`faculty-card ${expandedBio === index ? 'expanded' : ''}`}
                            onClick={() => toggleBio(index)}
                        >
                            <div className="faculty-image">
                                <img src={member.image} alt={member.name} />
                            </div>
                            <div className="faculty-info">
                                <h3>{member.name}</h3>
                                <p className="faculty-title">{member.title}</p>
                                <p className="faculty-subject">{member.subject}</p>
                                <p className="faculty-qualifications">{member.qualifications}</p>
                                <div className={`faculty-bio ${expandedBio === index ? 'show' : ''}`}>
                                    <p>{member.bio}</p>
                                    <div className="faculty-social">
                                        <a href="#" onClick={(e) => e.stopPropagation()}><Mail size={18} /></a>
                                        <a href="#" onClick={(e) => e.stopPropagation()}><Linkedin size={18} /></a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Faculty;
