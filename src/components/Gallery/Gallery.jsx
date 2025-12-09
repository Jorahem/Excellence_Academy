import React, { useState } from 'react';
import { X } from 'lucide-react';
import './Gallery.css';

const Gallery = () => {
    const [selectedImage, setSelectedImage] = useState(null);

    const images = [
        { url: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=800&h=600&fit=crop', title: 'Classroom Learning', category: 'Campus' },
        { url: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&h=600&fit=crop', title: 'Science Experiment', category: 'Science' },
        { url: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&h=600&fit=crop', title: 'Group Project', category: 'Campus' },
        { url: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&h=600&fit=crop', title: 'Sports Event', category: 'Sports' },
        { url: 'https://images.unsplash.com/photo-1509062522746-4cd167d00ec7?w=800&h=600&fit=crop', title: 'Graduation Ceremony', category: 'Graduation' },
        { url: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=600&fit=crop', title: 'Art Class', category: 'Cultural' },
        { url: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop', title: 'Team Collaboration', category: 'Campus' },
        { url: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop', title: 'Interactive Learning', category: 'Campus' },
        { url: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop', title: 'Modern Campus', category: 'Campus' }
    ];

    return (
        <section id="gallery" className="section gallery">
            <div className="container">
                <div className="section-title">
                    <h2>Campus Life Gallery</h2>
                    <p className="section-subtitle">
                        Explore our vibrant campus and student activities
                    </p>
                </div>

                <div className="gallery-grid">
                    {images.map((image, index) => (
                        <div
                            key={index}
                            className="gallery-item"
                            onClick={() => setSelectedImage(image)}
                        >
                            <img src={image.url} alt={image.title} />
                            <div className="gallery-overlay">
                                <h4>{image.title}</h4>
                                <span className="gallery-category">{image.category}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {selectedImage && (
                <div className="lightbox" onClick={() => setSelectedImage(null)}>
                    <button className="lightbox-close">
                        <X size={32} />
                    </button>
                    <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
                        <img src={selectedImage.url} alt={selectedImage.title} />
                        <div className="lightbox-info">
                            <h3>{selectedImage.title}</h3>
                            <span>{selectedImage.category}</span>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default Gallery;
