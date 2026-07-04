# ONOMEX — Frontend Build Specification
**Version 1.0 | Autonomous Robot Food Delivery Platform**
*Prepared for AI Agent Execution — Zero Ambiguity Document*

---

## 0. PROJECT OVERVIEW

**Company:** Onomex (product name internally: Thambi / Cuboic)
**Product:** Full-stack autonomous restaurant management system — QR ordering + robot delivery
**Website Goal:** Marketing/sales page where restaurant owners discover the product, see all features, and place an order / book a demo
**Tech Stack:** Plain HTML5 + CSS3 + Vanilla JS (no frameworks, maximum portability for AI agents)
**Single file output:** `index.html` — all CSS in `<style>`, all JS in `<script>` at bottom

---

## 1. DESIGN TOKENS — SINGLE SOURCE OF TRUTH

All values defined here. Agent must use ONLY these values. No improvisation.

### 1.1 Color Palette

```
--color-base:         #0A0A0A    /* Page background */
--color-surface:      #111111    /* Nav background, elevated containers */
--color-card-bg:      #1A1A1A    /* Card backgrounds */
--color-primary:      #6ABF2E    /* Neon green — CTAs, highlights, accents */
--color-dark-green:   #3D7A0F    /* Dark green — secondary buttons, borders */
--color-text:         #FFFFFF    /* Primary text */
--color-muted:        #888888    /* Secondary text, labels */
--color-border:       rgba(106, 191, 46, 0.2)  /* Subtle green borders */
--color-border-hot:   rgba(106, 191, 46, 0.6)  /* Hovered borders */
--color-glow:         rgba(106, 191, 46, 0.15) /* Ambient glow on cards */
--color-glow-hot:     rgba(106, 191, 46, 0.35) /* Strong glow on hover */
```

### 1.2 Typography

```
Font Stack (import from Google Fonts):
  Display/Headings: 'Rajdhani', sans-serif  (weights: 500, 600, 700)
  Body/UI:          'Exo 2', sans-serif     (weights: 300, 400, 500)
  Accent/Label:     'Orbitron', sans-serif  (weight: 400, 700)
```

**Import tag (paste at top of `<head>`):**
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Exo+2:wght@300;400;500&family=Orbitron:wght@400;700&display=swap" rel="stylesheet">
```

**Type Scale:**
```
--text-hero:    clamp(3.5rem, 9vw, 7.5rem)   /* Hero headline */
--text-h2:      clamp(2rem, 5vw, 3.5rem)      /* Section headings */
--text-h3:      clamp(1.25rem, 2.5vw, 1.75rem) /* Card titles */
--text-body:    1rem                           /* Body copy */
--text-small:   0.875rem                       /* Captions, metadata */
--text-label:   0.7rem                         /* Tags, badges, ALL CAPS labels */
```

**Letter Spacing Rules:**
```
All Orbitron text:              letter-spacing: 0.25em
All uppercase labels:           letter-spacing: 0.3em
Hero headline (Rajdhani):       letter-spacing: -0.02em
Section headings (Rajdhani):    letter-spacing: 0.05em
Body (Exo 2):                   letter-spacing: 0.01em
```

### 1.3 Geometry — Angular/Octagonal Design Language

The signature element of this site is **hard-clipped angles instead of border-radius**. Every card, button, and container uses `clip-path` polygon cuts at corners instead of rounded corners.

```css
/* Standard card clip — 12px cuts on top-right and bottom-left */
--clip-card: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px));

/* Button clip — tighter 8px cuts */
--clip-btn: polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px));

/* Large hero card — 20px cuts */
--clip-hero: polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px));
```

### 1.4 Spacing Scale

```
--space-xs:   4px
--space-sm:   8px
--space-md:   16px
--space-lg:   24px
--space-xl:   48px
--space-2xl:  80px
--space-3xl:  120px
```

### 1.5 Shadows & Glows

```css
/* Card ambient glow */
--shadow-card:      0 0 40px rgba(106, 191, 46, 0.08), 0 2px 20px rgba(0,0,0,0.5);
/* Card hover glow */
--shadow-card-hot:  0 0 60px rgba(106, 191, 46, 0.25), 0 4px 30px rgba(0,0,0,0.6);
/* Button glow */
--shadow-btn:       0 0 20px rgba(106, 191, 46, 0.4);
/* Text glow on primary color */
--shadow-text:      0 0 20px rgba(106, 191, 46, 0.6);
/* Page central ambient */
--shadow-ambient:   0 0 200px rgba(106, 191, 46, 0.05) at 50% 30%;
```

### 1.6 Animation Timing

```
--ease-default:  cubic-bezier(0.4, 0, 0.2, 1)
--ease-out:      cubic-bezier(0, 0, 0.2, 1)
--ease-snap:     cubic-bezier(0.34, 1.56, 0.64, 1)   /* slight overshoot */
--dur-fast:      150ms
--dur-normal:    300ms
--dur-slow:      600ms
```

---

## 2. GLOBAL RULES

```css
/* MANDATORY BASE RESET — Agent must include this exactly */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

body {
  background-color: #0A0A0A;
  color: #FFFFFF;
  font-family: 'Exo 2', sans-serif;
  font-weight: 300;
  line-height: 1.6;
  overflow-x: hidden;
}

/* Background grid texture — subtle angular grid lines */
body::before {
  content: '';
  position: fixed;
  inset: 0;
  background-image:
    linear-gradient(rgba(106,191,46,0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(106,191,46,0.03) 1px, transparent 1px);
  background-size: 60px 60px;
  pointer-events: none;
  z-index: 0;
}

/* Ambient green radial glow at top-center of page */
body::after {
  content: '';
  position: fixed;
  top: -200px;
  left: 50%;
  transform: translateX(-50%);
  width: 800px;
  height: 600px;
  background: radial-gradient(ellipse, rgba(106,191,46,0.08) 0%, transparent 70%);
  pointer-events: none;
  z-index: 0;
}

/* All content above pseudo-elements */
header, main, section, footer { position: relative; z-index: 1; }

/* Scroll behavior */
html { scroll-behavior: smooth; }

/* Selection color */
::selection { background: rgba(106,191,46,0.3); color: #fff; }
```

---

## 3. COMPONENT LIBRARY

Every reusable component defined here. Agent uses these as building blocks.

### 3.1 The Clip-Card

```css
.card {
  background: #1A1A1A;
  clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px));
  border: 1px solid rgba(106, 191, 46, 0.15);
  padding: 24px;
  transition: border-color 300ms cubic-bezier(0.4,0,0.2,1),
              box-shadow 300ms cubic-bezier(0.4,0,0.2,1);
  box-shadow: 0 0 40px rgba(106, 191, 46, 0.06);
}

