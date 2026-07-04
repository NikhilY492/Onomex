import React, { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <header className="nav">
        <div className="nav-inner">
          <a href="#" className="nav-logo">
            <span className="nav-logo-icon">⬡</span>
            ONOMEX
          </a>
          <nav className="nav-links">
            <a href="#features">Features</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#pricing">Pricing</a>
            <a href="#contact">Contact</a>
          </nav>
          <a href="#pricing" className="btn-primary nav-cta">Get Started</a>
          <button 
            className="nav-hamburger" 
            aria-label="Menu" 
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? '✕' : '☰'}
          </button>
        </div>
      </header>

      <div className={`nav-mobile-overlay ${isOpen ? 'open' : ''}`}>
        <a href="#features" onClick={() => setIsOpen(false)}>Features</a>
        <a href="#how-it-works" onClick={() => setIsOpen(false)}>How It Works</a>
        <a href="#pricing" onClick={() => setIsOpen(false)}>Pricing</a>
        <a href="#contact" onClick={() => setIsOpen(false)}>Contact</a>
        <a href="#pricing" className="btn-primary" onClick={() => setIsOpen(false)}>Get Started</a>
      </div>
    </>
  );
}
