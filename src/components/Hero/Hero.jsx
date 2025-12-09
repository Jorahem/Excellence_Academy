import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Award, Users, BookOpen, TrendingUp } from 'lucide-react';
import './Hero.css';

const Hero = () => {
    const [counters, setCounters] = useState({
        years: 0,
        students: 0,
        faculty: 0,
        success: 0
    });
    const [hasAnimated, setHasAnimated] = useState(false);
    const heroRef = useRef(null);

    const finalValues = {
        years: 25,
        students: 2500,
        faculty: 150,
        success: 98
    };

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && !hasAnimated) {
                    animateCounters();
                    setHasAnimated(true);
                }
            },
            { threshold: 0.3 }
        );

        if (heroRef.current) {
            observer.observe(heroRef.current);
        }

        return () => observer.disconnect();
    }, [hasAnimated]);

    const animateCounters = () => {
        const duration = 2000;
        const steps = 60;
        const stepTime = duration / steps;

        let currentStep = 0;
        const timer = setInterval(() => {
            currentStep++;
            const progress = currentStep / steps;

            setCounters({
                years: Math.floor(finalValues.years * progress),
                students: Math.floor(finalValues.students * progress),
                faculty: Math.floor(finalValues.faculty * progress),
                success: Math.floor(finalValues.success * progress)
            });

            if (currentStep >= steps) {
                setCounters(finalValues);
                clearInterval(timer);
            }
        }, stepTime);
    };

    const scrollToSection = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section id="home" className="hero" ref={heroRef}>
            <div className="hero-background">
                <img
                    src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1920&h=1080&fit=crop"
                    alt="Students in modern classroom"
                    className="hero-image"
                />
                <div className="hero-overlay"></div>
            </div>

            <div className="container hero-content">
                <div className="hero-text">
                    <h1 className="hero-title">
                        Shaping Future
                        <span className="gradient-text-hero"> Leaders</span>
                    </h1>
                    <p className="hero-subtitle">
                        Excellence Academy provides world-class education that empowers students
                        to achieve their full potential and become tomorrow's innovators, leaders, and changemakers.
                    </p>

                    <div className="hero-buttons">
                        <button className="btn btn-primary" onClick={() => scrollToSection('admissions')}>
                            Apply Now <ArrowRight size={20} />
                        </button>
                        <button className="btn btn-outline" onClick={() => scrollToSection('about')}>
                            Learn More
                        </button>
                    </div>
                </div>

                <div className="hero-stats">
                    <div className="stat-card">
                        <Award className="stat-icon" size={32} />
                        <div className="stat-content">
                            <div className="stat-number">{counters.years}+</div>
                            <div className="stat-label">Years of Excellence</div>
                        </div>
                    </div>

                    <div className="stat-card">
                        <Users className="stat-icon" size={32} />
                        <div className="stat-content">
                            <div className="stat-number">{counters.students}+</div>
                            <div className="stat-label">Students Enrolled</div>
                        </div>
                    </div>

                    <div className="stat-card">
                        <BookOpen className="stat-icon" size={32} />
                        <div className="stat-content">
                            <div className="stat-number">{counters.faculty}+</div>
                            <div className="stat-label">Expert Faculty</div>
                        </div>
                    </div>

                    <div className="stat-card">
                        <TrendingUp className="stat-icon" size={32} />
                        <div className="stat-content">
                            <div className="stat-number">{counters.success}%</div>
                            <div className="stat-label">Success Rate</div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="scroll-indicator">
                <div className="mouse"></div>
            </div>
        </section>
    );
};

export default Hero;