.card:hover {
  border-color: rgba(106, 191, 46, 0.5);
  box-shadow: 0 0 60px rgba(106, 191, 46, 0.2);
}
```

### 3.2 Buttons

**Primary CTA Button:**
```css
.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 32px;
  background: #6ABF2E;
  color: #0A0A0A;
  font-family: 'Orbitron', sans-serif;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  text-decoration: none;
  clip-path: polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px));
  border: none;
  cursor: pointer;
  transition: all 200ms cubic-bezier(0.4,0,0.2,1);
  box-shadow: 0 0 20px rgba(106,191,46,0.3);
}

.btn-primary:hover {
  background: #7ed93a;
  box-shadow: 0 0 40px rgba(106,191,46,0.6);
  transform: translateY(-1px);
}
```

**Secondary (Ghost) Button:**
```css
.btn-secondary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 13px 30px;
  background: transparent;
  color: #6ABF2E;
  font-family: 'Orbitron', sans-serif;
  font-size: 0.75rem;
  font-weight: 400;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  text-decoration: none;
  clip-path: polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px));
  border: 1px solid rgba(106,191,46,0.5);
  cursor: pointer;
  transition: all 200ms cubic-bezier(0.4,0,0.2,1);
}

.btn-secondary:hover {
  background: rgba(106,191,46,0.08);
  border-color: #6ABF2E;
  box-shadow: 0 0 20px rgba(106,191,46,0.2);
}
```

### 3.3 Section Label / Eyebrow Tag

```css
.section-label {
  font-family: 'Orbitron', sans-serif;
  font-size: 0.65rem;
  font-weight: 400;
  letter-spacing: 0.35em;
  text-transform: uppercase;
  color: #6ABF2E;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
}

/* The line before the label */
.section-label::before {
  content: '';
  display: block;
  width: 24px;
  height: 1px;
  background: #6ABF2E;
  box-shadow: 0 0 6px rgba(106,191,46,0.8);
}
```

### 3.4 Section Heading

```css
.section-heading {
  font-family: 'Rajdhani', sans-serif;
  font-size: clamp(2rem, 5vw, 3.5rem);
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: #FFFFFF;
  line-height: 1.1;
}

/* Highlighted word within heading */
.section-heading .highlight {
  color: #6ABF2E;
  text-shadow: 0 0 20px rgba(106,191,46,0.5);
}
```

### 3.5 Neon Divider

```css
.neon-divider {
  width: 100%;
  height: 1px;
  background: linear-gradient(90deg, transparent 0%, rgba(106,191,46,0.4) 30%, rgba(106,191,46,0.8) 50%, rgba(106,191,46,0.4) 70%, transparent 100%);
  box-shadow: 0 0 8px rgba(106,191,46,0.3);
  margin: 0;
}
```

### 3.6 Status Badge (Live Pill)

```css
.status-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  background: rgba(106,191,46,0.08);
  border: 1px solid rgba(106,191,46,0.3);
  clip-path: polygon(6px 0, 100% 0, calc(100% - 6px) 100%, 0 100%);
  font-family: 'Orbitron', sans-serif;
  font-size: 0.6rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
}

.status-dot {
  width: 6px;
  height: 6px;
  background: #6ABF2E;
  border-radius: 50%;
  box-shadow: 0 0 6px #6ABF2E;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.5; transform: scale(0.8); }
}
```

### 3.7 Stat Block

```css
.stat-block {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.stat-number {
  font-family: 'Rajdhani', sans-serif;
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 700;
  color: #6ABF2E;
  line-height: 1;
  text-shadow: 0 0 20px rgba(106,191,46,0.4);
}

.stat-label {
  font-family: 'Orbitron', sans-serif;
  font-size: 0.6rem;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: #888888;
}
```

### 3.8 Feature Icon Container

```css
.feature-icon {
  width: 52px;
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(106,191,46,0.08);
  border: 1px solid rgba(106,191,46,0.2);
  clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px));
  color: #6ABF2E;
  font-size: 1.25rem;
  transition: all 300ms cubic-bezier(0.4,0,0.2,1);
  flex-shrink: 0;
}

.card:hover .feature-icon {
  background: rgba(106,191,46,0.15);
  box-shadow: 0 0 20px rgba(106,191,46,0.3);
  transform: scale(1.05);
}
```

---

## 4. LAYOUT — SECTION BY SECTION

Page structure (top to bottom):

```
1. NAV BAR
2. HERO SECTION
3. SOCIAL PROOF / STATS BAR
4. FEATURES: CUSTOMER EXPERIENCE
5. FEATURES: STAFF DASHBOARD
6. FEATURES: ROBOT DELIVERY
7. FEATURES: OWNER APP
8. HOW IT WORKS (PROCESS TIMELINE)
9. PRICING
10. CTA SECTION
11. FOOTER
```

---

### SECTION 1 — NAV BAR

**HTML structure:**
```html
<header class="nav">
  <div class="nav-inner">
    <!-- Logo -->
    <a href="#" class="nav-logo">
      <span class="nav-logo-icon">⬡</span>
      ONOMEX
    </a>
    <!-- Links -->
    <nav class="nav-links">
      <a href="#features">Features</a>
      <a href="#how-it-works">How It Works</a>
      <a href="#pricing">Pricing</a>
      <a href="#contact">Contact</a>
    </nav>
    <!-- CTA -->
    <a href="#pricing" class="btn-primary nav-cta">Get Started</a>
    <!-- Mobile hamburger (hidden on desktop) -->
    <button class="nav-hamburger" aria-label="Menu">&#9776;</button>
  </div>
</header>
```

**CSS Rules:**
```css
.nav {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 100;
  background: rgba(10, 10, 10, 0.85);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(106,191,46,0.15);
  height: 64px;
}

