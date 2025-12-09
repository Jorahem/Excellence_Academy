import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail } from 'lucide-react';
import './Header.css';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('home');

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);

            // Update active section based on scroll position
            const sections = ['home', 'about', 'programs', 'facilities', 'testimonials', 'faculty', 'admissions', 'gallery', 'contact'];
            const scrollPosition = window.scrollY + 100;

            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const { offsetTop, offsetHeight } = element;
                    if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                        setActiveSection(section);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setIsMenuOpen(false);
        }
    };

    const navLinks = [
        { name: 'Home', id: 'home' },
        { name: 'About', id: 'about' },
        { name: 'Programs', id: 'programs' },
        { name: 'Facilities', id: 'facilities' },
        { name: 'Testimonials', id: 'testimonials' },
        { name: 'Faculty', id: 'faculty' },
        { name: 'Admissions', id: 'admissions' },
        { name: 'Gallery', id: 'gallery' },
        { name: 'Contact', id: 'contact' },
    ];

    return (
        <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
            <div className="container header-container">
                <div className="logo" onClick={() => scrollToSection('home')}>
                    <div className="logo-icon">EA</div>
                    <div className="logo-text">
                        <h3>Excellence Academy</h3>
                        <span className="tagline">Inspiring Tomorrow's Leaders</span>
                    </div>
                </div>

                <nav className={`nav ${isMenuOpen ? 'open' : ''}`}>
                    <ul className="nav-links">
                        {navLinks.map((link) => (
                            <li key={link.id}>
                                <a
                                    onClick={() => scrollToSection(link.id)}
                                    className={activeSection === link.id ? 'active' : ''}
                                >
                                    {link.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="header-contact">
                    <a href="tel:+1234567890" className="contact-item">
                        <Phone size={18} />
                        <span>(123) 456-7890</span>
                    </a>
                    <a href="mailto:info@excellenceacademy.edu" className="contact-item">
                        <Mail size={18} />
                        <span>info@excellenceacademy.edu</span>
                    </a>
                </div>

                <button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                    {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>
        </header>
    );
};

export default Header;
