import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Counter = ({ target, suffix, label, isText }) => {
    const [count, setCount] = useState(0);
    const counterRef = useRef(null);
    const hasStarted = useRef(false);

    useEffect(() => {
        if (isText) return;

        ScrollTrigger.create({
            trigger: counterRef.current,
            start: "top 85%",
            onEnter: () => {
                if (!hasStarted.current) {
                    hasStarted.current = true;
                    const duration = 2000;
                    const increment = target / (duration / 20);
                    let current = 0;
                    
                    const updateCount = () => {
                        current += increment;
                        if (current < target) {
                            setCount(Math.ceil(current));
                            setTimeout(updateCount, 20);
                        } else {
                            setCount(target);
                        }
                    };
                    updateCount();
                }
            }
        });
    }, [target, isText]);

    return (
        <div ref={counterRef} className="why-card glass-panel" style={{ padding: '30px', textAlign: 'center', flex: '1 1 200px' }}>
            {isText ? (
                <h3 style={{ fontSize: '3rem', margin: 0 }} className="title-gradient">{target}</h3>
            ) : (
                <h3 style={{ fontSize: '3.5rem', margin: 0, color: 'var(--neon-cyan)', textShadow: '0 0 15px rgba(0,240,255,0.4)' }}>
                    {count}{suffix || "+"}
                </h3>
            )}
            <p style={{ marginTop: '10px', fontSize: '1.2rem', color: '#fff', fontWeight: 600 }}>{label}</p>
        </div>
    );
};

const WhyChooseUs = ({ data }) => {
    const sectionRef = useRef(null);

    const defaultStats = [
        { target: 500, label: "Projects Completed" },
        { target: 5, label: "Years Experience" },
        { target: 100, suffix: "%", label: "Client Satisfaction" },
        { isText: true, target: "Fast", label: "Delivery & Support" }
    ];

    const stats = data || defaultStats;

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".why-card", {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                },
                scale: 0.8,
                opacity: 0,
                duration: 0.8,
                stagger: 0.15,
                ease: 'back.out(1.7)'
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section id="why" ref={sectionRef} style={{ background: 'var(--bg-dark)' }}>
            <div className="container">
                <h2 className="section-title">Why Choose <span className="title-gradient">CinexaMotion?</span></h2>
                
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '30px', justifyContent: 'center' }}>
                    {stats.map((stat, idx) => (
                        <Counter key={idx} {...stat} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