.nav-inner {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 32px;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.nav-logo {
  font-family: 'Orbitron', sans-serif;
  font-size: 1.1rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  color: #FFFFFF;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 10px;
}

.nav-logo-icon {
  color: #6ABF2E;
  font-size: 1.4rem;
  text-shadow: 0 0 10px rgba(106,191,46,0.6);
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 36px;
}

.nav-links a {
  font-family: 'Exo 2', sans-serif;
  font-size: 0.8rem;
  font-weight: 400;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: #888888;
  text-decoration: none;
  transition: color 200ms;
}

.nav-links a:hover { color: #6ABF2E; }

.nav-cta { padding: 10px 24px; font-size: 0.65rem; }

/* Mobile: hide links above hamburger breakpoint */
@media (max-width: 768px) {
  .nav-links { display: none; }
  .nav-cta { display: none; }
  .nav-hamburger { display: block; background: none; border: none; color: #fff; font-size: 1.5rem; cursor: pointer; }
}
@media (min-width: 769px) { .nav-hamburger { display: none; } }
```

---

### SECTION 2 — HERO

**Layout (ASCII wireframe):**
```
┌─────────────────────────────────────────────────────────────┐
│  [STATUS PILL: LIVE — Now Serving Restaurants]              │
│                                                             │
│  AUTONOMOUS                                                 │
│  RESTAURANT                      [ROBOT IMAGE CARD]        │
│  INTELLIGENCE                                               │
│                                  [floating stat card]      │
│  One platform. Zero runners.                                │
│  Total control.                                             │
│                                                             │
│  [GET A DEMO]  [EXPLORE FEATURES ›]                         │
│                                                             │
│  [stat: 3x faster] [stat: 0 errors] [stat: 100% trackable] │
└─────────────────────────────────────────────────────────────┘
```

**Key Rules:**
- Background: #0A0A0A with the global grid overlay
- Hero is `min-height: 100vh`, `padding-top: 64px` (nav height)
- Layout: CSS Grid, `grid-template-columns: 1fr 1fr` on desktop, stacked on mobile
- Left col: text content
- Right col: interactive image mock (a dark card with a robot/delivery illustration placeholder — a large angular card with a subtle green-framed interior showing a stylized top-down restaurant floor plan or robot graphic)

**HTML structure:**
```html
<section class="hero" id="hero">
  <div class="hero-inner">
    <!-- Left: text -->
    <div class="hero-text">
      <div class="status-pill">
        <span class="status-dot"></span>
        LIVE — Now Serving Restaurants
      </div>
      <h1 class="hero-headline">
        AUTONOMOUS<br>
        <span class="hero-headline-accent">RESTAURANT</span><br>
        INTELLIGENCE
      </h1>
      <p class="hero-subhead">
        One platform. Zero food runners. Total control over your floor — from QR order to robot delivery, in under 60 seconds.
      </p>
      <div class="hero-cta-group">
        <a href="#contact" class="btn-primary">Get a Demo</a>
        <a href="#features" class="btn-secondary">Explore Features ›</a>
      </div>
    </div>
    <!-- Right: visual card -->
    <div class="hero-visual">
      <div class="hero-card">
        <!-- Angular frame inner content -->
        <div class="hero-card-label">LIVE FLOOR VIEW</div>
        <!-- Floor map SVG: top-down view of tables with robot path indicator -->
        <!-- Agent: render an SVG floor plan here — 4x3 grid of rectangles representing tables,
             a dotted path line from top to table, and a green robot icon (circle with 'R') moving along it -->
        <svg class="floor-map" viewBox="0 0 340 240" xmlns="http://www.w3.org/2000/svg">
          <!-- Grid of tables -->
          <!-- Row 1 -->
          <rect x="20" y="20" width="60" height="40" rx="0" fill="#1A1A1A" stroke="rgba(106,191,46,0.25)" stroke-width="1"/>
          <rect x="100" y="20" width="60" height="40" rx="0" fill="#1A1A1A" stroke="rgba(106,191,46,0.25)" stroke-width="1"/>
          <rect x="180" y="20" width="60" height="40" rx="0" fill="#1A1A1A" stroke="rgba(106,191,46,0.25)" stroke-width="1"/>
          <rect x="260" y="20" width="60" height="40" rx="0" fill="#1A1A1A" stroke="rgba(106,191,46,0.25)" stroke-width="1"/>
          <!-- Row 2 -->
          <rect x="20" y="90" width="60" height="40" rx="0" fill="#1A1A1A" stroke="rgba(106,191,46,0.25)" stroke-width="1"/>
          <rect x="100" y="90" width="60" height="40" rx="0" fill="#1A1A1A" stroke="rgba(106,191,46,0.25)" stroke-width="1"/>
          <rect x="180" y="90" width="60" height="40" rx="0" fill="#3D7A0F" stroke="#6ABF2E" stroke-width="1.5"/>
          <!-- ACTIVE delivery table - highlighted -->
          <rect x="260" y="90" width="60" height="40" rx="0" fill="#1A1A1A" stroke="rgba(106,191,46,0.25)" stroke-width="1"/>
          <!-- Row 3 -->
          <rect x="20" y="160" width="60" height="40" rx="0" fill="#1A1A1A" stroke="rgba(106,191,46,0.25)" stroke-width="1"/>
          <rect x="100" y="160" width="60" height="40" rx="0" fill="#1A1A1A" stroke="rgba(106,191,46,0.25)" stroke-width="1"/>
          <rect x="180" y="160" width="60" height="40" rx="0" fill="#1A1A1A" stroke="rgba(106,191,46,0.25)" stroke-width="1"/>
          <rect x="260" y="160" width="60" height="40" rx="0" fill="#1A1A1A" stroke="rgba(106,191,46,0.25)" stroke-width="1"/>
          <!-- Dotted robot path -->
          <path d="M 340 110 L 240 110" stroke="#6ABF2E" stroke-width="2" stroke-dasharray="6 4" opacity="0.7"/>
          <!-- Robot (green circle with R) -->
          <circle cx="295" cy="110" r="14" fill="#6ABF2E" opacity="0.9">
            <animate attributeName="cx" values="340;210" dur="4s" repeatCount="indefinite" calcMode="linear"/>
          </circle>
          <text x="295" y="115" text-anchor="middle" fill="#0A0A0A" font-family="Orbitron" font-size="9" font-weight="700">
            <animate attributeName="x" values="340;210" dur="4s" repeatCount="indefinite" calcMode="linear"/>
            R
          </text>
          <!-- Table labels -->
          <text x="50" y="44" text-anchor="middle" fill="#888" font-family="Exo 2" font-size="8">T1</text>
          <text x="130" y="44" text-anchor="middle" fill="#888" font-family="Exo 2" font-size="8">T2</text>
          <text x="210" y="44" text-anchor="middle" fill="#888" font-family="Exo 2" font-size="8">T3</text>
          <text x="290" y="44" text-anchor="middle" fill="#888" font-family="Exo 2" font-size="8">T4</text>
          <text x="50" y="114" text-anchor="middle" fill="#888" font-family="Exo 2" font-size="8">T5</text>
          <text x="130" y="114" text-anchor="middle" fill="#888" font-family="Exo 2" font-size="8">T6</text>
          <text x="210" y="114" text-anchor="middle" fill="#6ABF2E" font-family="Exo 2" font-size="8" font-weight="700">T7 ◉</text>
          <text x="290" y="114" text-anchor="middle" fill="#888" font-family="Exo 2" font-size="8">T8</text>
        </svg>
        <!-- Floating mini-stat on card -->
        <div class="hero-card-stat">
          <div class="hero-card-stat-num">T7</div>
          <div class="hero-card-stat-label">DELIVERING NOW</div>
        </div>
      </div>
    </div>
  </div>
  <!-- Bottom stat bar -->
  <div class="hero-stats-bar">
    <div class="stat-block">
      <span class="stat-number">3×</span>
      <span class="stat-label">Faster Delivery</span>
    </div>
    <div class="neon-divider-v"></div>
    <div class="stat-block">
      <span class="stat-number">0</span>
      <span class="stat-label">Delivery Errors</span>
    </div>
    <div class="neon-divider-v"></div>
    <div class="stat-block">
      <span class="stat-number">100%</span>
      <span class="stat-label">Order Visibility</span>
    </div>
    <div class="neon-divider-v"></div>
    <div class="stat-block">
      <span class="stat-number">&lt;1s</span>
      <span class="stat-label">Status Updates</span>
    </div>
  </div>
</section>
```

**Additional Hero CSS:**
```css
.hero {
  min-height: 100vh;
  padding-top: 64px;
  display: flex;
  flex-direction: column;
}

.hero-inner {
  flex: 1;
  max-width: 1280px;
  margin: 0 auto;
  padding: 80px 32px 40px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 64px;
  align-items: center;
}

.hero-text { display: flex; flex-direction: column; gap: 24px; }

.hero-headline {
  font-family: 'Rajdhani', sans-serif;
  font-size: clamp(3.5rem, 8vw, 7rem);
  font-weight: 700;
  letter-spacing: -0.01em;
  text-transform: uppercase;
  line-height: 0.95;
  color: #FFFFFF;
}

.hero-headline-accent {
  color: #6ABF2E;
  text-shadow: 0 0 30px rgba(106,191,46,0.5);
}

.hero-subhead {
  font-family: 'Exo 2', sans-serif;
  font-size: 1.05rem;
  font-weight: 300;
  color: #888888;
  line-height: 1.7;
  max-width: 440px;
}

.hero-cta-group { display: flex; gap: 16px; flex-wrap: wrap; align-items: center; }

.hero-visual { display: flex; justify-content: center; align-items: center; }

.hero-card {
  width: 100%;
  max-width: 420px;
  background: #111111;
  clip-path: polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px));
  border: 1px solid rgba(106,191,46,0.2);
  padding: 24px;
  box-shadow: 0 0 80px rgba(106,191,46,0.1);
  position: relative;
}

.hero-card-label {
  font-family: 'Orbitron', sans-serif;
  font-size: 0.6rem;
  letter-spacing: 0.3em;
  color: #6ABF2E;
  margin-bottom: 16px;
}

.floor-map { width: 100%; height: auto; }

.hero-card-stat {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid rgba(106,191,46,0.15);
  display: flex;
  align-items: baseline;
  gap: 12px;
}

.hero-card-stat-num {
  font-family: 'Rajdhani', sans-serif;
  font-size: 2rem;
  font-weight: 700;
  color: #6ABF2E;
}

.hero-card-stat-label {
  font-family: 'Orbitron', sans-serif;
  font-size: 0.55rem;
  letter-spacing: 0.25em;
  color: #888888;
}

.hero-stats-bar {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 48px;
  padding: 32px;
  border-top: 1px solid rgba(106,191,46,0.1);
  background: rgba(17,17,17,0.8);
  flex-wrap: wrap;
}

.neon-divider-v {
  width: 1px;
  height: 40px;
  background: linear-gradient(180deg, transparent, rgba(106,191,46,0.4), transparent);
}

@media (max-width: 900px) {
  .hero-inner { grid-template-columns: 1fr; padding: 60px 24px 40px; gap: 40px; }
  .hero-visual { order: -1; }
}
```

---

### SECTION 3 — SECTION INTRO / SCROLL ANCHOR ZONES

Between each major section, use a full-width neon divider + section transition spacer:

```css
.section-wrapper {
  padding: 100px 0;
}

.section-wrapper.bg-surface {
  background: #0D0D0D;  /* very subtle lift from base */
}

.section-inner {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 32px;
}

.section-header {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 64px;
}

@media (max-width: 640px) {
  .section-wrapper { padding: 64px 0; }
  .section-inner { padding: 0 20px; }
}
```

---

### SECTION 4 — CUSTOMER EXPERIENCE FEATURES

**Source data from feature doc:** Section 1 — Customer Web Application

**Layout:** 2-col grid — left: section intro + large lead card; right: 2x2 mini-card grid

**Lead card content:**
- Title: "Zero-App QR Ordering"
- Body: Customers scan, see the full menu, order, and pay — without downloading anything.
- Icon: QR code symbol

**4 mini cards content:**
1. **Visual Menu** — Category pills, rich imagery, glow hero banner
2. **Live Cart** — Floating cart pill, bottom-sheet checkout
3. **Multi-Payment** — Card, UPI, Cash — orders generated on payment
4. **Real-Time Tracking** — UberEats-style WebSocket timeline: 6 live stages

```css
.features-grid-2col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  align-items: start;
}

