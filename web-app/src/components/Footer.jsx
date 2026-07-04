import React from 'react';

export default function Footer() {
  return (
    <footer className="footer">
    <div className="footer-inner">
      <div className="footer-grid">
        
        <div>
          <a href="#" className="footer-logo">
            <span style={{color: '#6ABF2E', textShadow: '0 0 10px rgba(106,191,46,0.6)'}}>⬡</span>
            ONOMEX
          </a>
          <p className="footer-tagline">Onomex brings autonomous robot delivery to restaurants of every size. Less labor, more wow.</p>
          <div className="social-icons">
            <a href="#" className="social-icon" aria-label="Twitter">𝕏</a>
            <a href="#" className="social-icon" aria-label="LinkedIn">in</a>
            <a href="#" className="social-icon" aria-label="Instagram">◎</a>
            <a href="#" className="social-icon" aria-label="YouTube">▶</a>
          </div>
        </div>
        
        <div>
          <div className="footer-col-title">PRODUCT</div>
          <ul className="footer-links">
            <li><a href="#features">Features</a></li>
            <li><a href="#pricing">Pricing</a></li>
            <li><a href="#contact">Demo</a></li>
            <li><a href="#">Docs</a></li>
          </ul>
        </div>
        
        <div>
          <div className="footer-col-title">COMPANY</div>
          <ul className="footer-links">
            <li><a href="#">About</a></li>
            <li><a href="#contact">Contact</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Careers</a></li>
          </ul>
        </div>
        
        <div>
          <div className="footer-col-title">STAY UPDATED</div>
          <p style={{fontFamily: "'Exo 2', sans-serif", fontSize: '0.8rem', color: '#888', lineHeight: '1.7'}}>Get the latest on autonomous restaurant technology.</p>
          <div className="newsletter-input-group">
            <input type="email" placeholder="YOUR EMAIL" className="form-input" id="newsletter-email" />
            <button className="newsletter-btn" aria-label="Subscribe" id="btn-newsletter">→</button>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span className="footer-copy">© 2025 ONOMEX. ALL RIGHTS RESERVED.</span>
        <span className="footer-copy" style={{color: '#333'}}>Built for the future of dining.</span>
      </div>
    </div>
  </footer>
  );
}
