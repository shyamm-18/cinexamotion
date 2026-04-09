import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Services = ({ data }) => {
    const sectionRef = useRef(null);
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".service-card", {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 75%",
                },
                y: 50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: "back.out(1.7)"
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const handleMouseMove = (e) => {
        if (window.innerWidth <= 768) return;
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = ((y - centerY) / centerY) * -12;
        const rotateY = ((x - centerX) / centerX) * 12;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
        card.style.borderColor = 'var(--neon-cyan)';
        card.style.boxShadow = '0 0 20px rgba(0,240,255,0.4)';
    };

    const handleMouseLeave = (e) => {
        const card = e.currentTarget;
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
        card.style.borderColor = 'var(--glass-border)';
        card.style.boxShadow = '0 8px 32px 0 rgba(0, 0, 0, 0.3)';
    };

    const defaultServices = [
        { icon: "🎬", title: "Documentary Video Editing" },
        { icon: "💍", title: "Wedding Film Editing" },
        { icon: "📺", title: "Commercial Ads" },
        { icon: "📱", title: "Social Media Reels" },
        { icon: "🎥", title: "Video Editing" },
        { icon: "📸", title: "Photo Editing" },
        { icon: "🎨", title: "Graphic Designing" },
        { icon: "✍️", title: "Content / Script Editing" },
        { icon: "🎧", title: "Audio Editing" }
    ];

    const servicesList = data || defaultServices;

    return (
        <section id="services" ref={sectionRef} style={{ position: 'relative' }}>
            <div className="container">
                <h2 className="section-title">Our <span className="title-gradient">Services</span></h2>
                
                <div ref={containerRef} className="grid-cards">
                    {servicesList.map((service, index) => (
                        <div 
                            key={index} 
                            className="service-card glass-panel"
                            onMouseMove={handleMouseMove}
                            onMouseLeave={handleMouseLeave}
                            onClick={() => {
                                const selectEl = document.getElementById('service-select');
                                if (selectEl) {
                                    selectEl.value = service.title;
                                }
                                const contactSection = document.getElementById('contact');
                                if (contactSection) {
                                    contactSection.scrollIntoView({ behavior: 'smooth' });
                                }
                            }}
                            style={{ 
                                padding: '30px', 
                                textAlign: 'center', 
                                cursor: 'pointer',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                height: '180px',
                                transition: 'transform 0.1s, border-color 0.3s, box-shadow 0.3s'
                            }}
                        >
                            <div style={{ fontSize: '3rem', marginBottom: '15px' }}>{service.icon}</div>
                            <h3 style={{ fontSize: '1.2rem', color: '#fff' }}>{service.title}</h3>
                        </div>
                    ))}
                </div>
            </div>
            {/* Background Glows */}
            <div style={{ position: 'absolute', top: '20%', left: '0', width: '300px', height: '300px', background: 'var(--neon-purple)', borderRadius: '50%', filter: 'blur(150px)', zIndex: -1, opacity: 0.15 }}></div>
            <div style={{ position: 'absolute', bottom: '10%', right: '0', width: '300px', height: '300px', background: 'var(--neon-cyan)', borderRadius: '50%', filter: 'blur(150px)', zIndex: -1, opacity: 0.15 }}></div>
        </section>
    );
};

export default Services;
