import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Pricing = ({ data }) => {
    const sectionRef = useRef(null);
    const [selectedPlan, setSelectedPlan] = useState(null);

    const defaultPricing = [
        { plan: "Basic Plan", price: "₹399 / Project", features: ["Basic Video Editing", "Simple Transitions", "HD Export", "1 Revision"] },
        { plan: "Standard Plan", price: "₹999 / Project", features: ["Cinematic Editing", "Color Grading", "Sound Design", "2 Revisions"], popular: true },
        { plan: "Premium Plan", price: "₹2,999 / Project", features: ["Advanced Cinematic Edit", "Motion Graphics", "4K Export", "3 Revisions"] },
        { plan: "Custom Quote", price: "Flexible Pricing", features: ["Tailored Project Plan", "Dedicated Editor", "Full Creative Control"] }
    ];

    const pricing = data || defaultPricing;

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".pricing-card", {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 75%",
                },
                y: 50,
                opacity: 0,
                duration: 1,
                stagger: 0.15,
                ease: "power3.out"
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section id="pricing" ref={sectionRef} style={{ background: 'rgba(2, 5, 14, 0.7)' }}>
            <div className="container">
                <h2 className="section-title">Pricing <span className="title-gradient">Plans</span></h2>

                <div className="grid-cards">
                    {pricing.map((plan, idx) => (
                        <div
                            key={idx}
                            className={`pricing-card glass-panel flex-center flex-column`}
                            style={{
                                padding: '40px 20px',
                                textAlign: 'center',
                                flexDirection: 'column',
                                position: 'relative',
                                transform: plan.popular ? 'scale(1.05)' : 'scale(1)',
                                borderColor: plan.popular ? 'var(--neon-purple)' : 'var(--glass-border)',
                                boxShadow: plan.popular ? '0 0 30px rgba(176,0,255,0.2)' : '0 8px 32px 0 rgba(0, 0, 0, 0.3)',
                                zIndex: plan.popular ? 2 : 1
                            }}
                        >
                            {plan.popular && (
                                <div style={{
                                    position: 'absolute', top: '-15px', background: 'var(--neon-purple)',
                                    color: '#fff', padding: '5px 15px', borderRadius: '20px', fontSize: '0.9rem',
                                    fontWeight: 'bold', boxShadow: '0 0 10px rgba(176,0,255,0.6)'
                                }}>
                                    MOST POPULAR
                                </div>
                            )}

                            <h3 style={{ fontSize: '1.5rem', marginBottom: '15px' }}>{plan.plan}</h3>
                            <p style={{ fontSize: '2rem', fontWeight: 800, color: plan.popular ? 'var(--neon-purple)' : 'var(--neon-cyan)', marginBottom: '30px', textShadow: `0 0 10px ${plan.popular ? 'rgba(176,0,255,0.5)' : 'rgba(0,240,255,0.5)'}` }}>
                                {plan.price}
                            </p>

                            <ul style={{ listStyle: 'none', padding: 0, marginBottom: '40px', textAlign: 'left', width: '100%', maxWidth: '200px' }}>
                                {plan.features.map((f, i) => (
                                    <li key={i} style={{ marginBottom: '15px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px' }}>
                                        <i className="fas fa-check" style={{ color: 'var(--neon-cyan)', marginRight: '10px' }}></i>
                                        {f}
                                    </li>
                                ))}
                            </ul>

                            <button onClick={() => setSelectedPlan(plan)} className={`btn-neon ${plan.popular ? 'btn-purple' : ''}`} style={{ width: '100%', border: 'none', fontFamily: 'inherit', fontSize: '1rem', cursor: 'pointer' }}>
                                {plan.plan === 'Custom Quote' ? 'Request Quote' : 'Choose Plan'}
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {/* Payment Modal */}
            {selectedPlan && (
                <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(5px)' }}>
                    <div className="glass-panel" style={{ width: '90%', maxWidth: '400px', padding: '30px', textAlign: 'center', position: 'relative' }}>
                        <button onClick={() => setSelectedPlan(null)} style={{ position: 'absolute', top: '15px', right: '20px', background: 'transparent', border: 'none', color: '#fff', fontSize: '1.5rem', cursor: 'pointer' }}>&times;</button>
                        <h3 className="title-gradient" style={{ marginBottom: '10px' }}>Complete Payment</h3>
                        <p style={{ color: 'var(--neon-cyan)', fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '15px' }}>{selectedPlan.plan} - {selectedPlan.price}</p>

                        {(() => {
                            const upiId = "shyamm18@ptyes";
                            const merchantName = "shyam sundar";
                            const extractedAmount = parseInt(selectedPlan.price.replace(/[^0-9]/g, ''), 10);
                            const amountParam = !isNaN(extractedAmount) && extractedAmount > 0 ? `&am=${extractedAmount}` : '';
                            const upiLink = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(merchantName)}${amountParam}&cu=INR`;

                            return (
                                <>
                                    <p style={{ color: '#fff', fontSize: '0.9rem', marginBottom: '15px' }}>Scan the QR or <strong style={{ color: 'var(--neon-purple)' }}>Tap on Mobile</strong> to open UPI Apps</p>

                                    <div style={{ background: '#fff', padding: '15px', borderRadius: '10px', display: 'inline-block', marginBottom: '15px', cursor: 'pointer', transition: 'transform 0.2s' }} onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'} onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}>
                                        <a href={upiLink} style={{ textDecoration: 'none' }}>
                                            <img
                                                src="/images/upi-qr.jpg"
                                                alt="CinexaMotion UPI QR Code"
                                                style={{ width: '180px', height: '180px', objectFit: 'contain', borderRadius: '10px', display: 'block' }}
                                            />
                                        </a>
                                    </div>

                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center', marginBottom: '20px' }}>
                                        <a href={upiLink} className="btn-neon btn-purple" style={{ padding: '8px 15px', fontSize: '1rem', width: '100%', textDecoration: 'none' }}>
                                            <i className="fas fa-mobile-alt" style={{ marginRight: '8px' }}></i> Pay with GPay / PhonePe / Paytm
                                        </a>
                                    </div>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '-10px', marginBottom: '20px' }}>
                                        UPI ID: <a href={upiLink} style={{ color: 'var(--neon-cyan)', textDecoration: 'none', fontWeight: 'bold' }}>{upiId}</a>
                                    </p>
                                </>
                            );
                        })()}

                        <button onClick={() => {
                            const textMessage = `Hello CinexaMotion,\n\nI want to proceed with the *${selectedPlan.plan}* (${selectedPlan.price}).\nI have completed the payment and attached the screenshot below.`;
                            const whatsappURL = `https://wa.me/919216497682?text=${encodeURIComponent(textMessage)}`;
                            window.open(whatsappURL, "_blank");
                            setSelectedPlan(null);
                        }} className="btn-neon" style={{ width: '100%', padding: '12px', border: 'none', cursor: 'pointer', fontFamily: 'inherit', fontSize: '1rem' }}>
                            <i className="fab fa-whatsapp" style={{ marginRight: '10px' }}></i> Send Payment Details
                        </button>
                    </div>
                </div>
            )}
        </section>
    );
};

export default Pricing;
