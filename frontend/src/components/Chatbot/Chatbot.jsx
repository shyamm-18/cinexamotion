import React, { useState, useEffect, useRef } from 'react';

export default function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { text: "Hello! I am Cinexa, your 3D Portfolio Assistant. How can I help you today?", isBot: true }
    ]);
    const [input, setInput] = useState("");
    const lastMessageRef = useRef(null);

    useEffect(() => {
        if (lastMessageRef.current) {
            lastMessageRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages]);

    const handleSend = (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg = input.trim();
        setMessages([...messages, { text: userMsg, isBot: false }]);
        setInput("");

        // Simple bot logic
        setTimeout(() => {
            let response = "I'm still learning, but I can show you our luxury video edits! Just look at the 3D gallery.";
            if (userMsg.toLowerCase().includes("video")) response = "We specialize in cinematic 4K video editing and 3D visualization.";
            if (userMsg.toLowerCase().includes("pricing")) response = "Check out our pricing section below for premium plans!";
            if (userMsg.toLowerCase().includes("hello")) response = "Hi there! Welcome to Cinexamotion's 3D Experience.";
            
            setMessages(prev => [...prev, { text: response, isBot: true }]);
        }, 800);
    };

    return (
        <div style={{ position: 'fixed', bottom: '30px', right: '30px', zIndex: 1000, fontFamily: '"Outfit", sans-serif' }}>
            {/* Chat Bubble Icon */}
            {!isOpen && (
                <button 
                    onClick={() => setIsOpen(true)}
                    style={{
                        width: '60px', height: '60px', borderRadius: '50%',
                        background: 'linear-gradient(135deg, #ffd700, #ff8c00)',
                        border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        boxShadow: '0 0 20px rgba(255, 215, 0, 0.4)', transition: 'transform 0.3s'
                    }}
                    onMouseOver={e => e.currentTarget.style.transform = 'scale(1.1)'}
                    onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                >
                    <svg width="30" height="30" viewBox="0 0 24 24" fill="white">
                        <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
                    </svg>
                </button>
            )}

            {/* Chat Window */}
            {isOpen && (
                <div className="glass-panel" style={{
                    width: '350px', height: '500px', display: 'flex', flexDirection: 'column',
                    borderRadius: '20px', overflow: 'hidden', boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
                    border: '1px solid rgba(255,215,0,0.3)', backdropFilter: 'blur(15px)', background: 'rgba(2, 5, 14, 0.9)'
                }}>
                    {/* Header */}
                    <div style={{ padding: '20px', background: 'rgba(255, 215, 0, 0.1)', borderBottom: '1px solid rgba(255,215,0,0.2)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#00f0ff', boxShadow: '0 0 10px #00f0ff' }}></div>
                            <span style={{ color: '#ffd700', fontWeight: '800', letterSpacing: '1px' }}>CINEXA AI</span>
                        </div>
                        <button onClick={() => setIsOpen(false)} style={{ background: 'none', border: 'none', color: '#fff', fontSize: '20px', cursor: 'pointer' }}>×</button>
                    </div>

                    {/* Messages Body */}
                    <div style={{ flex: 1, padding: '20px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        {messages.map((m, i) => (
                            <div key={i} ref={i === messages.length - 1 ? lastMessageRef : null} style={{
                                alignSelf: m.isBot ? 'flex-start' : 'flex-end',
                                maxWidth: '80%', padding: '12px 16px', borderRadius: '15px',
                                background: m.isBot ? 'rgba(255,255,255,0.05)' : 'linear-gradient(135deg, #ffd700, #ff8c00)',
                                color: m.isBot ? '#fff' : '#000', fontSize: '0.95rem',
                                border: m.isBot ? '1px solid rgba(255,255,255,0.1)' : 'none',
                                fontWeight: m.isBot ? 'normal' : '600'
                            }}>
                                {m.text}
                            </div>
                        ))}
                    </div>

                    {/* Footer Input */}
                    <form onSubmit={handleSend} style={{ padding: '20px', display: 'flex', gap: '10px' }}>
                        <input 
                            type="text" 
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            placeholder="Ask Cinexa..."
                            style={{
                                flex: 1, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                                borderRadius: '10px', padding: '10px 15px', color: '#fff', outline: 'none'
                            }}
                        />
                        <button type="submit" style={{ borderRadius: '10px', background: '#ffd700', border: 'none', padding: '10px 15px', cursor: 'pointer' }}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="black">
                                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                            </svg>
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
}