.features-mini-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.card-lead {
  padding: 40px;
  min-height: 320px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.card-mini {
  padding: 24px;
}

.card-title {
  font-family: 'Rajdhani', sans-serif;
  font-size: 1.25rem;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: #FFFFFF;
  margin: 16px 0 8px;
}

.card-body {
  font-family: 'Exo 2', sans-serif;
  font-size: 0.875rem;
  font-weight: 300;
  color: #888888;
  line-height: 1.6;
}

@media (max-width: 900px) {
  .features-grid-2col { grid-template-columns: 1fr; }
  .features-mini-grid { grid-template-columns: 1fr 1fr; }
}

@media (max-width: 520px) {
  .features-mini-grid { grid-template-columns: 1fr; }
}
```

**Order tracking timeline mini-component (inside lead card or as standalone):**
```html
<div class="order-timeline">
  <div class="timeline-step completed">Order Received</div>
  <div class="timeline-step completed">Preparing</div>
  <div class="timeline-step completed">Ready</div>
  <div class="timeline-step active">Assigned to Robot</div>
  <div class="timeline-step">Delivering</div>
  <div class="timeline-step">Delivered</div>
</div>
```
```css
.order-timeline {
  display: flex;
  gap: 4px;
  margin-top: 20px;
  flex-wrap: wrap;
}

.timeline-step {
  font-family: 'Orbitron', sans-serif;
  font-size: 0.5rem;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  padding: 4px 8px;
  border: 1px solid rgba(106,191,46,0.15);
  color: #444;
  white-space: nowrap;
}

.timeline-step.completed {
  border-color: rgba(106,191,46,0.4);
  color: #6ABF2E;
  background: rgba(106,191,46,0.05);
}

.timeline-step.active {
  border-color: #6ABF2E;
  color: #0A0A0A;
  background: #6ABF2E;
  box-shadow: 0 0 10px rgba(106,191,46,0.5);
  animation: pulse-bg 1.5s infinite;
}

@keyframes pulse-bg {
  0%, 100% { box-shadow: 0 0 10px rgba(106,191,46,0.5); }
  50% { box-shadow: 0 0 20px rgba(106,191,46,0.9); }
}
```

---

### SECTION 5 — STAFF DASHBOARD FEATURES

**Source:** Section 2 — Staff Web Dashboard

**Layout:** Full-width 3-column card grid

**3 Cards:**
1. **Live Order Board** — One-tap status updates, real-time order management
2. **Robot Dispatching** — Fleet visibility, multi-order batching to 3 tables/trip
3. **Cabinet Allocation** — 3 locked cabinets (C1/C2/C3), error-prevention rules

**Visual element for Card 2 — Cabinet diagram:**
```html
<!-- Inline visual: 3-cabinet robot cross-section -->
<div class="cabinet-visual">
  <div class="cabinet occupied" data-table="T3">
    <span class="cab-label">C1</span>
    <span class="cab-table">TABLE 3</span>
  </div>
  <div class="cabinet occupied" data-table="T7">
    <span class="cab-label">C2</span>
    <span class="cab-table">TABLE 7</span>
  </div>
  <div class="cabinet empty">
    <span class="cab-label">C3</span>
    <span class="cab-table">EMPTY</span>
  </div>
</div>
```
```css
.cabinet-visual {
  display: flex;
  gap: 8px;
  margin-top: 16px;
}

.cabinet {
  flex: 1;
  padding: 12px 8px;
  text-align: center;
  clip-path: polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px));
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.cabinet.occupied {
  background: rgba(106,191,46,0.1);
  border: 1px solid rgba(106,191,46,0.4);
}

