import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Pricing from './components/Pricing';
import ContactCTA from './components/ContactCTA';
import Footer from './components/Footer';
import ForceFieldBackground from './components/ForceFieldBackground';

function App() {
  // SCROLL REVEAL ANIMATION (mimicking the original JS)
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.card, .section-header, .process-step, .stat-block').forEach(el => {
      el.classList.add('reveal-target');
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1, opacity: 0.6 }}>
        <ForceFieldBackground 
          hue={94} 
          saturation={60} 
          spacing={24} 
          density={0.4}
          forceStrength={12}
          magnifierRadius={200}
        />
      </div>
      <Navbar />
      <main>
        <Hero />
        <div className="neon-divider"></div>
        <Features />
        <div className="neon-divider"></div>
        <HowItWorks />
        <div className="neon-divider"></div>
        <Pricing />
        <div className="neon-divider"></div>
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}

export default App;
