import React, { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Portfolio = ({ data }) => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".portfolio-header", {
                scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
                y: 30, opacity: 0, duration: 1, ease: "power2.out"
            });
            gsap.from(".portfolio-item", {
                scrollTrigger: { trigger: ".portfolio-grid", start: "top 85%" },
                scale: 0.9, y: 50, opacity: 0, duration: 0.8, stagger: 0.1, ease: "power2.out"
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const projects = data?.clientProjects || [
        { video: "/videos/work2.mp4", title: "Corporate Promo" },
        { video: "/videos/work3.mp4", title: "Wedding Highlight" },
        { video: "/videos/demo1.mp4", title: "Music Video Edit" }
    ];

    return (
        <section id="portfolio" ref={sectionRef} style={{ background: '#02050E', padding: '100px 0' }}>
            <div className="container">
                <div className="portfolio-header" style={{ textAlign: 'center', marginBottom: '50px' }}>
                    <h2 className="section-title">Latest <span className="title-gradient">Works</span></h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>A showcase of our cinematic masterpieces.</p>
                </div>

                <div className="portfolio-grid grid-cards" style={{ marginBottom: '60px' }}>
                    {projects.map((proj, idx) => (
                        <div key={idx} className="portfolio-item glass-panel" style={{ overflow: 'hidden', padding: '10px', borderRadius: '15px' }}>
                            <video 
                                controls 
                                preload="metadata" 
                                style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '10px', background: '#000' }}>
                                <source src={proj.video} type="video/mp4" />
                            </video>
                            <div style={{ padding: '15px 5px 5px', textAlign: 'center' }}>
                                <p style={{ fontWeight: '600', color: '#fff', fontSize: '1.1rem' }}>{proj.title}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div style={{ textAlign: 'center' }}>
                    <Link to="/portfolio" className="btn-neon" style={{ 
                        boxShadow: '0 0 25px var(--gold)', 
                        background: 'var(--gold)', 
                        color: '#000',
                        fontSize: '1.2rem',
                        padding: '15px 40px',
                        textDecoration: 'none',
                        display: 'inline-block',
                        borderRadius: '50px',
                        fontWeight: 'bold'
                    }}>
                        Enter CineXA Interactive World ✨
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