.cabinet.empty {
  background: rgba(136,136,136,0.05);
  border: 1px solid rgba(136,136,136,0.2);
}

.cab-label {
  font-family: 'Orbitron', sans-serif;
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  color: #6ABF2E;
}

.cab-table {
  font-family: 'Exo 2', sans-serif;
  font-size: 0.65rem;
  color: #888;
  letter-spacing: 0.1em;
}
```

---

### SECTION 6 — ROBOT DELIVERY LOGIC

**Source:** Section 3 — Robot Delivery Logic

**Layout:** 2-col split. Left: large visual card with animated robot journey. Right: 2 stacked feature cards.

**Animated robot journey card:**
- An SVG top-down path: Kitchen → Table A → Table B → Table C → Kitchen
- The robot icon (green circle) travels along this path using SVG `animateMotion`
- Cabinet lock icons appear at each table (🔒 unlocks to 🔓 when robot arrives)
- Background of card: very dark #111 with subtle green grid

**Right cards:**
1. **Table-Targeted Unlocking** — Only the correct cabinet opens at each table
2. **Auto-Return Logic** — Robot self-navigates back to kitchen when all deliveries done

---

### SECTION 7 — OWNER APP

**Source:** Section 4 — Owner Mobile Application

**Layout:** 3-column grid

**Cards:**
1. **Live KPIs** — Orders today, Revenue today, Deliveries completed
2. **Fleet Health** — Battery %, cabinet occupancy per robot in real-time
3. **Secure Access** — JWT role-based auth, owner-only sensitive data

**KPI Card visual element:**
```html
<div class="kpi-row">
  <div class="kpi-item">
    <div class="stat-number">247</div>
    <div class="stat-label">Orders Today</div>
  </div>
  <div class="kpi-item">
    <div class="stat-number">₹84K</div>
    <div class="stat-label">Revenue</div>
  </div>
  <div class="kpi-item">
    <div class="stat-number">241</div>
    <div class="stat-label">Robot Deliveries</div>
  </div>
</div>
```
```css
.kpi-row {
  display: flex;
  gap: 16px;
  margin-top: 20px;
  flex-wrap: wrap;
}

.kpi-item {
  flex: 1;
  min-width: 80px;
  padding: 12px;
  background: rgba(106,191,46,0.04);
  border: 1px solid rgba(106,191,46,0.12);
  clip-path: polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px));
}
```

---

### SECTION 8 — HOW IT WORKS (PROCESS)

**Layout:** Full-width horizontal step flow on desktop, vertical on mobile

**Steps:**
1. Customer scans QR code at table → instant menu
2. Customer orders & pays on phone
3. Kitchen receives order on dashboard, prepares food
4. Staff loads robot cabinets, assigns tables
5. Robot navigates autonomously, unlocks correct cabinet at each table
6. Owner watches live on mobile dashboard

**Visual approach:** Numbered steps (1–6) connected by a horizontal line with green neon dots at each node. Each step has an icon + 2-line description.

```css
.process-track {
  display: flex;
  align-items: flex-start;
  gap: 0;
  position: relative;
  overflow-x: auto;
  padding-bottom: 16px;
}

