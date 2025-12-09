import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import './Testimonials.css';

const Testimonials = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);

    const testimonials = [
        {
            name: 'Sarah Johnson',
            role: 'Parent',
            image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
            rating: 5,
            text: 'Excellence Academy has exceeded all our expectations. The teachers are passionate, the curriculum is rigorous yet engaging, and my daughter has thrived both academically and socially. We couldn\'t be happier with our choice!'
        },
        {
            name: 'Michael Chen',
            role: 'Student (Grade 11)',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
            rating: 5,
            text: 'The opportunities here are incredible. From advanced STEM programs to leadership development, Excellence Academy has prepared me for college and beyond. The faculty genuinely cares about our success.'
        },
        {
            name: 'Emily Rodriguez',
            role: 'Parent',
            image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
            rating: 5,
            text: 'As a parent, I appreciate the strong communication and the school\'s commitment to holistic education. My son has developed confidence, critical thinking skills, and a genuine love for learning.'
        },
        {
            name: 'David Thompson',
            role: 'Alumni',
            image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
            rating: 5,
            text: 'Excellence Academy prepared me exceptionally well for university. The skills I learned and the foundation I built here have been invaluable. I\'m now at MIT studying engineering, and I credit this school for my success.'
        },
        {
            name: 'Lisa Anderson',
            role: 'Parent',
            image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop',
            rating: 5,
            text: 'The diversity and inclusive environment at Excellence Academy is remarkable. My children have made friends from different backgrounds and learned to appreciate various perspectives. It\'s truly a special community.'
        },
        {
            name: 'James Wilson',
            role: 'Student (Grade 9)',
            image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop',
            rating: 5,
            text: 'I love the hands-on learning approach and the state-of-the-art facilities. The teachers make even challenging subjects exciting, and there are so many clubs and activities to explore your interests.'
        }
    ];

    useEffect(() => {
        if (!isAutoPlaying) return;

        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % testimonials.length);
        }, 5000);

        return () => clearInterval(interval);
    }, [isAutoPlaying, testimonials.length]);

    const nextTestimonial = () => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
        setIsAutoPlaying(false);
    };

    const prevTestimonial = () => {
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
        setIsAutoPlaying(false);
    };

    const goToTestimonial = (index) => {
        setCurrentIndex(index);
        setIsAutoPlaying(false);
    };

    return (
        <section id="testimonials" className="section testimonials">
            <div className="container">
                <div className="section-title">
                    <h2>What Our Community Says</h2>
                    <p className="section-subtitle">
                        Hear from parents, students, and alumni about their experiences
                    </p>
                </div>

                <div className="testimonials-carousel">
                    <button className="carousel-btn prev-btn" onClick={prevTestimonial}>
                        <ChevronLeft size={28} />
                    </button>

                    <div className="testimonial-card">
                        <div className="testimonial-header">
                            <img
                                src={testimonials[currentIndex].image}
                                alt={testimonials[currentIndex].name}
                                className="testimonial-avatar"
                            />
                            <div className="testimonial-info">
                                <h4>{testimonials[currentIndex].name}</h4>
                                <p className="testimonial-role">{testimonials[currentIndex].role}</p>
                                <div className="testimonial-rating">
                                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                                        <Star key={i} size={18} fill="currentColor" />
                                    ))}
                                </div>
                            </div>
                        </div>
                        <p className="testimonial-text">"{testimonials[currentIndex].text}"</p>
                    </div>

                    <button className="carousel-btn next-btn" onClick={nextTestimonial}>
                        <ChevronRight size={28} />
                    </button>
                </div>

                <div className="testimonial-dots">
                    {testimonials.map((_, index) => (
                        <button
                            key={index}
                            className={`dot ${currentIndex === index ? 'active' : ''}`}
                            onClick={() => goToTestimonial(index)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
