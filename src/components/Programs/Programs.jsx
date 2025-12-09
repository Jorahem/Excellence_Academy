import React from 'react';
import { GraduationCap, Rocket, Microscope, Palette, Calculator, Globe } from 'lucide-react';
import './Programs.css';

const Programs = () => {
    const programs = [
        {
            icon: <GraduationCap size={40} />,
            title: 'Pre-Kindergarten',
            ageRange: 'Ages 3-5',
            image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600&h=400&fit=crop',
            highlights: [
                'Play-based learning',
                'Early literacy & numeracy',
                'Social skills development',
                'Creative expression'
            ],
            description: 'Building strong foundations through engaging, age-appropriate activities that foster curiosity and love for learning.'
        },
        {
            icon: <Palette size={40} />,
            title: 'Elementary School',
            ageRange: 'Grades K-5',
            image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&h=400&fit=crop',
            highlights: [
                'Core curriculum excellence',
                'Arts & music programs',
                'Physical education',
                'Character education'
            ],
            description: 'Comprehensive education nurturing academic skills, creativity, and personal growth in a supportive environment.'
        },
        {
            icon: <Microscope size={40} />,
            title: 'Middle School',
            ageRange: 'Grades 6-8',
            image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&h=400&fit=crop',
            highlights: [
                'Subject specialization',
                'STEM focus',
                'Leadership opportunities',
                'Elective courses'
            ],
            description: 'Preparing students for high school with rigorous academics, exploration of interests, and leadership development.'
        },
        {
            icon: <Calculator size={40} />,
            title: 'High School',
            ageRange: 'Grades 9-12',
            image: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600&h=400&fit=crop',
            highlights: [
                'AP & Honors courses',
                'College preparation',
                'Career counseling',
                'Advanced laboratories'
            ],
            description: 'College-preparatory education with advanced coursework, personalized guidance, and real-world experiences.'
        },
        {
            icon: <Rocket size={40} />,
            title: 'Advanced Programs',
            ageRange: 'Gifted Students',
            image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&h=400&fit=crop',
            highlights: [
                'Accelerated curriculum',
                'Research opportunities',
                'Mentorship programs',
                'Innovation challenges'
            ],
            description: 'Specialized programs for exceptional students to pursue advanced studies and develop their unique talents.'
        },
        {
            icon: <Globe size={40} />,
            title: 'International Program',
            ageRange: 'All Grades',
            image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop',
            highlights: [
                'Global curriculum',
                'Language immersion',
                'Cultural exchanges',
                'International certifications'
            ],
            description: 'Preparing global citizens with international perspectives, multilingual capabilities, and cultural competence.'
        }
    ];

    return (
        <section id="programs" className="section programs">
            <div className="container">
                <div className="section-title">
                    <h2>Our Programs</h2>
                    <p className="section-subtitle">
                        Comprehensive educational programs designed to nurture every student's potential
                    </p>
                </div>

                <div className="programs-grid">
                    {programs.map((program, index) => (
                        <div key={index} className="program-card">
                            <div className="program-image">
                                <img src={program.image} alt={program.title} />
                                <div className="program-icon">
                                    {program.icon}
                                </div>
                            </div>
                            <div className="program-content">
                                <div className="program-header">
                                    <h3>{program.title}</h3>
                                    <span className="age-range">{program.ageRange}</span>
                                </div>
                                <p className="program-description">{program.description}</p>
                                <ul className="program-highlights">
                                    {program.highlights.map((highlight, idx) => (
                                        <li key={idx}>✓ {highlight}</li>
                                    ))}
                                </ul>
                                <button className="btn btn-primary learn-more-btn">Learn More</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Programs;
