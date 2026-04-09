import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { db } from '../firebase';
import { collection, addDoc, onSnapshot, query, orderBy, serverTimestamp } from 'firebase/firestore';

gsap.registerPlugin(ScrollTrigger);

const Reviews = () => {
    const sectionRef = useRef(null);
    const [reviews, setReviews] = useState([]);
    
    const [name, setName] = useState('');
    const [reviewText, setReviewText] = useState('');
    const [rating, setRating] = useState(5);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showForm, setShowForm] = useState(false);
    
    // Add state for showing all reviews
    const [showAll, setShowAll] = useState(false);

    // Initial static reviews if database is empty initially
    const initialTestimonials = [
        { id: '1', name: "Dheeraj Jakhar", review: "CinexaMotion transformed our wedding film into a cinematic masterpiece.", rating: 5 },
        { id: '2', name: "Suman Bishnoi", review: "Amazing editing quality and fast delivery.", rating: 4 },
        { id: '3', name: "Vikram Kumar", review: "Professional team with creative vision.", rating: 5 }
    ];

    useEffect(() => {
        // Listen to Firebase
        const q = query(collection(db, 'reviews'), orderBy('createdAt', 'desc'));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const fetched = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            if (fetched.length > 0) {
                setReviews(fetched);
            } else {
                setReviews(initialTestimonials); // Fallback
            }
        }, (error) => {
            console.error("Error fetching reviews:", error);
            setReviews(initialTestimonials); // Fallback on error (e.g., test mode expired or index not ready)
        });

        const ctx = gsap.context(() => {
            gsap.fromTo(".testimonial-card", 
                { opacity: 0, scale: 0.9 },
                {
                    scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
                    opacity: 1, scale: 1, duration: 0.8, stagger: 0.2, ease: "back.out(1.2)"
                }
            );
        }, sectionRef);

        return () => {
            unsubscribe();
            ctx.revert();
        };
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!name.trim() || !reviewText.trim()) return;

        setIsSubmitting(true);
        try {
            await addDoc(collection(db, 'reviews'), {
                name: name.trim(),
                review: reviewText.trim(),
                rating,
                createdAt: serverTimestamp()
            });
            setName('');
            setReviewText('');
            setRating(5);
            setShowForm(false);
            
            // Success animation
            gsap.fromTo(".review-success-msg", 
                { opacity: 0, y: 20 }, 
                { opacity: 1, y: 0, duration: 0.5, ease: "power2.out", onComplete: () => {
                    setTimeout(() => {
                        gsap.to(".review-success-msg", { opacity: 0, y: -20, duration: 0.5 });
                    }, 3000);
                }}
            );
        } catch (error) {
            console.error("Error adding review: ", error);
            alert("Sorry, could not post your comment.");
        }
        setIsSubmitting(false);
    };

    const renderStars = (currentRating, interactive = false) => {
        return [...Array(5)].map((_, i) => (
            <span 
                key={i} 
                onClick={() => interactive && setRating(i + 1)}
                style={{ 
                    color: i < currentRating ? 'var(--neon-purple)' : 'var(--glass-border)', 
                    fontSize: interactive ? '2rem' : '1.2rem', 
                    textShadow: i < currentRating ? '0 0 10px var(--neon-purple)' : 'none',
                    cursor: interactive ? 'pointer' : 'default',
                    transition: 'all 0.3s ease'
                }}
            >
                ★
            </span>
        ));
    };

    const displayedReviews = showAll ? reviews : reviews.slice(0, 3);

    return (
        <section id="testimonials" ref={sectionRef} style={{ background: 'rgba(2, 5, 14, 0.6)', padding: '100px 0' }}>
            <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', marginBottom: '40px', gap: '20px', textAlign: 'center' }}>
                    <h2 className="section-title" style={{ marginBottom: 0 }}>Client <span className="title-gradient">Reviews</span></h2>
                    <button 
                        onClick={() => setShowForm(!showForm)}
                        className="btn primary-btn glass-panel"
                        style={{ background: 'linear-gradient(45deg, var(--neon-purple), var(--neon-cyan))', color: '#fff', border: 'none', padding: '12px 25px', borderRadius: '30px', cursor: 'pointer', fontWeight: 'bold' }}
                    >
                        {showForm ? 'Cancel' : 'Write a Review'}
                    </button>
                </div>

                <div className="review-success-msg" style={{ opacity: 0, textAlign: 'center', color: 'var(--neon-cyan)', marginBottom: '20px', fontWeight: 'bold' }}>
                    Thank you! Your real review has been posted.
                </div>
                
                {showForm && (
                    <div className="glass-panel" style={{ padding: '30px', marginBottom: '40px', borderRadius: '15px' }}>
                        <h3 style={{ color: '#fff', marginBottom: '20px', textAlign: 'center' }}>Share Your Experience</h3>
                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '600px', margin: '0 auto' }}>
                            <input 
                                type="text" 
                                placeholder="Your Name" 
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                style={{ padding: '15px', borderRadius: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', color: '#fff' }}
                                required
                            />
                            <textarea 
                                placeholder="Your Review" 
                                value={reviewText}
                                onChange={(e) => setReviewText(e.target.value)}
                                style={{ padding: '15px', borderRadius: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', color: '#fff', minHeight: '100px', resize: 'vertical' }}
                                required
                            />
                            <div style={{ textAlign: 'center' }}>
                                <p style={{ color: '#aaa', marginBottom: '10px' }}>Rating:</p>
                                <div style={{ display: 'flex', gap: '5px', justifyContent: 'center' }}>
                                    {renderStars(rating, true)}
                                </div>
                            </div>
                            <button 
                                type="submit" 
                                disabled={isSubmitting}
                                style={{ padding: '15px', borderRadius: '10px', background: 'var(--neon-purple)', border: 'none', color: '#fff', fontWeight: 'bold', cursor: isSubmitting ? 'wait' : 'pointer', marginTop: '10px' }}
                            >
                                {isSubmitting ? 'Posting...' : 'Post Review'}
                            </button>
                        </form>
                    </div>
                )}
                
                <div className="grid-cards" style={{ alignItems: 'stretch' }}>
                    {displayedReviews.map((t) => (
                        <div key={t.id} className="testimonial-card glass-panel" style={{ padding: '30px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', minHeight: '280px', height: '100%' }}>
                            <h4 style={{ color: 'var(--neon-cyan)', fontSize: '1.4rem', marginBottom: '10px', textAlign: 'center' }}>{t.name}</h4>
                            <div style={{ marginBottom: '20px' }}>{renderStars(t.rating)}</div>
                            <p title={t.review} style={{ fontStyle: 'italic', fontSize: '1.1rem', color: '#fff', textAlign: 'center', lineHeight: '1.6', display: '-webkit-box', WebkitLineClamp: 4, WebkitBoxOrient: 'vertical', overflow: 'hidden', textOverflow: 'ellipsis', margin: 0, width: '100%' }}>"{t.review}"</p>
                        </div>
                    ))}
                </div>

                {reviews.length > 3 && (
                    <div style={{ textAlign: 'center', marginTop: '40px' }}>
                        <button 
                            onClick={() => setShowAll(!showAll)}
                            className="btn primary-btn glass-panel"
                            style={{ background: 'transparent', color: 'var(--neon-cyan)', border: '1px solid var(--neon-cyan)', padding: '10px 30px', borderRadius: '30px', cursor: 'pointer', fontWeight: 'bold', transition: 'all 0.3s ease' }}
                        >
                            {showAll ? 'Show Less' : `See More (${reviews.length - 3})`}
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Reviews;
