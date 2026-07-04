import React from 'react';

export default function Features() {
  return (
    <>
      <section className="section-wrapper" id="features">
      <div className="section-inner">
        <div className="section-header">
          <div className="corner-brackets">
            <span className="corner tl"></span>
            <span className="corner tr"></span>
            <span className="corner bl"></span>
            <span className="corner br"></span>
            <div className="bracket-content">
              <span className="section-label">01 / DINER EXPERIENCE</span>
              <h2 className="section-heading">FRICTIONLESS <span className="highlight">ORDERING</span></h2>
            </div>
          </div>
        </div>
        <div className="features-grid-2col">
          
          <div className="glow-wrapper">
            <div className="card card-lead">
              <div>
                <div className="feature-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6ABF2E" strokeWidth="1.5">
                    <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="3" height="3"/><rect x="19" y="14" width="2" height="2"/><rect x="14" y="19" width="2" height="2"/><rect x="19" y="19" width="2" height="2"/>
                  </svg>
                </div>
                <div className="card-title">Zero-App QR Ordering</div>
                <div className="card-body">Customers scan, see the full menu, order, and pay — without downloading anything. One scan is all it takes to access the full experience.</div>
              </div>
              <div className="order-timeline">
                <div className="timeline-step completed">Order Received</div>
                <div className="timeline-step completed">Preparing</div>
                <div className="timeline-step completed">Ready</div>
                <div className="timeline-step active">Assigned to Robot</div>
                <div className="timeline-step">Delivering</div>
                <div className="timeline-step">Delivered</div>
              </div>
            </div>
          </div>
          
          <div className="features-mini-grid">
            <div className="glow-wrapper">
              <div className="card card-mini">
                <div className="feature-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6ABF2E" strokeWidth="1.5">
                    <rect x="2" y="3" width="20" height="14" rx="0"/><path d="M8 21h8"/><path d="M12 17v4"/>
                  </svg>
                </div>
                <div className="card-title">Visual Menu</div>
                <div className="card-body">Category pills, rich imagery, and glow hero banners create an immersive browsing experience.</div>
              </div>
            </div>
            <div className="glow-wrapper">
              <div className="card card-mini">
                <div className="feature-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6ABF2E" strokeWidth="1.5">
                    <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                  </svg>
                </div>
                <div className="card-title">Live Cart</div>
                <div className="card-body">Floating cart pill with bottom-sheet checkout for a seamless ordering flow.</div>
              </div>
            </div>
            <div className="glow-wrapper">
              <div className="card card-mini">
                <div className="feature-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6ABF2E" strokeWidth="1.5">
                    <rect x="1" y="4" width="22" height="16" rx="0"/><path d="M1 10h22"/><path d="M6 16h4"/>
                  </svg>
                </div>
                <div className="card-title">Multi-Payment</div>
                <div className="card-body">Card, UPI, Cash — orders are generated immediately on payment confirmation.</div>
              </div>
            </div>
            <div className="glow-wrapper">
              <div className="card card-mini">
                <div className="feature-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6ABF2E" strokeWidth="1.5">
                    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                  </svg>
                </div>
                <div className="card-title">Real-Time Tracking</div>
                <div className="card-body">UberEats-style WebSocket timeline with 6 live stages from order to delivery.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>\n<div className="neon-divider"></div>\n
    <section className="section-wrapper bg-surface">
      <div className="section-inner">
        <div className="section-header">
          <div className="corner-brackets">
            <span className="corner tl"></span>
            <span className="corner tr"></span>
            <span className="corner bl"></span>
            <span className="corner br"></span>
            <div className="bracket-content">
              <span className="section-label">02 / KITCHEN OPERATIONS</span>
              <h2 className="section-heading">TOTAL KITCHEN <span className="highlight">CONTROL</span></h2>
            </div>
          </div>
        </div>
        <div className="features-grid-3col">
          
          <div className="glow-wrapper">
            <div className="card">
              <div className="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6ABF2E" strokeWidth="1.5">
                  <rect x="3" y="3" width="18" height="18" rx="0"/><path d="M3 9h18"/><path d="M9 21V9"/>
                </svg>
              </div>
              <div className="card-title">Live Order Board</div>
              <div className="card-body">One-tap status updates and real-time order management. Every order visible, every status actionable — zero guesswork.</div>
            </div>
          </div>
          
          <div className="glow-wrapper">
            <div className="card">
              <div className="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6ABF2E" strokeWidth="1.5">
                  <rect x="4" y="4" width="16" height="12" rx="0"/><path d="M8 20h8"/><path d="M12 16v4"/><circle cx="8" cy="9" r="1"/><circle cx="16" cy="9" r="1"/><path d="M9 13h6"/>
                </svg>
              </div>
              <div className="card-title">Robot Dispatching</div>
              <div className="card-body">Fleet visibility with multi-order batching — load up to 3 tables per trip. Maximum efficiency, minimum trips.</div>
              
              <div className="cabinet-visual">
                <div className="cabinet occupied" data-table="T3">
                  <span className="cab-label">C1</span>
                  <span className="cab-table">TABLE 3</span>
                </div>
                <div className="cabinet occupied" data-table="T7">
                  <span className="cab-label">C2</span>
                  <span className="cab-table">TABLE 7</span>
                </div>
                <div className="cabinet empty">
                  <span className="cab-label">C3</span>
                  <span className="cab-table">EMPTY</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="glow-wrapper">
            <div className="card">
              <div className="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6ABF2E" strokeWidth="1.5">
                  <rect x="3" y="11" width="18" height="11" rx="0"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/><circle cx="12" cy="16" r="1"/>
                </svg>
              </div>
              <div className="card-title">Cabinet Allocation</div>
              <div className="card-body">3 locked cabinets (C1/C2/C3) per robot with error-prevention rules. Wrong cabinet? The system won't allow it.</div>
            </div>
          </div>
        </div>
      </div>
    </section>\n<div className="neon-divider"></div>\n
    <section className="section-wrapper">
      <div className="section-inner">
        <div className="section-header">
          <div className="corner-brackets">
            <span className="corner tl"></span>
            <span className="corner tr"></span>
            <span className="corner bl"></span>
            <span className="corner br"></span>
            <div className="bracket-content">
              <span className="section-label">03 / AUTONOMOUS DELIVERY</span>
              <h2 className="section-heading">ROBOTS THAT <span className="highlight">THINK</span></h2>
            </div>
          </div>
        </div>
        <div className="robot-section-grid">
          
          <div className="robot-journey-card">
            <div className="robot-journey-label">ROBOT JOURNEY — MULTI-TABLE DELIVERY</div>
            <svg viewBox="0 0 480 280" xmlns="http://www.w3.org/2000/svg" style={{width: '100%', height: 'auto'}}>
              
              <defs>
                <pattern id="robotGrid" width="30" height="30" patternUnits="userSpaceOnUse">
                  <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(106,191,46,0.06)" strokeWidth="0.5"/>
                </pattern>
              </defs>
              <rect width="480" height="280" fill="#111" />
              <rect width="480" height="280" fill="url(#robotGrid)" />

              
              <rect x="20" y="110" width="70" height="60" fill="#1A1A1A" stroke="rgba(106,191,46,0.4)" strokeWidth="1.5"/>
              <text x="55" y="136" text-anchor="middle" fill="#6ABF2E" font-family="Orbitron" font-size="7" font-weight="700">KITCHEN</text>
              <text x="55" y="152" text-anchor="middle" fill="#888" font-family="Exo 2" font-size="6">BASE</text>

              
              <rect x="160" y="30" width="60" height="40" fill="#1A1A1A" stroke="rgba(106,191,46,0.3)" strokeWidth="1"/>
              <text x="190" y="54" text-anchor="middle" fill="#6ABF2E" font-family="Exo 2" font-size="8" font-weight="700">TABLE A</text>
              <text x="190" y="24" text-anchor="middle" fill="#888" font-family="Orbitron" font-size="8" id="lockA">🔒</text>

              
              <rect x="290" y="120" width="60" height="40" fill="#1A1A1A" stroke="rgba(106,191,46,0.3)" strokeWidth="1"/>
              <text x="320" y="144" text-anchor="middle" fill="#6ABF2E" font-family="Exo 2" font-size="8" font-weight="700">TABLE B</text>
              <text x="320" y="114" text-anchor="middle" fill="#888" font-family="Orbitron" font-size="8" id="lockB">🔒</text>

              
              <rect x="190" y="210" width="60" height="40" fill="#1A1A1A" stroke="rgba(106,191,46,0.3)" strokeWidth="1"/>
              <text x="220" y="234" text-anchor="middle" fill="#6ABF2E" font-family="Exo 2" font-size="8" font-weight="700">TABLE C</text>
              <text x="220" y="204" text-anchor="middle" fill="#888" font-family="Orbitron" font-size="8" id="lockC">🔒</text>

              
              <path id="robotPath" d="M 55,140 L 190,50 L 320,140 L 220,230 L 55,140" fill="none" stroke="#6ABF2E" strokeWidth="1.5" strokeDasharray="6 4" opacity="0.5"/>

              
              <circle r="12" fill="#6ABF2E" opacity="0.9">
                <animateMotion dur="8s" repeatCount="indefinite" calcMode="linear">
                  <mpath href="#robotPath"/>
                </animateMotion>
              </circle>
              <text text-anchor="middle" fill="#0A0A0A" font-family="Orbitron" font-size="8" font-weight="700" dy="3">
                <animateMotion dur="8s" repeatCount="indefinite" calcMode="linear">
                  <mpath href="#robotPath"/>
                </animateMotion>
                R
              </text>
            </svg>
          </div>
          
          <div className="robot-stacked-cards">
            <div className="glow-wrapper">
              <div className="card">
                <div className="feature-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6ABF2E" strokeWidth="1.5">
                    <rect x="3" y="11" width="18" height="11" rx="0"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/><circle cx="12" cy="16" r="1"/>
                  </svg>
                </div>
                <div className="card-title">Table-Targeted Unlocking</div>
                <div className="card-body">Only the correct cabinet opens at each table. The robot verifies table proximity before unlocking — precision delivery, zero mix-ups.</div>
              </div>
            </div>
            <div className="glow-wrapper">
              <div className="card">
                <div className="feature-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6ABF2E" strokeWidth="1.5">
                    <polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>
                  </svg>
                </div>
                <div className="card-title">Auto-Return Logic</div>
                <div className="card-body">Robot self-navigates back to kitchen when all deliveries are done. No manual recall, no wasted time — fully autonomous round-trips.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>\n<div className="neon-divider"></div>\n
    <section className="section-wrapper bg-surface">
      <div className="section-inner">
        <div className="section-header">
          <div className="corner-brackets">
            <span className="corner tl"></span>
            <span className="corner tr"></span>
            <span className="corner bl"></span>
            <span className="corner br"></span>
            <div className="bracket-content">
              <span className="section-label">04 / BUSINESS INTELLIGENCE</span>
              <h2 className="section-heading">YOUR RESTAURANT <span className="highlight">AT A GLANCE</span></h2>
            </div>
          </div>
        </div>
        <div className="features-grid-3col">
          
          <div className="glow-wrapper">
            <div className="card">
              <div className="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6ABF2E" strokeWidth="1.5">
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                </svg>
              </div>
              <div className="card-title">Live KPIs</div>
              <div className="card-body">Orders today, revenue today, deliveries completed — all updating in real-time on your dashboard.</div>
              <div className="kpi-row">
                <div className="kpi-item">
                  <div className="stat-number">247</div>
                  <div className="stat-label">Orders Today</div>
                </div>
                <div className="kpi-item">
                  <div className="stat-number">₹84K</div>
                  <div className="stat-label">Revenue</div>
                </div>
                <div className="kpi-item">
                  <div className="stat-number">241</div>
                  <div className="stat-label">Robot Deliveries</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="glow-wrapper">
            <div className="card">
              <div className="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6ABF2E" strokeWidth="1.5">
                  <rect x="6" y="3" width="12" height="18" rx="0"/><path d="M10 3v2h4V3"/><path d="M10 17h4"/>
                </svg>
              </div>
              <div className="card-title">Fleet Health</div>
              <div className="card-body">Battery percentage, cabinet occupancy per robot — monitor your entire fleet health in real-time from anywhere.</div>
            </div>
          </div>
          
          <div className="glow-wrapper">
            <div className="card">
              <div className="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6ABF2E" strokeWidth="1.5">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              </div>
              <div className="card-title">Secure Access</div>
              <div className="card-body">JWT role-based authentication ensures owner-only access to sensitive data. Staff, kitchen, owner — each sees only what they need.</div>
            </div>
          </div>
        </div>
      </div>
    </section>\n<div className="neon-divider"></div>\n
    </>
  );
}
