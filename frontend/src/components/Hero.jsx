import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';

const Hero = ({ data }) => {
    const heroRef = useRef(null);
    const contentRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ delay: 0.2 });
            const elements = contentRef.current.children;
            
            // Pop-up animation for "we create cinematic stories" (the h1)
            tl.fromTo(elements[0], 
                { scale: 0.3, opacity: 0 }, 
                { scale: 1, opacity: 1, duration: 1.2, ease: "elastic.out(1, 0.5)" }
            );

            // Animate the rest of the text (subtitle and buttons) afterwards
            tl.fromTo([elements[1], elements[2]], 
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: "power3.out" },
                "-=0.6" // start slightly before the h1 elastic finishes
            );
        }, heroRef);

        const handleMouseMove = (e) => {
            if (!contentRef.current || window.innerWidth <= 768) return;
            const x = (window.innerWidth / 2 - e.pageX) / 40;
            const y = (window.innerHeight / 2 - e.pageY) / 40;
            contentRef.current.style.transform = `translate(${x}px, ${y}px)`;
        };

        const handleTouchMove = (e) => {
            // Disable parallax on touch to keep it smooth
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('touchmove', handleTouchMove, { passive: true });

        return () => {
            ctx.revert();
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('touchmove', handleTouchMove);
        };
    }, []);

    // Helper to safely render HTML returned from JSON
    const createTitle = () => {
        if (!data?.title) return { __html: "we create <span class='title-gradient'>cinematic stories</span>" };
        return { __html: data.title.replace("cinematic stories", "<span class='title-gradient'>cinematic stories</span>") };
    };

    return (
        <section ref={heroRef} id="home" style={{ 
            position: 'relative', minHeight: '100lvh', display: 'flex', 
            alignItems: 'center', justifyContent: 'center', 
            overflow: 'hidden', padding: '0 var(--padding-global)', width: '100%'
        }}>
            {/* Background Video */}
            <video 
                autoPlay muted loop playsInline 
                style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', minWidth: '100%', minHeight: '100%', objectFit: 'cover', zIndex: -2, opacity: 0.4 }}
            >
                <source src="/videos/bg.mp4" type="video/mp4" />
            </video>
            
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(to bottom, rgba(2,5,14,0.3) 0%, rgba(2,5,14,1) 95%)', zIndex: -1 }}></div>

            <div ref={contentRef} className="container" style={{ textAlign: 'center', zIndex: 2, transition: 'transform 0.1s ease-out', width: '100%' }}>
                <h1 
                    dangerouslySetInnerHTML={createTitle()}
                    style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', textTransform: 'uppercase', letterSpacing: '4px', marginBottom: '20px', textShadow: '0 10px 30px rgba(0,0,0,0.8)' }}
                ></h1>
                <p style={{ fontSize: 'clamp(1rem, 2.5vw, 1.2rem)', color: 'var(--text-muted)', marginBottom: '40px', maxWidth: '600px', margin: '0 auto 40px auto', width: '100%' }}>
                    {data?.subtitle || "Professional Video Editing • Color Grading • Motion Graphics"}
                </p>

                <div style={{ display: 'flex', gap: 'clamp(0.8rem, 2vw, 1.5rem)', justifyContent: 'center', flexWrap: 'wrap', width: '100%' }}>
                    <a href="#contact" className="btn-neon">Start Your Project</a>
                    <a href="#portfolio" className="btn-neon btn-purple" style={{ background: 'transparent' }}>View Portfolio</a>
                </div>
            </div>

            <div style={{ position: 'absolute', bottom: '40px', left: '50%', transform: 'translateX(-50%)', animation: 'bounce 2s infinite' }}>
                <a href="#about" style={{ color: 'var(--neon-cyan)', fontSize: '2rem', textDecoration: 'none' }}>
                    <i className="fas fa-chevron-down drop-shadow" style={{ filter: 'drop-shadow(0 0 10px rgba(0,240,255,0.8))' }}></i>
                </a>
            </div>

            <style>{`
                @keyframes bounce {
                    0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
                    40% { transform: translateY(-15px); }
                    60% { transform: translateY(-7px); }
                }
            `}</style>
        </section>
    );
};

export default Hero;
