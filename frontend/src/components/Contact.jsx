import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Contact = ({ data }) => {
    const sectionRef = useRef(null);

    const defaultContact = {
        location: "Jaipur, Rajasthan, India",
        phone: "+91 9216497682",
        email: "cinexamotion@gmail.com",
        socials: {
            instagram: "https://instagram.com/cinexamotion",
            twitter: "https://twitter.com/cinexamotion",
            telegram: "https://t.me/cinexamotion",
            pinterest: "https://pinterest.com/cinexamotion"
        }
    };

    const contact = data || defaultContact;

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".contact-item", {
                scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
                x: -50, opacity: 0, duration: 0.8, stagger: 0.15, ease: "power2.out"
            });
            gsap.from(".glass-form", {
                scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
                x: 50, opacity: 0, duration: 1, ease: "power2.out"
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        const service = e.target.service.value;
        const message = e.target.message.value;

        // Save to Backend
        try {
            await fetch('/api/messages', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, service, message })
            });
            console.log("Message saved to database");
        } catch (err) {
            console.error("Failed to save message to database", err);
        }
        
        const textMessage = `Hello CinexaMotion,\n\nName: ${name}\nEmail: ${email}\nService: ${service}\nProject Details: ${message}`;
        const whatsappNumber = contact.phone.replace(/\+/g, '').replace(/\s+/g, '');
        const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(textMessage)}`;
        
        window.open(whatsappURL, "_blank");
    };


    return (
        <section id="contact" ref={sectionRef} style={{ background: 'var(--bg-dark)' }}>
            <div className="container">
                <h2 className="section-title">Contact <span className="title-gradient">Us</span></h2>
                
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '50px', justifyContent: 'center' }}>
                    
                    {/* Contact Info */}
                    <div style={{ flex: '1 1 min(100%, 400px)', display: 'flex', flexDirection: 'column', gap: '30px' }}>
                        <div className="contact-item" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                            <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(0,240,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--neon-cyan)', fontSize: '1.5rem', boxShadow: '0 0 15px rgba(0,240,255,0.2)' }}>
                                <i className="fas fa-location-dot"></i>
                            </div>
                            <span style={{ fontSize: '1.2rem', color: '#fff' }}>{contact.location}</span>
                        </div>
                        
                        <div className="contact-item" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                            <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(176,0,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--neon-purple)', fontSize: '1.5rem', boxShadow: '0 0 15px rgba(176,0,255,0.2)' }}>
                                <i className="fas fa-phone"></i>
                            </div>
                            <a href={`tel:${contact.phone.replace(/\s+/g, '')}`} style={{ fontSize: '1.2rem', color: '#fff', textDecoration: 'none', transition: '0.3s' }} onMouseOver={e=>e.target.style.color='var(--neon-purple)'} onMouseOut={e=>e.target.style.color='#fff'}>{contact.phone}</a>
                        </div>
                        
                        <div className="contact-item" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                            <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(0,240,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--neon-cyan)', fontSize: '1.5rem', boxShadow: '0 0 15px rgba(0,240,255,0.2)' }}>
                                <i className="fas fa-envelope"></i>
                            </div>
                            <a href={`mailto:${contact.email}`} style={{ fontSize: '1.2rem', color: '#fff', textDecoration: 'none', transition: '0.3s' }} onMouseOver={e=>e.target.style.color='var(--neon-cyan)'} onMouseOut={e=>e.target.style.color='#fff'}>{contact.email}</a>
                        </div>

                        {/* Social Follow */}
                        <div className="contact-item" style={{ marginTop: '30px' }}>
                            <h3 style={{ marginBottom: '20px', color: '#fff' }}>Follow Us</h3>
                            <div style={{ display: 'flex', gap: '15px' }}>
                                {['instagram', 'twitter', 'telegram', 'pinterest'].map(net => (
                                    <a key={net} href={contact.socials[net]} target="_blank" rel="noreferrer" style={{ width: '45px', height: '45px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', textDecoration: 'none', fontSize: '1.2rem', transition: '0.3s' }}
                                       onMouseOver={e => { e.currentTarget.style.background = 'var(--neon-cyan)'; e.currentTarget.style.color = '#000'; e.currentTarget.style.boxShadow = '0 0 15px var(--neon-cyan)'; }}
                                       onMouseOut={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = '#fff'; e.currentTarget.style.boxShadow = 'none'; }}
                                    >
                                        <i className={`fab fa-${net === 'twitter' ? 'x-twitter' : net}`}></i>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <form className="glass-form glass-panel" onSubmit={handleSubmit} style={{ flex: '1 1 min(100%, 500px)', padding: 'clamp(1.5rem, 5vw, 2.5rem)' }}>
                        <h3 className="title-gradient" style={{ fontSize: '2rem', marginBottom: '30px' }}>Start Your Project</h3>
                        <input type="text" name="name" placeholder="Your Name" required />
                        <input type="email" name="email" placeholder="Your Email" required />
                        <select id="service-select" name="service" required>
                            <option value="" disabled selected hidden style={{ color: '#000' }}>Select Service</option>
                            <option value="Documentary Video Editing" style={{ color: '#000' }}>Documentary Video Editing</option>
                            <option value="Wedding Film Editing" style={{ color: '#000' }}>Wedding Film Editing</option>
                            <option value="Commercial Ads" style={{ color: '#000' }}>Commercial Ads</option>
                            <option value="Social Media Reels" style={{ color: '#000' }}>Social Media Reels</option>
                            <option value="Video Editing" style={{ color: '#000' }}>Video Editing</option>
                            <option value="Photo Editing" style={{ color: '#000' }}>Photo Editing</option>
                            <option value="Graphic Designing" style={{ color: '#000' }}>Graphic Designing</option>
                            <option value="Content / Script Editing" style={{ color: '#000' }}>Content / Script Editing</option>
                            <option value="Audio Editing" style={{ color: '#000' }}>Audio Editing</option>
                            <option value="Other Type Editing" style={{ color: '#000' }}>Other Type Editing</option>
                        </select>
                        <textarea name="message" rows="5" placeholder="Project Details" required></textarea>
                        <button type="submit" className="btn-neon" style={{ width: '100%', padding: '15px', fontSize: '1.1rem' }}>
                            <i className="fab fa-whatsapp" style={{ marginRight: '10px' }}></i> Send via WhatsApp
                        </button>
                    </form>

                </div>
            </div>
        </section>
    );
};

export default Contact;
