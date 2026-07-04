import React from 'react';

export default function Hero() {
  return (
    <section className="hero" id="hero" style={{ position: 'relative' }}>
      <div className="hero-inner" style={{ position: 'relative', zIndex: 10 }}>
        
        <div className="hero-text">
          <div className="status-pill">
            <span className="status-dot"></span>
            LIVE — DEPLOYING IN RESTAURANTS
          </div>
          <h1 className="hero-headline">
            AUTONOMOUS<br/>
            <span className="hero-headline-accent">RESTAURANT</span><br/>
            INTELLIGENCE
          </h1>
          <p className="hero-subhead">
            One platform. Zero food runners. Total control over your floor — from QR scan to robot delivery in under 60 seconds.
          </p>
          <div className="hero-cta-group">
            <a href="#contact" className="btn-primary">Request Demo</a>
            <a href="#features" className="btn-secondary">Explore Features ›</a>
          </div>
        </div>
        
        <div className="hero-visual">
          <div className="hero-card">
            <div className="hero-card-label">LIVE FLOOR VIEW</div>
            <svg className="floor-map" viewBox="0 0 340 240" xmlns="http://www.w3.org/2000/svg">
              
              
              <rect x="20" y="20" width="60" height="40" rx="0" fill="#1A1A1A" stroke="rgba(106,191,46,0.25)" strokeWidth="1"/>
              <rect x="100" y="20" width="60" height="40" rx="0" fill="#1A1A1A" stroke="rgba(106,191,46,0.25)" strokeWidth="1"/>
              <rect x="180" y="20" width="60" height="40" rx="0" fill="#1A1A1A" stroke="rgba(106,191,46,0.25)" strokeWidth="1"/>
              <rect x="260" y="20" width="60" height="40" rx="0" fill="#1A1A1A" stroke="rgba(106,191,46,0.25)" strokeWidth="1"/>
              
              <rect x="20" y="90" width="60" height="40" rx="0" fill="#1A1A1A" stroke="rgba(106,191,46,0.25)" strokeWidth="1"/>
              <rect x="100" y="90" width="60" height="40" rx="0" fill="#1A1A1A" stroke="rgba(106,191,46,0.25)" strokeWidth="1"/>
              <rect x="180" y="90" width="60" height="40" rx="0" fill="#3D7A0F" stroke="#6ABF2E" strokeWidth="1.5"/>
              <rect x="260" y="90" width="60" height="40" rx="0" fill="#1A1A1A" stroke="rgba(106,191,46,0.25)" strokeWidth="1"/>
              
              <rect x="20" y="160" width="60" height="40" rx="0" fill="#1A1A1A" stroke="rgba(106,191,46,0.25)" strokeWidth="1"/>
              <rect x="100" y="160" width="60" height="40" rx="0" fill="#1A1A1A" stroke="rgba(106,191,46,0.25)" strokeWidth="1"/>
              <rect x="180" y="160" width="60" height="40" rx="0" fill="#1A1A1A" stroke="rgba(106,191,46,0.25)" strokeWidth="1"/>
              <rect x="260" y="160" width="60" height="40" rx="0" fill="#1A1A1A" stroke="rgba(106,191,46,0.25)" strokeWidth="1"/>
              
              <path d="M 340 110 L 240 110" stroke="#6ABF2E" strokeWidth="2" strokeDasharray="6 4" opacity="0.7"/>
              
              <circle cx="295" cy="110" r="14" fill="#6ABF2E" opacity="0.9">
                <animate attributeName="cx" values="340;210" dur="4s" repeatCount="indefinite" calcMode="linear"/>
              </circle>
              <text x="295" y="115" text-anchor="middle" fill="#0A0A0A" font-family="Orbitron" font-size="9" font-weight="700">
                <animate attributeName="x" values="340;210" dur="4s" repeatCount="indefinite" calcMode="linear"/>
                R
              </text>
              
              <text x="50" y="44" text-anchor="middle" fill="#888" font-family="Exo 2" font-size="8">T1</text>
              <text x="130" y="44" text-anchor="middle" fill="#888" font-family="Exo 2" font-size="8">T2</text>
              <text x="210" y="44" text-anchor="middle" fill="#888" font-family="Exo 2" font-size="8">T3</text>
              <text x="290" y="44" text-anchor="middle" fill="#888" font-family="Exo 2" font-size="8">T4</text>
              <text x="50" y="114" text-anchor="middle" fill="#888" font-family="Exo 2" font-size="8">T5</text>
              <text x="130" y="114" text-anchor="middle" fill="#888" font-family="Exo 2" font-size="8">T6</text>
              <text x="210" y="114" text-anchor="middle" fill="#6ABF2E" font-family="Exo 2" font-size="8" font-weight="700">T7 ◉</text>
              <text x="290" y="114" text-anchor="middle" fill="#888" font-family="Exo 2" font-size="8">T8</text>
            </svg>
            <div className="hero-card-stat">
              <div className="hero-card-stat-num">T7</div>
              <div className="hero-card-stat-label">DELIVERING NOW</div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="hero-stats-bar" style={{ position: 'relative', zIndex: 10 }}>
        <div className="stat-block">
          <span className="stat-number">3×</span>
          <span className="stat-label">Faster Delivery</span>
        </div>
        <div className="neon-divider-v"></div>
        <div className="stat-block">
          <span className="stat-number">0</span>
          <span className="stat-label">Delivery Errors</span>
        </div>
        <div className="neon-divider-v"></div>
        <div className="stat-block">
          <span className="stat-number">100%</span>
          <span className="stat-label">Order Visibility</span>
        </div>
        <div className="neon-divider-v"></div>
        <div className="stat-block">
          <span className="stat-number">&lt;1s</span>
          <span className="stat-label">Status Updates</span>
        </div>
      </div>
    </section>
  );
}
