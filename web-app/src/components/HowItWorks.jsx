import React from 'react';

export default function HowItWorks() {
  return (
    <section className="section-wrapper" id="how-it-works">
      <div className="section-inner">
        <div className="section-header">
          <div className="corner-brackets">
            <span className="corner tl"></span>
            <span className="corner tr"></span>
            <span className="corner bl"></span>
            <span className="corner br"></span>
            <div className="bracket-content">
              <span className="section-label">THE PROCESS</span>
              <h2 className="section-heading">SIX STEPS TO A <span className="highlight">SMARTER RESTAURANT</span></h2>
            </div>
          </div>
        </div>
        <div className="process-track">
          {[
            { step: 1, title: 'Scan QR', desc: 'Customer scans QR code at their table for instant menu access' },
            { step: 2, title: 'Order & Pay', desc: 'Customer browses, orders, and pays directly on their phone' },
            { step: 3, title: 'Kitchen Prep', desc: 'Kitchen receives the order on their dashboard and prepares food' },
            { step: 4, title: 'Load Robot', desc: 'Staff loads robot cabinets and assigns target tables' },
            { step: 5, title: 'Robot Delivers', desc: 'Robot navigates autonomously and unlocks correct cabinet at each table' },
            { step: 6, title: 'Owner Monitors', desc: 'Owner watches live metrics on the mobile dashboard' },
          ].map((item) => (
            <div className="process-step" key={item.step}>
              <div className="process-number">{item.step}</div>
              <div className="process-title">{item.title}</div>
              <div className="process-desc">{item.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
