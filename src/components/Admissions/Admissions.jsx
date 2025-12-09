import React from 'react';
import { FileText, Calendar, DollarSign, Video, ClipboardCheck, Award } from 'lucide-react';
import './Admissions.css';

const Admissions = () => {
    const steps = [
        {
            icon: <FileText />,
            title: 'Submit Application',
            description: 'Complete our online application form with student information and academic history.'
        },
        {
            icon: <ClipboardCheck />,
            title: 'Entrance Assessment',
            description: 'Schedule and complete age-appropriate entrance assessment and interview.'
        },
        {
            icon: <Calendar />,
            title: 'Campus Visit',
            description: 'Tour our facilities and meet with faculty, staff, and current students.'
        },
        {
            icon: <Award />,
            title: 'Receive Decision',
            description: 'Admission decisions sent within 2 weeks of completed application.'
        }
    ];

    const requirements = [
        'Completed application form',
        'Previous academic records',
        'Two letters of recommendation',
        'Birth certificate copy',
        'Immunization records',
        'Passport-size photographs'
    ];

    return (
        <section id="admissions" className="section admissions">
            <div className="container">
                <div className="section-title">
                    <h2>Admissions</h2>
                    <p className="section-subtitle">
                        Begin your journey to excellence - Join our community of future leaders
                    </p>
                </div>

                <div className="admissions-content">
                    <div className="process-section">
                        <h3>Application Process</h3>
                        <div className="steps-grid">
                            {steps.map((step, index) => (
                                <div key={index} className="step-card">
                                    <div className="step-number">{index + 1}</div>
                                    <div className="step-icon">{step.icon}</div>
                                    <h4>{step.title}</h4>
                                    <p>{step.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="admissions-grid">
                        <div className="admissions-card">
                            <div className="card-icon"><DollarSign size={40} /></div>
                            <h3>Tuition & Fees</h3>
                            <div className="tuition-info">
                                <div className="tuition-item">
                                    <span className="label">Pre-K - K</span>
                                    <span className="amount">$12,000/year</span>
                                </div>
                                <div className="tuition-item">
                                    <span className="label">Grades 1-5</span>
                                    <span className="amount">$15,000/year</span>
                                </div>
                                <div className="tuition-item">
                                    <span className="label">Grades 6-8</span>
                                    <span className="amount">$18,000/year</span>
                                </div>
                                <div className="tuition-item">
                                    <span className="label">Grades 9-12</span>
                                    <span className="amount">$22,000/year</span>
                                </div>
                            </div>
                            <p className="card-note">Financial aid available for qualified families</p>
                        </div>

                        <div className="admissions-card">
                            <div className="card-icon"><Calendar size={40} /></div>
                            <h3>Important Dates</h3>
                            <div className="dates-list">
                                <div className="date-item">
                                    <span className="date">Jan 15</span>
                                    <span>Application Opens</span>
                                </div>
                                <div className="date-item">
                                    <span className="date">Mar 1</span>
                                    <span>Priority Deadline</span>
                                </div>
                                <div className="date-item">
                                    <span className="date">Apr 15</span>
                                    <span>Decisions Released</span>
                                </div>
                                <div className="date-item">
                                    <span className="date">May 1</span>
                                    <span>Enrollment Deadline</span>
                                </div>
                            </div>
                        </div>

                        <div className="admissions-card">
                            <div className="card-icon"><ClipboardCheck size={40} /></div>
                            <h3>Requirements</h3>
                            <ul className="requirements-list">
                                {requirements.map((req, index) => (
                                    <li key={index}>
                                        <span className="check-icon">✓</span>
                                        {req}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="admissions-card highlight">
                            <div className="card-icon"><Video size={40} /></div>
                            <h3>Ready to Join?</h3>
                            <p>Take the next step in your educational journey</p>
                            <div className="action-buttons">
                                <button className="btn btn-primary">Apply Now</button>
                                <button className="btn btn-secondary">Schedule Tour</button>
                                <button className="btn btn-secondary">Virtual Tour</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Admissions;
