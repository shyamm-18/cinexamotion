import React, { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import WhyChooseUs from './components/WhyChooseUs';
import Pricing from './components/Pricing';
import Blog from './components/Blog';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Background3D from './components/Background3D';

function HomePage({ data }) {
    return (
        <>
            <Background3D />
            <Navbar />
            <Hero data={data.hero} />
            <div className="wave-divider" style={{ position: 'relative', zIndex: 10, marginTop: '-5px' }}>
                <svg viewBox="0 0 1440 150" style={{ display: 'block', width: '100%', height: 'auto' }}>
                    <path fill="#02050E" d="M0,96L60,80C120,64,240,32,360,37.3C480,43,600,85,720,90.7C840,96,960,64,1080,53.3C1200,43,1320,53,1380,58.7L1440,64V150H0Z"></path>
                </svg>
            </div>
            <About data={data.about} />
            <Services data={data.services} />
            <Portfolio data={data.portfolio} />
            <WhyChooseUs data={data.stats} />
            <Pricing data={data.pricing} />
            <Blog data={data.blog} />
            <Reviews />
            <Contact data={data.contact} />
        </>
    );
}

import Admin from './components/Admin';

function App() {
  const [data, setData] = useState(null);
  const location = useLocation();

  useEffect(() => {
    fetch('/api/content')
      .then((res) => res.json())
      .then((json) => {
        setData(json);
      })
      .catch((err) => {
        console.error("Failed to load backend data, falling back to data.json", err);
        // Fallback to static data if backend is down
        fetch('/data.json')
          .then(res => res.json())
          .then(setData);
      });
  }, []);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  if (!data) return null;

  return (
    <Routes>
      <Route path="/" element={<HomePage data={data} />} />
      <Route path="/admin" element={<Admin />} />
    </Routes>
  );
}


export default App;
