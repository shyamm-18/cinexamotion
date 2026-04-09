import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Admin = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(
        sessionStorage.getItem('adminAuth') === 'true'
    );
    const [password, setPassword] = useState('');
    const [authError, setAuthError] = useState('');
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [status, setStatus] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        if (!isAuthenticated) return;
        fetch('/api/content')
            .then(res => res.json())
            .then(json => {
                setData(json);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, [isAuthenticated]);

    const handleLogin = (e) => {
        e.preventDefault();
        if (password === '9216497682') {
            setIsAuthenticated(true);
            sessionStorage.setItem('adminAuth', 'true');
        } else {
            setAuthError('❌ Incorrect Password. Access Denied.');
        }
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setStatus('Saving...');
        try {
            const res = await fetch('/api/content', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            if (res.ok) {
                setStatus('✅ Content updated successfully!');
                setTimeout(() => setStatus(''), 3000);
            } else {
                setStatus('❌ Error saving content');
            }
        } catch (err) {
            setStatus('❌ Network error');
        }
    };

    if (!isAuthenticated) {
        return (
            <div style={{ 
                height: '100vh', width: '100%', background: '#02050E', 
                display: 'flex', justifyContent: 'center', alignItems: 'center',
                fontFamily: 'Outfit, sans-serif'
            }}>
                <div style={{ 
                    background: 'rgba(255,255,255,0.03)', padding: '40px', 
                    borderRadius: '20px', border: '1px solid rgba(0,240,255,0.2)',
                    textAlign: 'center', maxWidth: '400px', width: '90%'
                }}>
                    <h2 style={{ color: '#fff', marginBottom: '10px' }}>Admin <span style={{ color: '#00f0ff' }}>Access</span></h2>
                    <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', marginBottom: '30px' }}>This area is restricted. Please enter password.</p>
                    
                    <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <input 
                            type="password" 
                            placeholder="Enter Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            style={{ 
                                background: '#0a0d1a', border: '1px solid rgba(255,255,255,0.1)', 
                                color: 'white', padding: '15px', borderRadius: '10px', outline: 'none'
                            }}
                        />
                        {authError && <p style={{ color: '#ff4b4b', margin: 0, fontSize: '0.85rem' }}>{authError}</p>}
                        <button type="submit" style={{ 
                            background: 'linear-gradient(135deg, #b000ff, #00f0ff)', 
                            color: 'white', border: 'none', padding: '15px', 
                            borderRadius: '10px', fontWeight: 'bold', cursor: 'pointer'
                        }}>
                            Login to Dashboard
                        </button>
                    </form>
                    <button onClick={() => navigate('/')} style={{ background: 'transparent', border: 'none', color: 'rgba(255,255,255,0.4)', marginTop: '20px', cursor: 'pointer' }}>Back to Home</button>
                </div>
            </div>
        );
    }

    if (loading) return <div style={{ background: '#02050E', color: 'white', padding: '50px', height: '100vh' }}>Loading Admin Panel...</div>;
    if (!data) return <div style={{ background: '#02050E', color: 'white', padding: '50px', height: '100vh' }}>No data found. Check backend connection.</div>;

    return (
        <div style={{ background: '#02050E', minHeight: '100vh', color: 'white', padding: '40px', fontFamily: 'Outfit, sans-serif' }}>
            <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                    <h1 style={{ fontSize: '2.5rem', margin: 0 }}>Admin <span style={{ color: '#00f0ff' }}>Dashboard</span></h1>
                    <button onClick={() => navigate('/')} style={{ background: 'transparent', border: '1px solid #00f0ff', color: '#00f0ff', padding: '8px 20px', borderRadius: '5px', cursor: 'pointer' }}>View Website</button>
                </div>

                {status && <div style={{ padding: '15px', background: 'rgba(0,240,255,0.1)', borderLeft: '4px solid #00f0ff', marginBottom: '20px' }}>{status}</div>}

                <form onSubmit={handleSave}>
                    {/* Hero Section */}
                    <section style={{ marginBottom: '40px', background: 'rgba(255,255,255,0.05)', padding: '25px', borderRadius: '15px', border: '1px solid rgba(255,255,255,0.1)' }}>
                        <h2 style={{ color: '#b000ff', borderBottom: '1px solid rgba(176,0,255,0.2)', paddingBottom: '10px' }}>Hero Section</h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '15px' }}>
                            <label>Title</label>
                            <input 
                                type="text" 
                                value={data.hero.title} 
                                onChange={e => setData({...data, hero: {...data.hero, title: e.target.value}})}
                                style={{ background: '#0a0d1a', border: '1px solid rgba(255,255,255,0.1)', color: 'white', padding: '12px', borderRadius: '8px' }}
                            />
                            <label>Subtitle</label>
                            <input 
                                type="text" 
                                value={data.hero.subtitle} 
                                onChange={e => setData({...data, hero: {...data.hero, subtitle: e.target.value}})}
                                style={{ background: '#0a0d1a', border: '1px solid rgba(255,255,255,0.1)', color: 'white', padding: '12px', borderRadius: '8px' }}
                            />
                        </div>
                    </section>

                    {/* About Section */}
                    <section style={{ marginBottom: '40px', background: 'rgba(255,255,255,0.05)', padding: '25px', borderRadius: '15px', border: '1px solid rgba(255,255,255,0.1)' }}>
                        <h2 style={{ color: '#b000ff', borderBottom: '1px solid rgba(176,0,255,0.2)', paddingBottom: '10px' }}>About Section</h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '15px' }}>
                            <label>Description</label>
                            <textarea 
                                rows="5"
                                value={data.about.description} 
                                onChange={e => setData({...data, about: {description: e.target.value}})}
                                style={{ background: '#0a0d1a', border: '1px solid rgba(255,255,255,0.1)', color: 'white', padding: '12px', borderRadius: '8px' }}
                            />
                        </div>
                    </section>

                    {/* Pricing (Example of list) */}
                    <section style={{ marginBottom: '40px', background: 'rgba(255,255,255,0.05)', padding: '25px', borderRadius: '15px', border: '1px solid rgba(255,255,255,0.1)' }}>
                        <h2 style={{ color: '#b000ff', borderBottom: '1px solid rgba(176,0,255,0.2)', paddingBottom: '10px' }}>Pricing Plans</h2>
                        {data.pricing.map((p, idx) => (
                            <div key={idx} style={{ padding: '15px', background: 'rgba(255,255,255,0.03)', borderRadius: '10px', marginTop: '15px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                                    <div>
                                        <label>Plan Name</label>
                                        <input 
                                            type="text" 
                                            value={p.plan} 
                                            onChange={e => {
                                                const newPricing = [...data.pricing];
                                                newPricing[idx].plan = e.target.value;
                                                setData({...data, pricing: newPricing});
                                            }}
                                            style={{ width: '100%', background: '#0a0d1a', border: '1px solid rgba(255,255,255,0.1)', color: 'white', padding: '10px', borderRadius: '5px', marginTop: '5px' }}
                                        />
                                    </div>
                                    <div>
                                        <label>Price</label>
                                        <input 
                                            type="text" 
                                            value={p.price} 
                                            onChange={e => {
                                                const newPricing = [...data.pricing];
                                                newPricing[idx].price = e.target.value;
                                                setData({...data, pricing: newPricing});
                                            }}
                                            style={{ width: '100%', background: '#0a0d1a', border: '1px solid rgba(255,255,255,0.1)', color: 'white', padding: '10px', borderRadius: '5px', marginTop: '5px' }}
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </section>

                    <button type="submit" style={{ background: 'linear-gradient(135deg, #b000ff, #00f0ff)', border: 'none', color: 'white', padding: '15px 40px', borderRadius: '30px', fontSize: '1.2rem', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 10px 20px rgba(0,240,255,0.3)', position: 'fixed', bottom: '40px', right: '40px' }}>
                        Save All Changes
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Admin;
