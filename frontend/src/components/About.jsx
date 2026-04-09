import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = ({ data }) => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".about-content", {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 70%",
                },
                x: -50,
                opacity: 0,
                duration: 1.2,
                ease: 'power3.out'
            });

            gsap.from(".about-glass.right-card", {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 70%",
                },
                x: 50,
                opacity: 0,
                duration: 1.2,
                delay: 0.2,
                ease: 'power3.out'
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="about" ref={sectionRef} style={{ background: 'var(--bg-dark)' }}>
            <div className="container">
                
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', alignItems: 'center', justifyContent: 'center' }}>
                    <div className="about-content" style={{ flex: '1 1 min(100%, 500px)' }}>
                        <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '20px' }}>
                            About <span className="title-gradient">CinexaMotion</span>
                        </h2>
                        
                        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.8' }}>
                            {data?.description.split('<br><br>')[0] || "CinexaMotion is where creativity meets cinematic excellence. We specialize in transforming raw footage into immersive visual narratives that inspire, engage and convert."}
                        </p>
                        <br />
                        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.8' }}>
                            {data?.description.split('<br><br>')[1] || "With precision editing, advanced motion graphics and professional color grading, we deliver industry-level results tailored to your brand’s identity. We don’t just edit videos — we create visual impact."}
                        </p>
                        
                        <div style={{ marginTop: '30px' }}>
                            <a href="#services" className="btn-neon" style={{ marginRight: '15px' }}>Our Services</a>
                        </div>
                    </div>

                    <div className="about-glass right-card glass-panel" style={{ flex: '1 1 min(100%, 400px)', padding: 'clamp(1.5rem, 5vw, 2.5rem)', position: 'relative' }}>
                        {/* Interactive floating neon shapes behind */}
                        <div style={{ position: 'absolute', top: '-10px', right: '-10px', width: '50px', height: '50px', background: 'var(--neon-cyan)', borderRadius: '50%', filter: 'blur(30px)', zIndex: -1 }}></div>
                        <div style={{ position: 'absolute', bottom: '-10px', left: '-10px', width: '50px', height: '50px', background: 'var(--neon-purple)', borderRadius: '50%', filter: 'blur(30px)', zIndex: -1 }}></div>
                        
                        <h3 style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)', marginBottom: '20px' }} className="title-gradient">Visual Impact</h3>
                        <ul style={{ listStyle: 'none', color: '#fff' }}>
                            <li style={{ marginBottom: '15px' }}><i className="fas fa-check-circle" style={{ color: 'var(--neon-cyan)', marginRight: '10px' }}></i> Industry-level Precision</li>
                            <li style={{ marginBottom: '15px' }}><i className="fas fa-check-circle" style={{ color: 'var(--neon-cyan)', marginRight: '10px' }}></i> Cinematic Color Grading</li>
                            <li style={{ marginBottom: '15px' }}><i className="fas fa-check-circle" style={{ color: 'var(--neon-cyan)', marginRight: '10px' }}></i> Engaging Motion Graphics</li>
                            <li><i className="fas fa-check-circle" style={{ color: 'var(--neon-cyan)', marginRight: '10px' }}></i> Tailored Brand Identity</li>
                        </ul>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default About;