/* The connecting line */
.process-track::before {
  content: '';
  position: absolute;
  top: 28px;  /* center of the step number */
  left: 28px;
  right: 28px;
  height: 1px;
  background: linear-gradient(90deg, #6ABF2E, rgba(106,191,46,0.2));
  z-index: 0;
}

.process-step {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 12px;
  flex: 1;
  min-width: 140px;
  position: relative;
  z-index: 1;
  padding: 0 12px;
}

.process-number {
  width: 56px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #0A0A0A;
  border: 2px solid #6ABF2E;
  clip-path: polygon(0 25%, 25% 0, 75% 0, 100% 25%, 100% 75%, 75% 100%, 25% 100%, 0 75%);
  /* OCTAGON shape */
  font-family: 'Orbitron', sans-serif;
  font-size: 1rem;
  font-weight: 700;
  color: #6ABF2E;
  box-shadow: 0 0 20px rgba(106,191,46,0.3);
  flex-shrink: 0;
}

.process-title {
  font-family: 'Rajdhani', sans-serif;
  font-size: 0.9rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #FFFFFF;
}

.process-desc {
  font-family: 'Exo 2', sans-serif;
  font-size: 0.75rem;
  color: #888;
  line-height: 1.5;
}

@media (max-width: 768px) {
  .process-track {
    flex-direction: column;
    align-items: flex-start;
    gap: 0;
  }

  .process-track::before {
    top: 28px;
    bottom: 28px;
    left: 27px;
    right: auto;
    width: 1px;
    height: auto;
    background: linear-gradient(180deg, #6ABF2E, rgba(106,191,46,0.2));
  }

  .process-step {
    flex-direction: row;
    text-align: left;
    align-items: center;
    padding: 16px 0 16px 0;
    gap: 20px;
    min-width: unset;
  }
}
```

---

### SECTION 9 — PRICING

**Source:** Thambi feature doc — "The Value Pitch"

**Plans:**

| | Starter | Pro | Enterprise |
|---|---|---|---|
| Price | ₹9,999/mo | ₹19,999/mo | Custom |
| Robots | 1 Robot | Up to 3 Robots | Unlimited |
| Tables | Up to 20 | Up to 60 | Unlimited |
| Analytics | Basic | Advanced | Full Suite |
| Support | Email | Priority | Dedicated |

**Layout:** 3-column card grid. Center "Pro" card is visually promoted.

**Toggle:** Monthly / Annual (Annual = 20% off, calculate and display)

```css
.pricing-grid {
  display: grid;
  grid-template-columns: 1fr 1.08fr 1fr;
  gap: 20px;
  align-items: start;
}

.pricing-card { padding: 40px 32px; }

/* Pro card — promoted */
.pricing-card.featured {
  border-color: rgba(106,191,46,0.5);
  box-shadow: 0 0 80px rgba(106,191,46,0.15);
  position: relative;
}

.pricing-badge {
  position: absolute;
  top: -12px;
  left: 50%;
  transform: translateX(-50%);
  background: #6ABF2E;
  color: #0A0A0A;
  font-family: 'Orbitron', sans-serif;
  font-size: 0.55rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  padding: 4px 16px;
  clip-path: polygon(6px 0, calc(100% - 6px) 0, 100% 100%, 0 100%);
  white-space: nowrap;
}

.pricing-plan-name {
  font-family: 'Orbitron', sans-serif;
  font-size: 0.7rem;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: #888;
  margin-bottom: 16px;
}

.pricing-price {
  font-family: 'Rajdhani', sans-serif;
  font-size: 3rem;
  font-weight: 700;
  color: #FFFFFF;
  line-height: 1;
}

.pricing-price .currency {
  font-size: 1.2rem;
  vertical-align: super;
  color: #888;
}

.pricing-period {
  font-family: 'Exo 2', sans-serif;
  font-size: 0.75rem;
  color: #888;
  margin-top: 4px;
}

.pricing-divider {
  height: 1px;
  background: rgba(106,191,46,0.12);
  margin: 24px 0;
}

.pricing-features {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.pricing-features li {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: 'Exo 2', sans-serif;
  font-size: 0.875rem;
  color: #CCCCCC;
}

.pricing-features li::before {
  content: '▸';
  color: #6ABF2E;
  font-size: 0.75rem;
  flex-shrink: 0;
}

.pricing-cta {
  margin-top: 32px;
  width: 100%;
  display: flex;
  justify-content: center;
}

/* Toggle switch */
.pricing-toggle-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  margin-bottom: 48px;
}

.toggle-label {
  font-family: 'Orbitron', sans-serif;
  font-size: 0.65rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #888;
}

.toggle-label.active { color: #6ABF2E; }

.toggle-track {
  width: 52px;
  height: 28px;
  background: rgba(106,191,46,0.15);
  border: 1px solid rgba(106,191,46,0.3);
  border-radius: 0;
  clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px);
  cursor: pointer;
  position: relative;
  transition: background 200ms;
}

.toggle-thumb {
  position: absolute;
  top: 4px;
  left: 4px;
  width: 18px;
  height: 18px;
  background: #6ABF2E;
  transition: transform 200ms cubic-bezier(0.4,0,0.2,1);
  box-shadow: 0 0 8px rgba(106,191,46,0.5);
}

.toggle-track.annual .toggle-thumb { transform: translateX(22px); }

@media (max-width: 900px) {
  .pricing-grid { grid-template-columns: 1fr; max-width: 460px; margin: 0 auto; }
}
```

**JS for toggle:**
```javascript
const toggle = document.querySelector('.toggle-track');
const prices = document.querySelectorAll('[data-monthly][data-annual]');

toggle.addEventListener('click', () => {
  toggle.classList.toggle('annual');
  const isAnnual = toggle.classList.contains('annual');
  
  prices.forEach(el => {
    el.textContent = isAnnual ? el.dataset.annual : el.dataset.monthly;
  });

  document.querySelector('.toggle-label.monthly').classList.toggle('active', !isAnnual);
  document.querySelector('.toggle-label.annual').classList.toggle('active', isAnnual);
});
```

---

### SECTION 10 — CTA SECTION

A full-width high-contrast block. Dark green (#3D7A0F) background. Large centered headline + two buttons + contact form.

```html
<section class="cta-section">
  <div class="cta-inner">
    <span class="section-label">READY TO DEPLOY</span>
    <h2 class="section-heading">
      MODERNIZE YOUR<br><span class="highlight">RESTAURANT TODAY</span>
    </h2>
    <p class="cta-subtext">Fill in your details and our team will set up a personalized live demo within 24 hours.</p>
    <form class="cta-form" onsubmit="handleSubmit(event)">
      <div class="form-row">
        <input type="text" placeholder="RESTAURANT NAME" class="form-input" required>
        <input type="email" placeholder="EMAIL ADDRESS" class="form-input" required>
      </div>
      <div class="form-row">
        <input type="tel" placeholder="PHONE NUMBER" class="form-input">
        <input type="text" placeholder="CITY" class="form-input">
      </div>
      <button type="submit" class="btn-primary" style="margin-top: 8px;">
        REQUEST LIVE DEMO →
      </button>
    </form>
  </div>
</section>
```

```css
.cta-section {
  background: #0D0D0D;
  border-top: 1px solid rgba(106,191,46,0.15);
  border-bottom: 1px solid rgba(106,191,46,0.15);
  padding: 100px 0;
  text-align: center;
}

.cta-inner {
  max-width: 700px;
  margin: 0 auto;
  padding: 0 32px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}

.cta-subtext {
  font-family: 'Exo 2', sans-serif;
  font-size: 0.9rem;
  color: #888;
  line-height: 1.7;
}

.cta-form {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 8px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.form-input {
  width: 100%;
  padding: 14px 18px;
  background: #111111;
  border: 1px solid rgba(106,191,46,0.2);
  color: #FFFFFF;
  font-family: 'Exo 2', sans-serif;
  font-size: 0.8rem;
  letter-spacing: 0.1em;
  outline: none;
  clip-path: polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px));
  transition: border-color 200ms;
}

.form-input:focus {
  border-color: rgba(106,191,46,0.6);
  box-shadow: 0 0 15px rgba(106,191,46,0.1);
}

.form-input::placeholder {
  font-family: 'Orbitron', sans-serif;
  font-size: 0.6rem;
  letter-spacing: 0.25em;
  color: #444;
}

@media (max-width: 600px) {
  .form-row { grid-template-columns: 1fr; }
}
```

---

### SECTION 11 — FOOTER

**Layout:** 4-column grid on desktop, 2-column on tablet, 1-column on mobile

**Columns:**
1. Logo + tagline + social icons
2. Product links (Features, Pricing, Demo, Docs)
3. Company links (About, Contact, Blog, Careers)
4. Contact info + newsletter input

```css
.footer {
  background: #080808;
  border-top: 1px solid rgba(106,191,46,0.1);
  padding: 80px 0 40px;
}

.footer-inner {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 32px;
}

.footer-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1.5fr;
  gap: 48px;
  margin-bottom: 64px;
}

