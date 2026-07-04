import React, { useState } from 'react';

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <section className="section-wrapper bg-surface" id="pricing">
      <div className="section-inner">
        <div className="section-header">
          <div className="corner-brackets">
            <span className="corner tl"></span>
            <span className="corner tr"></span>
            <span className="corner bl"></span>
            <span className="corner br"></span>
            <div className="bracket-content">
              <span className="section-label">CHOOSE YOUR PLAN</span>
              <h2 className="section-heading">PLANS FOR EVERY <span className="highlight">RESTAURANT</span></h2>
            </div>
          </div>
        </div>

        <div className="pricing-toggle-wrapper">
          <span className={`toggle-label monthly ${!isAnnual ? 'active' : ''}`}>Monthly</span>
          <div className={`toggle-track ${isAnnual ? 'annual' : ''}`} id="pricing-toggle" onClick={() => setIsAnnual(!isAnnual)}>
            <div className="toggle-thumb"></div>
          </div>
          <span className={`toggle-label annual ${isAnnual ? 'active' : ''}`}>Annual <span style={{color: '#6ABF2E', fontSize: '0.55rem'}}>(SAVE 20%)</span></span>
        </div>

        <div className="pricing-grid">
          <div className="glow-wrapper">
            <div className="card pricing-card">
              <div className="pricing-plan-name">STARTER</div>
              <div className="pricing-price"><span className="currency">₹</span>{isAnnual ? "7,999" : "9,999"}</div>
              <div className="pricing-period">per month</div>
              <div className="pricing-divider"></div>
              <ul className="pricing-features">
                <li>1 Robot</li>
                <li>Up to 20 Tables</li>
                <li>Basic Analytics</li>
                <li>Email Support</li>
                <li>QR Ordering System</li>
                <li>Kitchen Dashboard</li>
              </ul>
              <div className="pricing-cta">
                <a href="#contact" className="btn-secondary">Get Started</a>
              </div>
            </div>
          </div>

          <div className="glow-wrapper">
            <div className="card pricing-card featured">
              <div className="pricing-badge">MOST POPULAR</div>
              <div className="pricing-plan-name">PRO</div>
              <div className="pricing-price"><span className="currency">₹</span>{isAnnual ? "15,999" : "19,999"}</div>
              <div className="pricing-period">per month</div>
              <div className="pricing-divider"></div>
              <ul className="pricing-features">
                <li>Up to 3 Robots</li>
                <li>Up to 60 Tables</li>
                <li>Advanced Analytics</li>
                <li>Priority Support</li>
                <li>Multi-Robot Dispatching</li>
                <li>Owner Mobile App</li>
                <li>Fleet Health Monitoring</li>
              </ul>
              <div className="pricing-cta">
                <a href="#contact" className="btn-primary">Get Started</a>
              </div>
            </div>
          </div>

          <div className="glow-wrapper">
            <div className="card pricing-card">
              <div className="pricing-plan-name">ENTERPRISE</div>
              <div className="pricing-price" style={{fontSize: '2.2rem'}}>Custom</div>
              <div className="pricing-period">tailored pricing</div>
              <div className="pricing-divider"></div>
              <ul className="pricing-features">
                <li>Unlimited Robots</li>
                <li>Unlimited Tables</li>
                <li>Full Analytics Suite</li>
                <li>Dedicated Support</li>
                <li>Custom Integrations</li>
                <li>SLA Guarantee</li>
                <li>On-Site Setup</li>
              </ul>
              <div className="pricing-cta">
                <a href="#contact" className="btn-secondary">Contact Sales</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
