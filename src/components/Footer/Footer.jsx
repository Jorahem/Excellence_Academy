import React from 'react';
import {
    Facebook, Twitter, Instagram, Linkedin, Youtube,
    MapPin, Phone, Mail, ChevronRight
} from 'lucide-react';
import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const scrollToSection = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <footer className="footer">
            <div class="container">
                <div className="footer-content">
                    <div className="footer-column">
                        <div className="footer-logo">
                            <div className="logo-icon">EA</div>
                            <div className="logo-text">
                                <h3>Excellence Academy</h3>
                                <span>Inspiring Tomorrow's Leaders</span>
                            </div>
                        </div>
                        <p className="footer-about">
                            Providing world-class education that empowers students to achieve their full potential
                            and become tomorrow's innovators, leaders, and changemakers since 1999.
                        </p>
                        <div className="footer-social">
                            <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
                            <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
                            <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
                            <a href="#" aria-label="LinkedIn"><Linkedin size={20} /></a>
                            <a href="#" aria-label="YouTube"><Youtube size={20} /></a>
                        </div>
                    </div>

                    <div className="footer-column">
                        <h4>Quick Links</h4>
                        <ul className="footer-links">
                            <li><a onClick={() => scrollToSection('about')}><ChevronRight size={16} /> About Us</a></li>
                            <li><a onClick={() => scrollToSection('programs')}><ChevronRight size={16} /> Programs</a></li>
                            <li><a onClick={() => scrollToSection('facilities')}><ChevronRight size={16} /> Facilities</a></li>
                            <li><a onClick={() => scrollToSection('faculty')}><ChevronRight size={16} /> Faculty</a></li>
                            <li><a onClick={() => scrollToSection('gallery')}><ChevronRight size={16} /> Gallery</a></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4>Admissions</h4>
                        <ul className="footer-links">
                            <li><a href="#"><ChevronRight size={16} /> Apply Now</a></li>
                            <li><a href="#"><ChevronRight size={16} /> Tuition & Fees</a></li>
                            <li><a href="#"><ChevronRight size={16} /> Financial Aid</a></li>
                            <li><a href="#"><ChevronRight size={16} /> Visit Campus</a></li>
                            <li><a href="#"><ChevronRight size={16} /> Virtual Tour</a></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4>Contact Info</h4>
                        <div className="footer-contact">
                            <div className="footer-contact-item">
                                <MapPin size={18} />
                                <p>123 Education Boulevard<br />Excellence City, EC 12345</p>
                            </div>
                            <div className="footer-contact-item">
                                <Phone size={18} />
                                <p>(123) 456-7890</p>
                            </div>
                            <div className="footer-contact-item">
                                <Mail size={18} />
                                <p>info@excellenceacademy.edu</p>
                            </div>
                        </div>
                    </div>

                    <div className="footer-column">
                        <h4>Newsletter</h4>
                        <p className="newsletter-text">Subscribe to receive updates about events, news, and announcements.</p>
                        <form className="newsletter-form">
                            <input type="email" placeholder="Enter your email" />
                            <button type="submit" className="btn btn-primary">Subscribe</button>
                        </form>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {currentYear} Excellence Academy. All rights reserved.</p>
                    <div className="footer-legal">
                        <a href="#">Privacy Policy</a>
                        <span>•</span>
                        <a href="#">Terms of Service</a>
                        <span>•</span>
                        <a href="#">Accessibility</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