.footer-logo {
  font-family: 'Orbitron', sans-serif;
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  color: #FFFFFF;
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  margin-bottom: 16px;
}

.footer-tagline {
  font-family: 'Exo 2', sans-serif;
  font-size: 0.8rem;
  color: #888;
  line-height: 1.7;
  max-width: 260px;
}

.social-icons {
  display: flex;
  gap: 10px;
  margin-top: 20px;
}

.social-icon {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(106,191,46,0.2);
  color: #888;
  text-decoration: none;
  font-size: 0.8rem;
  clip-path: polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px));
  transition: all 200ms;
}

.social-icon:hover {
  border-color: rgba(106,191,46,0.6);
  color: #6ABF2E;
  background: rgba(106,191,46,0.08);
}

.footer-col-title {
  font-family: 'Orbitron', sans-serif;
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: #6ABF2E;
  margin-bottom: 20px;
}

.footer-links {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.footer-links a {
  font-family: 'Exo 2', sans-serif;
  font-size: 0.875rem;
  color: #888;
  text-decoration: none;
  transition: color 200ms;
}

.footer-links a:hover { color: #6ABF2E; }

.newsletter-input-group {
  display: flex;
  gap: 8px;
  margin-top: 16px;
}

.newsletter-input-group .form-input { flex: 1; }

.newsletter-btn {
  width: 46px;
  height: 46px;
  background: #6ABF2E;
  border: none;
  cursor: pointer;
  clip-path: polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px));
  display: flex;
  align-items: center;
  justify-content: center;
  color: #0A0A0A;
  font-size: 1rem;
  flex-shrink: 0;
  transition: all 200ms;
}

