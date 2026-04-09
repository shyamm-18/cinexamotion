import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Blog = ({ data }) => {
    const sectionRef = useRef(null);

    const defaultBlog = [
        { icon: "🎬", title: "Editing Tips", description: "Learn professional editing tricks.", link: "#" },
        { icon: "💻", title: "Software Tutorials", description: "Step-by-step tutorials.", link: "#" },
        { icon: "🌍", title: "Industry Updates", description: "Stay updated with latest trends.", link: "#" }
    ];

    const blogPosts = data || defaultBlog;

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".blog-card", {
                scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
                y: 50, opacity: 0, duration: 0.8, stagger: 0.1, ease: "power2.out"
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section id="blog" ref={sectionRef} style={{ background: 'var(--bg-dark)' }}>
            <div className="container">
                <h2 className="section-title">Our <span className="title-gradient">Blog</span></h2>
                
                <div className="grid-cards">
                    {blogPosts.map((post, index) => (
                        <div key={index} className="blog-card glass-panel" style={{ padding: '30px', position: 'relative', overflow: 'hidden' }}>
                            <div style={{ fontSize: '2.5rem', marginBottom: '15px' }}>{post.icon}</div>
                            <h3 style={{ fontSize: '1.4rem', marginBottom: '15px' }}>{post.title}</h3>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '20px', minHeight: '60px' }}>{post.description}</p>
                            
                            <a href={post.link} style={{ display: 'inline-flex', alignItems: 'center', color: 'var(--neon-cyan)', textDecoration: 'none', fontWeight: 600, transition: '0.3s' }}
                               onMouseOver={(e) => { e.target.style.color = '#fff'; }}
                               onMouseOut={(e) => { e.target.style.color = 'var(--neon-cyan)'; }}
                            >
                                Read More <i className="fas fa-arrow-right" style={{ marginLeft: '10px' }}></i>
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Blog;
