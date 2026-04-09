import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [isHolding, setIsHolding] = useState(false);
    const navigate = useNavigate();
    const pressTimer = useRef(null);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 80);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const links = ['home', 'about', 'services', 'portfolio', 'pricing', 'blog', 'testimonials', 'contact'];

    return (
        <header className="glass-nav" style={{ 
            position: 'fixed', top: 0, width: '100%', zIndex: 1000, 
            padding: scrolled ? 'clamp(0.5rem, 1.5vw, 1rem) 0' : 'clamp(1rem, 2vw, 1.5rem) 0', 
            transition: 'all 0.3s ease',
            borderBottom: scrolled ? '1px solid rgba(0, 240, 255, 0.2)' : '1px solid transparent'
        }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <a href="#home" style={{ color: '#fff', fontSize: 'clamp(1.2rem, 3vw, 1.8rem)', fontWeight: 800, textDecoration: 'none', letterSpacing: '2px', zIndex: 1001, position: 'relative' }}>
                    CINEXA<span className="title-gradient">MOTION</span>
                </a>
                
                {/* Mobile Menu Toggle */}
                <div 
                    className={`menu-toggle ${menuOpen ? 'open' : ''}`} 
                    onClick={() => setMenuOpen(!menuOpen)}
                    style={{ display: 'none', cursor: 'pointer', zIndex: 1002, position: 'relative' }}
                >
                    <span className="bar" style={{ display: 'block', width: '25px', height: '3px', background: '#fff', margin: '5px auto', transition: 'all 0.3s' }}></span>
                    <span className="bar" style={{ display: 'block', width: '25px', height: '3px', background: '#fff', margin: '5px auto', transition: 'all 0.3s' }}></span>
                    <span className="bar" style={{ display: 'block', width: '25px', height: '3px', background: '#fff', margin: '5px auto', transition: 'all 0.3s' }}></span>
                </div>
                
                <nav className={menuOpen ? 'active' : ''} style={{ display: 'flex' }}>
                    <ul style={{ display: 'flex', listStyle: 'none', gap: '25px', margin: 0 }}>
                        {links.map(link => {
                            const isHome = link === 'home';
                            
                            const startPress = () => {
                                if (!isHome) return;
                                setIsHolding(true);
                                pressTimer.current = setTimeout(() => {
                                    setIsHolding(false);
                                    navigate('/admin');
                                }, 2000); // 2 second hold
                            };

                            const endPress = () => {
                                setIsHolding(false);
                                if (pressTimer.current) clearTimeout(pressTimer.current);
                            };

                            return (
                                <li key={link}>
                                    <a href={`#${link}`} 
                                       className={isHome && isHolding ? 'holding-nav' : ''}
                                       style={{ 
                                           color: 'var(--neon-cyan)', 
                                           textDecoration: 'none', 
                                           textTransform: 'capitalize', 
                                           fontWeight: 600, 
                                           fontSize: '1.05rem', 
                                           transition: 'all 0.3s ease',
                                           boxShadow: isHome && isHolding ? '0 0 20px #b000ff' : 'none',
                                           borderRadius: '5px',
                                           padding: '5px 10px'
                                       }}
                                       onClick={() => setMenuOpen(false)}
                                       onMouseDown={startPress}
                                       onMouseUp={endPress}
                                       onMouseLeave={endPress}
                                       onTouchStart={startPress}
                                       onTouchEnd={endPress}
                                       onMouseOver={(e) => { e.target.style.color = 'var(--neon-purple)'; e.target.style.textShadow = '0 0 10px rgba(176,0,255,0.6)'; }}
                                       onMouseOut={(e) => { e.target.style.color = 'var(--neon-cyan)'; e.target.style.textShadow = 'none'; }}
                                    >
                                        {link === 'testimonials' ? 'Reviews' : link}
                                    </a>
                                </li>
                            );
                        })}
                    </ul>
                </nav>
            </div>
            
            <style>{`
                @media (max-width: 768px) {
                    .menu-toggle { display: block !important; }
                    .menu-toggle.open .bar:nth-child(1) { transform: translateY(8px) rotate(45deg); }
                    .menu-toggle.open .bar:nth-child(2) { opacity: 0; }
                    .menu-toggle.open .bar:nth-child(3) { transform: translateY(-8px) rotate(-45deg); }
                    nav {
                        position: fixed; top: 0; left: -100%; width: 100%; height: 100lvh;
                        background: rgba(2, 5, 14, 0.98); backdrop-filter: blur(20px);
                        display: flex !important; flex-direction: column; justify-content: center; align-items: center;
                        transition: left 0.4s cubic-bezier(0.77, 0, 0.175, 1);
                        z-index: 1000;
                    }
                    nav.active { left: 0; }
                    nav ul { flex-direction: column !important; align-items: center; gap: 2rem !important; }
                    nav ul li a { font-size: 1.5rem !important; padding: 0.5rem; display: block; }
                }
            `}</style>
        </header>
    );
};

export default Navbar;