.newsletter-btn:hover { background: #7ed93a; box-shadow: 0 0 20px rgba(106,191,46,0.4); }

.footer-bottom {
  padding-top: 32px;
  border-top: 1px solid rgba(106,191,46,0.08);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

.footer-copy {
  font-family: 'Exo 2', sans-serif;
  font-size: 0.75rem;
  color: #444;
}

@media (max-width: 900px) {
  .footer-grid { grid-template-columns: 1fr 1fr; }
}

@media (max-width: 560px) {
  .footer-grid { grid-template-columns: 1fr; }
}
```

---

## 5. SCROLL ANIMATIONS

Use `IntersectionObserver` — no external libraries.

```javascript
// Fade-up reveal for all .card and .section-header elements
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
```

```css
/* Initial state */
.reveal-target {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 600ms cubic-bezier(0.4, 0, 0.2, 1),
              transform 600ms cubic-bezier(0.4, 0, 0.2, 1);
}

/* Stagger delay for siblings */
.reveal-target:nth-child(2) { transition-delay: 100ms; }
.reveal-target:nth-child(3) { transition-delay: 200ms; }
.reveal-target:nth-child(4) { transition-delay: 300ms; }

.reveal-target.revealed {
  opacity: 1;
  transform: translateY(0);
}

/* Respect reduced motion */
@media (prefers-reduced-motion: reduce) {
  .reveal-target { opacity: 1; transform: none; transition: none; }
}
```

---

## 6. ANGULAR CORNER DECORATIONS — SIGNATURE ELEMENT

Every major section gets corner bracket decorations — sharp angular brackets at the 4 corners of section headings:

```html
<div class="corner-brackets">
  <span class="corner tl"></span>
  <span class="corner tr"></span>
  <span class="corner bl"></span>
  <span class="corner br"></span>
  <div class="bracket-content"><!-- content here --></div>
</div>
```

```css
.corner-brackets {
  position: relative;
  padding: 20px;
}

.corner {
  position: absolute;
  width: 16px;
  height: 16px;
}

.corner.tl {
  top: 0; left: 0;
  border-top: 2px solid #6ABF2E;
  border-left: 2px solid #6ABF2E;
}

.corner.tr {
  top: 0; right: 0;
  border-top: 2px solid #6ABF2E;
  border-right: 2px solid #6ABF2E;
}

.corner.bl {
  bottom: 0; left: 0;
  border-bottom: 2px solid #6ABF2E;
  border-left: 2px solid #6ABF2E;
}

.corner.br {
  bottom: 0; right: 0;
  border-bottom: 2px solid #6ABF2E;
  border-right: 2px solid #6ABF2E;
}
```

---

## 7. SVG ICON SYSTEM

Use these inline SVG icons (no external icon library needed). Each icon is 24×24, stroke-based:

```
QR code:      📱  →  SVG path of a QR pattern
Robot:        🤖  →  SVG of a boxy robot face
Dashboard:    📊  →  SVG of bar chart bars
Lock:         🔒  →  SVG padlock
Battery:      🔋  →  SVG battery
Analytics:    📈  →  SVG line chart
Cart:         🛒  →  SVG shopping cart
Phone:        📞  →  SVG phone

All icons render at: width="24" height="24" stroke="#6ABF2E" stroke-width="1.5" fill="none"
```

---

## 8. PERFORMANCE & QUALITY CHECKLIST

Agent must verify all the following before declaring the build complete:

- [ ] All text is readable (min contrast ratio: white on #1A1A1A = 12:1, green on black = 4.5:1+)
- [ ] No padding/margin collapses between sections (use explicit padding on `.section-wrapper`, not relying on margin collapsing)
- [ ] `clip-path` elements do not have `overflow: hidden` as it clips the glow effects — use `filter: drop-shadow()` instead of `box-shadow` on clipped elements
- [ ] Mobile breakpoints tested at 375px, 640px, 768px, 1024px, 1280px
- [ ] Nav is truly fixed and does not overlap content (body has `padding-top: 64px`)
- [ ] All SVG `<animate>` tags have `repeatCount="indefinite"`
- [ ] Form `onsubmit` prevents default and shows a success state
- [ ] Google Fonts preconnect tags are first `<link>` elements in `<head>`
- [ ] No horizontal scroll at any breakpoint
- [ ] Hero stats bar never wraps awkwardly (use `flex-wrap: wrap; gap: 24px`)
- [ ] Pricing toggle JavaScript targets correct elements with data attributes
- [ ] `@media (prefers-reduced-motion: reduce)` overrides all animations

---

## 9. IMPORTANT: CLIP-PATH + GLOW WORKAROUND

**The Problem:** `box-shadow` is clipped by `clip-path`.

**The Fix:** Wrap clipped elements in a `.glow-wrapper` and use `filter: drop-shadow()` on the wrapper:

```css
.glow-wrapper {
  filter: drop-shadow(0 0 20px rgba(106, 191, 46, 0.15));
  transition: filter 300ms;
}

.glow-wrapper:hover {
  filter: drop-shadow(0 0 40px rgba(106, 191, 46, 0.35));
}

/* The clipped element inside has no box-shadow */
.glow-wrapper .card {
  box-shadow: none;
}
```

---

## 10. COMPLETE FILE STRUCTURE

The deliverable is **one file**: `index.html`

```
index.html
├── <head>
│   ├── meta charset, viewport, title
│   ├── Google Fonts preconnect + stylesheet link
│   └── <style> — ALL CSS (tokens → reset → components → sections → animations)
└── <body>
    ├── <header class="nav">
    ├── <main>
    │   ├── <section class="hero">
    │   ├── <div class="neon-divider">
    │   ├── <section id="features"> (Customer)
    │   ├── <div class="neon-divider">
    │   ├── <section> (Staff)
    │   ├── <div class="neon-divider">
    │   ├── <section> (Robot)
    │   ├── <div class="neon-divider">
    │   ├── <section> (Owner)
    │   ├── <div class="neon-divider">
    │   ├── <section id="how-it-works">
    │   ├── <div class="neon-divider">
    │   ├── <section id="pricing">
    │   ├── <div class="neon-divider">
    │   └── <section id="contact"> (CTA form)
    ├── <footer>
    └── <script> — ALL JS (observer + toggle + form + nav)
```

---

## 11. COPYWRITING — EXACT TEXT FOR EACH SECTION

### Nav
- Logo: `⬡ ONOMEX`
- Links: `FEATURES` | `HOW IT WORKS` | `PRICING` | `CONTACT`
- CTA: `GET STARTED`

### Hero
- Status pill: `LIVE — DEPLOYING IN RESTAURANTS`
- H1: `AUTONOMOUS / RESTAURANT / INTELLIGENCE`
- Subhead: "One platform. Zero food runners. Total control over your floor — from QR scan to robot delivery in under 60 seconds."
- CTA 1: `REQUEST DEMO`
- CTA 2: `EXPLORE FEATURES ›`
- Stats: `3× FASTER DELIVERY` | `0 DELIVERY ERRORS` | `100% ORDER VISIBILITY` | `<1s STATUS UPDATES`

### Section Labels (Orbitron eyebrows):
- Customer section: `— 01 / DINER EXPERIENCE`
- Staff section: `— 02 / KITCHEN OPERATIONS`
- Robot section: `— 03 / AUTONOMOUS DELIVERY`
- Owner section: `— 04 / BUSINESS INTELLIGENCE`
- How it works: `— THE PROCESS`
- Pricing: `— CHOOSE YOUR PLAN`
- CTA: `— READY TO DEPLOY`

### Section Headings:
- Customer: `FRICTIONLESS ORDERING`
- Staff: `TOTAL KITCHEN CONTROL`
- Robot: `ROBOTS THAT THINK`
- Owner: `YOUR RESTAURANT AT A GLANCE`
- How it works: `SIX STEPS TO A SMARTER RESTAURANT`
- Pricing: `PLANS FOR EVERY RESTAURANT`
- CTA: `MODERNIZE YOUR RESTAURANT TODAY`

### Footer
- Tagline: "Onomex brings autonomous robot delivery to restaurants of every size. Less labor, more wow."
- Copyright: `© 2025 ONOMEX. ALL RIGHTS RESERVED.`

---

*End of Onomex Frontend Specification v1.0*
*This document is the single source of truth. All design decisions are final as written.*
