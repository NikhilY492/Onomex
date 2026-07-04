import React, { useState } from 'react';

export default function ContactCTA() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="cta-section" id="contact">
      <div className="cta-inner">
        <span className="section-label">READY TO DEPLOY</span>
        <h2 className="section-heading">
          MODERNIZE YOUR<br/><span className="highlight">RESTAURANT TODAY</span>
        </h2>
        <p className="cta-subtext">Fill in your details and our team will set up a personalized live demo within 24 hours.</p>
        
        {!submitted ? (
          <form className="cta-form" id="cta-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <input type="text" placeholder="RESTAURANT NAME" className="form-input" required id="input-restaurant" />
              <input type="email" placeholder="EMAIL ADDRESS" className="form-input" required id="input-email" />
            </div>
            <div className="form-row">
              <input type="tel" placeholder="PHONE NUMBER" className="form-input" id="input-phone" />
              <input type="text" placeholder="CITY" className="form-input" id="input-city" />
            </div>
            <button type="submit" className="btn-primary" style={{marginTop: '8px'}} id="btn-submit">
              REQUEST LIVE DEMO →
            </button>
          </form>
        ) : (
          <div className="form-success show" id="form-success">
            <div className="form-success-icon">✓</div>
            <div className="form-success-text">Demo Request Received</div>
            <div className="form-success-sub">Our team will contact you within 24 hours to schedule your live demo.</div>
          </div>
        )}
      </div>
    </section>
  );
}
