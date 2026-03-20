# Neofytos & Tatiana — Website Upgrade Specification
**Date:** 2026-03-20
**Stack:** Single index.html, vanilla CSS/JS, Firebase Storage
**Aesthetic:** Quiet Luxury Minimal — unchanged. All upgrades extend, never contradict, the existing direction.

---

## PART 1 — VISUAL IDENTITY ENHANCEMENTS

### 1.1 New CSS Custom Properties

Add these tokens to `:root` beneath the existing variables:

```css
/* Extended palette */
--gold-line:    #C8A96E;   /* HSL(38, 48%, 60%) — botanical dividers, thinner than --accent */
--surface-warm: #FDFCFA;   /* HSL(40, 40%, 99%) — card surfaces, warmer than --white */
--ink-soft:     #3D3D3A;   /* HSL(60, 2%, 23%)  — body text, softer than --dark */

/* Spacing scale */
--space-xs:  8px;
--space-sm:  16px;
--space-md:  24px;
--space-lg:  48px;
--space-xl:  80px;
--space-2xl: 120px;

/* Radius */
--radius-sm: 3px;
--radius-md: 6px;
--radius-lg: 12px;

/* Transitions */
--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
--ease-in-out:   cubic-bezier(0.4, 0, 0.2, 1);
--duration-fast: 200ms;
--duration-base: 400ms;
--duration-slow: 700ms;
```

### 1.2 Typography Scale Upgrade

Replace the hero `font-size` fixed value with a fluid clamp. Update the existing `.hero-names` rule:

```css
/* BEFORE */
font-size: 3.2rem;

/* AFTER */
font-size: clamp(2.4rem, 6vw, 4.8rem);
```

Add a new weight to the Google Fonts import — add `0,600;1,600` to Cormorant Garamond for the new monogram:

```html
<!-- Replace the existing fonts href with: -->
https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400;1,600&family=DM+Sans:wght@300;400;500&display=swap
```

Add weight 500 to DM Sans for form labels and button text (currently only 300 and 400 are loaded).

### 1.3 Botanical Divider Element

A reusable decorative divider to place between sections. Pure CSS + inline SVG, no external assets.

HTML structure:
```html
<div class="botanical-divider" aria-hidden="true">
  <div class="botanical-divider__line"></div>
  <svg class="botanical-divider__icon" viewBox="0 0 48 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <!-- Left sprig -->
    <path d="M4 12 Q8 6 12 12" stroke="currentColor" stroke-width="0.8" stroke-linecap="round"/>
    <path d="M8 12 Q10 8 12 10" stroke="currentColor" stroke-width="0.8" stroke-linecap="round"/>
    <!-- Centre diamond -->
    <rect x="22" y="10" width="4" height="4" transform="rotate(45 24 12)" stroke="currentColor" stroke-width="0.8"/>
    <!-- Right sprig (mirror) -->
    <path d="M44 12 Q40 6 36 12" stroke="currentColor" stroke-width="0.8" stroke-linecap="round"/>
    <path d="M40 12 Q38 8 36 10" stroke="currentColor" stroke-width="0.8" stroke-linecap="round"/>
  </svg>
  <div class="botanical-divider__line"></div>
</div>
```

CSS:
```css
.botanical-divider {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 40px 0;
  max-width: 320px;
  margin: 0 auto;
}

.botanical-divider__line {
  flex: 1;
  height: 1px;
  background: var(--gold-line);
  opacity: 0.5;
}

.botanical-divider__icon {
  width: 48px;
  height: 24px;
  color: var(--gold-line);
  flex-shrink: 0;
}
```

Place one botanical divider between: Our Day and Schedule, Schedule and Our Story, Our Story and RSVP, RSVP and Share Photos.

### 1.4 Monogram

A circular monogram for use in the hero and footer. Uses the existing Cormorant Garamond 600 italic.

HTML:
```html
<div class="monogram" aria-hidden="true">
  <svg viewBox="0 0 80 80" class="monogram__ring">
    <circle cx="40" cy="40" r="37" fill="none" stroke="currentColor" stroke-width="0.6"/>
  </svg>
  <span class="monogram__letters">N&amp;T</span>
</div>
```

CSS:
```css
.monogram {
  position: relative;
  width: 72px;
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 32px;
  color: var(--accent);
}

.monogram__ring {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.monogram__letters {
  font-family: 'Cormorant Garamond', serif;
  font-style: italic;
  font-weight: 600;
  font-size: 1.5rem;
  line-height: 1;
  color: var(--accent);
  position: relative;
  z-index: 1;
}
```

Use in hero: above the "We're Getting Married" label. Use in footer: replaces the plain text "Neofytos & Tatiana" line, sits above it.

### 1.5 Subtle Paper Texture

Add a repeating noise texture to the `--off-white` sections using a CSS-only approach (no image files). Apply to `.hero`, `.schedule`, `.upload-section`:

```css
.hero,
.schedule,
.upload-section {
  background-image:
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.025'/%3E%3C/svg%3E");
  background-size: 200px 200px;
}
```

This adds approximately 2.5% opacity grayscale noise — barely perceptible but adds tactile warmth. Does not affect text contrast.

---

## PART 2 — HERO SECTION REDESIGN

### 2.1 Layout Changes

Current hero is a simple vertical flex stack. Upgrade to a layered composition:

```
[hero]
  [hero__bg-layer]          ← absolute, inset 0, holds particle canvas
  [hero__content]           ← relative z-index 1, flex column center
    [monogram]              ← NEW: 72px monogram, margin-bottom 32px
    [hero-label]            ← existing "WE'RE GETTING MARRIED"
    [hero-names]            ← existing, now clamp fluid size
    [hero-rule]             ← existing 40px gold line
    [hero-location]         ← NEW: "Athienou · Cyprus" in caption style
    [hero-date]             ← existing date placeholder
    [hero-countdown]        ← NEW: 4-unit countdown timer
  [hero__scroll]            ← existing scroll indicator, unchanged
```

Full updated HTML for the hero section:

```html
<section class="hero" id="home" aria-label="Wedding hero">
  <canvas class="hero__bg-canvas" aria-hidden="true"></canvas>
  <div class="hero__content">
    <div class="monogram reveal" aria-hidden="true">
      <svg viewBox="0 0 80 80" class="monogram__ring">
        <circle cx="40" cy="40" r="37" fill="none" stroke="currentColor" stroke-width="0.6"/>
      </svg>
      <span class="monogram__letters">N&amp;T</span>
    </div>
    <p class="label-caption hero-label reveal">We're Getting Married</p>
    <h1 class="hero-names reveal">Neofytos &amp; Tatiana</h1>
    <hr class="hero-rule reveal">
    <p class="label-caption hero-location reveal">Athienou &middot; Cyprus</p>
    <p class="hero-date reveal">[DATE]</p>
    <div class="hero-countdown reveal" aria-label="Countdown to the wedding">
      <div class="countdown-unit">
        <span class="countdown-number" id="cd-days">--</span>
        <span class="countdown-label">Days</span>
      </div>
      <div class="countdown-sep" aria-hidden="true"></div>
      <div class="countdown-unit">
        <span class="countdown-number" id="cd-hours">--</span>
        <span class="countdown-label">Hours</span>
      </div>
      <div class="countdown-sep" aria-hidden="true"></div>
      <div class="countdown-unit">
        <span class="countdown-number" id="cd-mins">--</span>
        <span class="countdown-label">Minutes</span>
      </div>
      <div class="countdown-sep" aria-hidden="true"></div>
      <div class="countdown-unit">
        <span class="countdown-number" id="cd-secs">--</span>
        <span class="countdown-label">Seconds</span>
      </div>
    </div>
  </div>
  <div class="hero-scroll" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="6 9 12 15 18 9"></polyline>
    </svg>
  </div>
</section>
```

### 2.2 Hero CSS Additions

```css
/* Hero layout layer */
.hero {
  /* existing rules unchanged, add: */
  overflow: hidden;
}

.hero__bg-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.hero__content {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* Location line */
.hero-location {
  margin-bottom: 8px;
  margin-top: 0;
}

/* Countdown */
.hero-countdown {
  display: flex;
  align-items: center;
  gap: 0;
  margin-top: 36px;
}

.countdown-unit {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 0 20px;
}

.countdown-number {
  font-family: 'Cormorant Garamond', serif;
  font-weight: 300;
  font-size: clamp(2rem, 5vw, 3.2rem);
  line-height: 1;
  color: var(--dark);
  /* flip animation target */
  display: block;
  min-width: 2ch;
  text-align: center;
  transition: opacity 0.15s ease, transform 0.15s ease;
}

.countdown-number.flip {
  opacity: 0;
  transform: translateY(-4px);
}

.countdown-label {
  font-family: 'DM Sans', sans-serif;
  font-weight: 300;
  font-size: 0.62rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--mid-gray);
}

.countdown-sep {
  width: 1px;
  height: 32px;
  background: var(--light-gray);
  flex-shrink: 0;
}

/* Mobile: compress countdown */
@media (max-width: 480px) {
  .countdown-unit {
    padding: 0 12px;
  }

  .countdown-label {
    font-size: 0.55rem;
    letter-spacing: 0.12em;
  }
}
```

### 2.3 Countdown Timer JavaScript

Place in the main `<script>` block. Requires the couple to set `WEDDING_DATE`:

```js
/* ───────── Countdown Timer ───────── */
// Set this to the exact wedding datetime in local Cyprus time (EET = UTC+3 in summer)
// Example: '2026-09-12T18:00:00+03:00'
const WEDDING_DATE = '[WEDDING_DATETIME]';

const cdDays  = document.getElementById('cd-days');
const cdHours = document.getElementById('cd-hours');
const cdMins  = document.getElementById('cd-mins');
const cdSecs  = document.getElementById('cd-secs');

function pad(n) { return String(n).padStart(2, '0'); }

function flipUnit(el, newVal) {
  var current = el.textContent;
  if (current === newVal) return;
  el.classList.add('flip');
  setTimeout(function() {
    el.textContent = newVal;
    el.classList.remove('flip');
  }, 150);
}

function updateCountdown() {
  if (WEDDING_DATE === '[WEDDING_DATETIME]') return; // placeholder — don't run
  var target = new Date(WEDDING_DATE).getTime();
  var now = Date.now();
  var diff = target - now;

  if (diff <= 0) {
    // Wedding day or past — show zeros or hide
    [cdDays, cdHours, cdMins, cdSecs].forEach(function(el) {
      el.closest('.hero-countdown').style.display = 'none';
    });
    return;
  }

  var days  = Math.floor(diff / 86400000);
  var hours = Math.floor((diff % 86400000) / 3600000);
  var mins  = Math.floor((diff % 3600000)  / 60000);
  var secs  = Math.floor((diff % 60000)    / 1000);

  flipUnit(cdDays,  pad(days));
  flipUnit(cdHours, pad(hours));
  flipUnit(cdMins,  pad(mins));
  flipUnit(cdSecs,  pad(secs));
}

updateCountdown();
setInterval(updateCountdown, 1000);
```

### 2.4 Petal Particle Animation

Lightweight canvas particle system. Petals are simple ellipse paths, no images required. Respects `prefers-reduced-motion`.

```js
/* ───────── Hero Petal Particles ───────── */
(function() {
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  var canvas = document.querySelector('.hero__bg-canvas');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');

  var W, H, particles;
  var PETAL_COUNT = 18;
  var ACCENT_RGB  = '139, 115, 85'; // --accent #8B7355

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }

  function randomBetween(a, b) { return a + Math.random() * (b - a); }

  function createParticle() {
    return {
      x:       randomBetween(0, W),
      y:       randomBetween(-H * 0.2, H * 1.2),
      size:    randomBetween(3, 7),
      opacity: randomBetween(0.05, 0.18),
      speedY:  randomBetween(0.15, 0.45),
      speedX:  randomBetween(-0.1, 0.1),
      angle:   randomBetween(0, Math.PI * 2),
      spin:    randomBetween(-0.008, 0.008),
      wobble:  randomBetween(0, Math.PI * 2),
      wobbleSpeed: randomBetween(0.008, 0.02),
    };
  }

  function initParticles() {
    particles = [];
    for (var i = 0; i < PETAL_COUNT; i++) {
      particles.push(createParticle());
    }
  }

  function drawPetal(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    ctx.scale(1, 0.55);
    ctx.beginPath();
    ctx.ellipse(0, 0, p.size, p.size * 1.6, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(' + ACCENT_RGB + ', ' + p.opacity + ')';
    ctx.fill();
    ctx.restore();
  }

  function tick() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(function(p) {
      p.y += p.speedY;
      p.x += p.speedX + Math.sin(p.wobble) * 0.3;
      p.angle += p.spin;
      p.wobble += p.wobbleSpeed;
      if (p.y > H + 20) {
        p.y = -20;
        p.x = randomBetween(0, W);
      }
      drawPetal(p);
    });
    requestAnimationFrame(tick);
  }

  resize();
  initParticles();
  tick();
  window.addEventListener('resize', function() {
    resize();
    initParticles();
  });
})();
```

---

## PART 3 — NEW SECTION: RSVP

### 3.1 Position and Navigation

Insert the RSVP section between "Our Day" and "Schedule". Add RSVP to both nav lists:

Desktop nav `.nav-links`: add `<li><a href="#rsvp">RSVP</a></li>` after "Our Day".
Mobile nav `.mobile-nav`: add `<a href="#rsvp">RSVP</a>` after the "Our Day" link.

### 3.2 HTML Structure

```html
<!-- ═══════ RSVP ═══════ -->
<section class="rsvp" id="rsvp" aria-label="RSVP">
  <div class="rsvp-inner">
    <h2 class="section-label reveal">RSVP</h2>
    <p class="rsvp-subtitle reveal">
      Kindly respond by [RSVP_DEADLINE]
    </p>

    <!-- Form — default state -->
    <form class="rsvp-form reveal" id="rsvp-form" novalidate>

      <!-- Attending toggle -->
      <fieldset class="rsvp-fieldset">
        <legend class="rsvp-legend">Will you be joining us?</legend>
        <div class="rsvp-toggle-group" role="group" aria-label="Attendance">
          <label class="rsvp-toggle-option">
            <input type="radio" name="attendance" value="yes" required>
            <span class="rsvp-toggle-face">
              <span class="rsvp-toggle-icon" aria-hidden="true">
                <!-- Checkmark SVG -->
                <svg viewBox="0 0 16 16" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="2 8 6 12 14 4"/>
                </svg>
              </span>
              Joyfully accepts
            </span>
          </label>
          <label class="rsvp-toggle-option">
            <input type="radio" name="attendance" value="no">
            <span class="rsvp-toggle-face">
              <span class="rsvp-toggle-icon" aria-hidden="true">
                <!-- X SVG -->
                <svg viewBox="0 0 16 16" fill="none" stroke-width="1.5" stroke-linecap="round">
                  <line x1="3" y1="3" x2="13" y2="13"/>
                  <line x1="13" y1="3" x2="3" y2="13"/>
                </svg>
              </span>
              Regretfully declines
            </span>
          </label>
        </div>
      </fieldset>

      <!-- Fields shown only when attending = yes -->
      <div class="rsvp-attending-fields" id="rsvp-attending-fields" aria-live="polite">

        <!-- Full name -->
        <div class="rsvp-field">
          <label class="rsvp-field-label" for="rsvp-name">Full name</label>
          <input
            class="rsvp-field-input"
            type="text"
            id="rsvp-name"
            name="name"
            placeholder="Your full name"
            autocomplete="name"
          >
          <span class="rsvp-field-error" id="rsvp-name-error" role="alert" aria-live="assertive"></span>
        </div>

        <!-- Guest count -->
        <div class="rsvp-field">
          <label class="rsvp-field-label" for="rsvp-guests">Number of guests attending</label>
          <div class="rsvp-stepper" role="group" aria-label="Guest count">
            <button type="button" class="rsvp-stepper-btn" id="rsvp-minus" aria-label="Decrease guest count">
              <svg viewBox="0 0 16 16" fill="none" stroke-width="1.5" stroke-linecap="round"><line x1="3" y1="8" x2="13" y2="8"/></svg>
            </button>
            <output class="rsvp-stepper-value" id="rsvp-guests" aria-live="polite">1</output>
            <button type="button" class="rsvp-stepper-btn" id="rsvp-plus" aria-label="Increase guest count">
              <svg viewBox="0 0 16 16" fill="none" stroke-width="1.5" stroke-linecap="round"><line x1="8" y1="3" x2="8" y2="13"/><line x1="3" y1="8" x2="13" y2="8"/></svg>
            </button>
          </div>
          <input type="hidden" name="guestCount" id="rsvp-guest-count" value="1">
        </div>

        <!-- Meal preference -->
        <fieldset class="rsvp-fieldset">
          <legend class="rsvp-legend">Meal preference</legend>
          <div class="rsvp-radio-group">
            <label class="rsvp-radio-option">
              <input type="radio" name="meal" value="meat">
              <span class="rsvp-radio-indicator"></span>
              Meat
            </label>
            <label class="rsvp-radio-option">
              <input type="radio" name="meal" value="fish">
              <span class="rsvp-radio-indicator"></span>
              Fish
            </label>
            <label class="rsvp-radio-option">
              <input type="radio" name="meal" value="vegetarian">
              <span class="rsvp-radio-indicator"></span>
              Vegetarian
            </label>
          </div>
        </fieldset>

        <!-- Dietary restrictions -->
        <div class="rsvp-field">
          <label class="rsvp-field-label" for="rsvp-dietary">Dietary requirements or allergies
            <span class="rsvp-optional">(optional)</span>
          </label>
          <textarea
            class="rsvp-field-input rsvp-field-textarea"
            id="rsvp-dietary"
            name="dietary"
            placeholder="e.g. gluten-free, nut allergy"
            rows="3"
          ></textarea>
        </div>

        <!-- Song request -->
        <div class="rsvp-field">
          <label class="rsvp-field-label" for="rsvp-song">Song request for the dance floor
            <span class="rsvp-optional">(optional)</span>
          </label>
          <input
            class="rsvp-field-input"
            type="text"
            id="rsvp-song"
            name="song"
            placeholder="What gets you on the dance floor?"
          >
        </div>

      </div><!-- /rsvp-attending-fields -->

      <!-- Declining — name field still needed -->
      <div class="rsvp-declining-fields" id="rsvp-declining-fields">
        <div class="rsvp-field">
          <label class="rsvp-field-label" for="rsvp-decline-name">Your name</label>
          <input
            class="rsvp-field-input"
            type="text"
            id="rsvp-decline-name"
            name="declineName"
            placeholder="So we know who we'll miss"
            autocomplete="name"
          >
        </div>
      </div>

      <button type="submit" class="rsvp-submit-btn" id="rsvp-submit">
        <span class="rsvp-submit-text">Send RSVP</span>
        <svg class="rsvp-submit-icon" viewBox="0 0 20 20" fill="none" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <line x1="3" y1="10" x2="17" y2="10"/>
          <polyline points="11 4 17 10 11 16"/>
        </svg>
      </button>

      <p class="rsvp-form-error" id="rsvp-form-error" role="alert" aria-live="assertive"></p>
    </form>

    <!-- Success state — hidden until submitted -->
    <div class="rsvp-success" id="rsvp-success" aria-live="polite" aria-hidden="true">
      <div class="rsvp-success__icon" aria-hidden="true">
        <svg viewBox="0 0 48 48" fill="none" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="24" cy="24" r="21" stroke="var(--accent)"/>
          <polyline points="14 24 20 30 34 18" stroke="var(--accent)"/>
        </svg>
      </div>
      <p class="rsvp-success__heading">Thank you!</p>
      <p class="rsvp-success__body" id="rsvp-success-body">
        We can't wait to celebrate with you.
      </p>
    </div>

  </div>
</section>
```

### 3.3 RSVP CSS

```css
/* ───────── RSVP Section ───────── */
.rsvp {
  background: var(--white);
  padding: var(--space-xl) var(--space-md);
}

.rsvp-inner {
  max-width: 480px;
  margin: 0 auto;
}

.rsvp-subtitle {
  font-family: 'DM Sans', sans-serif;
  font-weight: 300;
  font-size: 0.88rem;
  color: var(--mid-gray);
  text-align: center;
  margin-top: -32px;
  margin-bottom: 48px;
  letter-spacing: 0.04em;
}

.rsvp-optional {
  font-weight: 300;
  color: var(--mid-gray);
  margin-left: 4px;
}

/* ── Attendance toggle ── */
.rsvp-toggle-group {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-bottom: 36px;
}

.rsvp-toggle-option {
  cursor: pointer;
}

.rsvp-toggle-option input[type="radio"] {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
}

.rsvp-toggle-face {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 20px 12px;
  border: 1px solid var(--light-gray);
  border-radius: var(--radius-md);
  font-family: 'DM Sans', sans-serif;
  font-size: 0.82rem;
  font-weight: 300;
  color: var(--mid-gray);
  text-align: center;
  transition: border-color var(--duration-fast) var(--ease-out-expo),
              background var(--duration-fast) var(--ease-out-expo),
              color var(--duration-fast) ease;
  min-height: 88px;
  user-select: none;
}

.rsvp-toggle-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 1px solid var(--light-gray);
  transition: background var(--duration-fast) ease,
              border-color var(--duration-fast) ease;
}

.rsvp-toggle-icon svg {
  width: 14px;
  height: 14px;
  stroke: var(--mid-gray);
  transition: stroke var(--duration-fast) ease;
}

/* Selected state */
.rsvp-toggle-option input[type="radio"]:checked + .rsvp-toggle-face {
  border-color: var(--accent);
  background: var(--accent-light);
  color: var(--dark);
}

.rsvp-toggle-option input[type="radio"]:checked + .rsvp-toggle-face .rsvp-toggle-icon {
  background: var(--accent);
  border-color: var(--accent);
}

.rsvp-toggle-option input[type="radio"]:checked + .rsvp-toggle-face .rsvp-toggle-icon svg {
  stroke: var(--white);
}

/* Focus ring on the face (keyboard nav) */
.rsvp-toggle-option input[type="radio"]:focus-visible + .rsvp-toggle-face {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

@media (hover: hover) {
  .rsvp-toggle-face:hover {
    border-color: var(--accent);
  }
}

/* ── Fieldsets & legends ── */
.rsvp-fieldset {
  border: none;
  padding: 0;
  margin: 0 0 28px;
}

.rsvp-legend {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--mid-gray);
  margin-bottom: 16px;
  display: block;
}

/* ── Attending / Declining field groups ── */
.rsvp-attending-fields,
.rsvp-declining-fields {
  display: none;
}

.rsvp-attending-fields.visible,
.rsvp-declining-fields.visible {
  display: block;
  animation: rsvp-fields-in 0.4s var(--ease-out-expo) both;
}

@keyframes rsvp-fields-in {
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* ── Individual fields ── */
.rsvp-field {
  margin-bottom: 28px;
}

.rsvp-field-label {
  display: block;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--mid-gray);
  margin-bottom: 10px;
}

.rsvp-field-input {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.95rem;
  font-weight: 300;
  color: var(--dark);
  width: 100%;
  padding: 12px 0;
  border: none;
  border-bottom: 1px solid var(--light-gray);
  background: transparent;
  outline: none;
  transition: border-color var(--duration-fast) ease;
  border-radius: 0;
  -webkit-appearance: none;
}

.rsvp-field-input::placeholder {
  color: var(--mid-gray);
  opacity: 0.5;
}

.rsvp-field-input:focus {
  border-bottom-color: var(--accent);
}

.rsvp-field-input.error {
  border-bottom-color: #C0392B;
}

.rsvp-field-textarea {
  resize: vertical;
  min-height: 72px;
  padding: 8px 0;
  line-height: 1.6;
}

.rsvp-field-error {
  display: block;
  font-size: 0.78rem;
  color: #C0392B;
  margin-top: 6px;
  min-height: 18px;
}

/* ── Guest stepper ── */
.rsvp-stepper {
  display: flex;
  align-items: center;
  gap: 0;
  border-bottom: 1px solid var(--light-gray);
  padding: 4px 0;
}

.rsvp-stepper-btn {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  cursor: pointer;
  border-radius: var(--radius-sm);
  transition: background var(--duration-fast) ease;
  flex-shrink: 0;
  /* tap target */
  min-width: 48px;
  min-height: 48px;
}

.rsvp-stepper-btn svg {
  width: 16px;
  height: 16px;
  stroke: var(--accent);
}

@media (hover: hover) {
  .rsvp-stepper-btn:hover {
    background: var(--accent-light);
  }
}

.rsvp-stepper-btn:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.rsvp-stepper-value {
  flex: 1;
  text-align: center;
  font-family: 'Cormorant Garamond', serif;
  font-weight: 300;
  font-size: 1.6rem;
  color: var(--dark);
  line-height: 1;
}

/* ── Meal radio options ── */
.rsvp-radio-group {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.rsvp-radio-option {
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9rem;
  font-weight: 300;
  color: var(--dark);
  user-select: none;
  min-height: 48px;
}

.rsvp-radio-option input[type="radio"] {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
}

.rsvp-radio-indicator {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 1px solid var(--light-gray);
  flex-shrink: 0;
  position: relative;
  transition: border-color var(--duration-fast) ease;
}

.rsvp-radio-indicator::after {
  content: '';
  position: absolute;
  inset: 4px;
  border-radius: 50%;
  background: var(--accent);
  opacity: 0;
  transform: scale(0);
  transition: opacity var(--duration-fast) ease,
              transform var(--duration-fast) var(--ease-out-expo);
}

.rsvp-radio-option input[type="radio"]:checked ~ .rsvp-radio-indicator {
  border-color: var(--accent);
}

.rsvp-radio-option input[type="radio"]:checked ~ .rsvp-radio-indicator::after {
  opacity: 1;
  transform: scale(1);
}

.rsvp-radio-option input[type="radio"]:focus-visible ~ .rsvp-radio-indicator {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}

/* ── Submit button ── */
.rsvp-submit-btn {
  width: 100%;
  height: 52px;
  margin-top: 8px;
  background: var(--dark);
  color: var(--white);
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
  font-size: 0.78rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  border: none;
  border-radius: var(--radius-sm);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  transition: background var(--duration-fast) ease,
              transform var(--duration-fast) ease;
}

.rsvp-submit-icon {
  width: 16px;
  height: 16px;
  stroke: currentColor;
  transition: transform var(--duration-fast) ease;
}

@media (hover: hover) {
  .rsvp-submit-btn:hover {
    background: var(--accent);
  }
  .rsvp-submit-btn:hover .rsvp-submit-icon {
    transform: translateX(3px);
  }
}

.rsvp-submit-btn:active {
  transform: scale(0.99);
}

.rsvp-submit-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.rsvp-form-error {
  margin-top: 12px;
  font-size: 0.82rem;
  color: #C0392B;
  text-align: center;
  min-height: 20px;
}

/* ── Success state ── */
.rsvp-success {
  display: none;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 16px;
  padding: 40px 20px;
}

.rsvp-success[aria-hidden="false"] {
  display: flex;
  animation: rsvp-fields-in 0.6s var(--ease-out-expo) both;
}

.rsvp-success__icon svg {
  width: 64px;
  height: 64px;
}

.rsvp-success__heading {
  font-family: 'Cormorant Garamond', serif;
  font-weight: 300;
  font-size: 2rem;
  color: var(--dark);
}

.rsvp-success__body {
  font-family: 'DM Sans', sans-serif;
  font-weight: 300;
  font-size: 0.95rem;
  line-height: 1.75;
  color: var(--mid-gray);
  max-width: 300px;
}

/* Mobile RSVP */
@media (max-width: 480px) {
  .rsvp-toggle-face {
    padding: 16px 8px;
    font-size: 0.78rem;
    min-height: 76px;
  }

  .rsvp {
    padding: 60px 20px;
  }
}
```

### 3.4 RSVP JavaScript

This handles the conditional field visibility, stepper, validation, and a Google Forms POST (no server needed — couple creates a Google Form, gets the prefilled URL endpoint).

```js
/* ───────── RSVP ───────── */

// Google Forms submission endpoint
// Couple: create a Google Form, share prefill URL, replace with form action URL
// Leave blank to simulate submission
const RSVP_ENDPOINT = '';

var rsvpForm          = document.getElementById('rsvp-form');
var rsvpAttending     = document.getElementById('rsvp-attending-fields');
var rsvpDeclining     = document.getElementById('rsvp-declining-fields');
var rsvpSubmit        = document.getElementById('rsvp-submit');
var rsvpSuccess       = document.getElementById('rsvp-success');
var rsvpSuccessBody   = document.getElementById('rsvp-success-body');
var rsvpFormError     = document.getElementById('rsvp-form-error');
var rsvpGuestCount    = document.getElementById('rsvp-guest-count');
var rsvpGuestsOutput  = document.getElementById('rsvp-guests');
var guestCount        = 1;

/* Attendance toggle */
document.querySelectorAll('input[name="attendance"]').forEach(function(radio) {
  radio.addEventListener('change', function() {
    rsvpFormError.textContent = '';
    if (this.value === 'yes') {
      rsvpAttending.classList.add('visible');
      rsvpDeclining.classList.remove('visible');
    } else {
      rsvpAttending.classList.remove('visible');
      rsvpDeclining.classList.add('visible');
    }
  });
});

/* Guest stepper */
document.getElementById('rsvp-minus').addEventListener('click', function() {
  if (guestCount > 1) {
    guestCount--;
    rsvpGuestsOutput.textContent = guestCount;
    rsvpGuestCount.value = guestCount;
  }
});

document.getElementById('rsvp-plus').addEventListener('click', function() {
  if (guestCount < 10) {
    guestCount++;
    rsvpGuestsOutput.textContent = guestCount;
    rsvpGuestCount.value = guestCount;
  }
});

/* Form submission */
rsvpForm.addEventListener('submit', function(e) {
  e.preventDefault();
  rsvpFormError.textContent = '';

  var attendance = rsvpForm.querySelector('input[name="attendance"]:checked');
  if (!attendance) {
    rsvpFormError.textContent = 'Please let us know if you\'ll be joining us.';
    return;
  }

  if (attendance.value === 'yes') {
    var nameInput = document.getElementById('rsvp-name');
    if (!nameInput.value.trim()) {
      nameInput.classList.add('error');
      document.getElementById('rsvp-name-error').textContent = 'Please enter your name.';
      nameInput.focus();
      return;
    } else {
      nameInput.classList.remove('error');
      document.getElementById('rsvp-name-error').textContent = '';
    }
  }

  rsvpSubmit.disabled = true;

  /* Simulate or real submission */
  var submitPromise;
  if (!RSVP_ENDPOINT) {
    submitPromise = new Promise(function(resolve) { setTimeout(resolve, 800); });
  } else {
    var data = new FormData(rsvpForm);
    submitPromise = fetch(RSVP_ENDPOINT, { method: 'POST', body: data })
      .then(function(res) { if (!res.ok) throw new Error('Network error'); });
  }

  submitPromise.then(function() {
    var isAttending = rsvpForm.querySelector('input[name="attendance"]:checked').value === 'yes';
    rsvpSuccessBody.textContent = isAttending
      ? 'We can\'t wait to celebrate with you in Cyprus.'
      : 'We\'ll miss you — thank you for letting us know.';
    rsvpForm.style.display = 'none';
    rsvpSuccess.setAttribute('aria-hidden', 'false');
  }).catch(function() {
    rsvpFormError.textContent = 'Something went wrong. Please try again or reach out to us directly.';
    rsvpSubmit.disabled = false;
  });
});
```

---

## PART 4 — GALLERY / OUR STORY UPGRADE

### 4.1 Our Story Narrative Timeline

Replace the current 2-column photo placeholder grid with a narrative editorial timeline. Each "moment" has a year/label, caption text, and a photo slot (portrait or landscape). The couple adds real images by replacing placeholder divs with `<img>` tags.

```html
<section class="gallery" id="story" aria-label="Our story">
  <div class="gallery-inner">
    <h2 class="section-label reveal">Our Story</h2>
    <p class="gallery-subtitle reveal">A few chapters of our favourite adventure</p>

    <div class="story-timeline">

      <!-- Moment 1 -->
      <article class="story-moment reveal" data-delay="0">
        <div class="story-moment__meta">
          <span class="story-moment__year">[YEAR]</span>
          <span class="story-moment__label">[e.g. How We Met]</span>
        </div>
        <div class="story-moment__body">
          <div class="story-moment__photo story-moment__photo--portrait" aria-label="Photo: [describe]">
            <!-- Replace with: <img src="..." alt="..." loading="lazy"> -->
            <div class="photo-placeholder-inner" aria-hidden="true">
              <svg viewBox="0 0 24 24" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>
            </div>
          </div>
          <p class="story-moment__caption">[Add a short caption about this moment — one or two warm sentences.]</p>
        </div>
      </article>

      <!-- Moment 2 — landscape, right-aligned -->
      <article class="story-moment story-moment--right reveal" data-delay="100">
        <div class="story-moment__meta">
          <span class="story-moment__year">[YEAR]</span>
          <span class="story-moment__label">[e.g. First Trip Together]</span>
        </div>
        <div class="story-moment__body">
          <div class="story-moment__photo story-moment__photo--landscape" aria-label="Photo: [describe]">
            <div class="photo-placeholder-inner" aria-hidden="true">
              <svg viewBox="0 0 24 24" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>
            </div>
          </div>
          <p class="story-moment__caption">[Add a short caption about this moment.]</p>
        </div>
      </article>

      <!-- Moment 3 -->
      <article class="story-moment reveal" data-delay="0">
        <div class="story-moment__meta">
          <span class="story-moment__year">[YEAR]</span>
          <span class="story-moment__label">[e.g. The Proposal]</span>
        </div>
        <div class="story-moment__body">
          <div class="story-moment__photo story-moment__photo--square" aria-label="Photo: [describe]">
            <div class="photo-placeholder-inner" aria-hidden="true">
              <svg viewBox="0 0 24 24" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>
            </div>
          </div>
          <p class="story-moment__caption">[Add a short caption about this moment.]</p>
        </div>
      </article>

      <!-- Moment 4 — landscape, right-aligned -->
      <article class="story-moment story-moment--right reveal" data-delay="100">
        <div class="story-moment__meta">
          <span class="story-moment__year">[YEAR]</span>
          <span class="story-moment__label">[e.g. Now &amp; Always]</span>
        </div>
        <div class="story-moment__body">
          <div class="story-moment__photo story-moment__photo--portrait" aria-label="Photo: [describe]">
            <div class="photo-placeholder-inner" aria-hidden="true">
              <svg viewBox="0 0 24 24" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>
            </div>
          </div>
          <p class="story-moment__caption">[Add a short caption about this moment.]</p>
        </div>
      </article>

    </div><!-- /story-timeline -->
  </div>
</section>
```

### 4.2 Story Timeline CSS

Remove the old `.gallery-grid`, `.gallery-col`, `.photo-placeholder` rules and replace with:

```css
/* ───────── Our Story Timeline ───────── */
.gallery-inner {
  max-width: 880px;
}

.gallery-subtitle {
  max-width: 400px;
}

.story-timeline {
  display: flex;
  flex-direction: column;
  gap: 72px;
  margin-top: 64px;
}

/* Individual moment */
.story-moment {
  display: grid;
  grid-template-columns: 120px 1fr;
  gap: 32px 48px;
  align-items: start;
}

.story-moment--right {
  direction: rtl; /* Mirror layout: photo on right */
}

.story-moment--right > * {
  direction: ltr;
}

/* Meta column (year + label) */
.story-moment__meta {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding-top: 8px;
  text-align: right;
}

.story-moment--right .story-moment__meta {
  text-align: left;
}

.story-moment__year {
  font-family: 'Cormorant Garamond', serif;
  font-weight: 300;
  font-style: italic;
  font-size: 2rem;
  color: var(--accent);
  line-height: 1;
}

.story-moment__label {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.65rem;
  font-weight: 400;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--mid-gray);
}

/* Photo + caption body */
.story-moment__body {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* Photo slot */
.story-moment__photo {
  border-radius: var(--radius-md);
  overflow: hidden;
  background: var(--light-gray);
  cursor: pointer;
  position: relative;
}

.story-moment__photo--portrait  { aspect-ratio: 4/5;  max-width: 320px; }
.story-moment__photo--landscape { aspect-ratio: 3/2;  max-width: 520px; }
.story-moment__photo--square    { aspect-ratio: 1/1;  max-width: 360px; }

.story-moment__photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform var(--duration-slow) var(--ease-out-expo);
}

@media (hover: hover) {
  .story-moment__photo:hover img {
    transform: scale(1.04);
  }
}

/* Placeholder inner (removed when couple adds real image) */
.photo-placeholder-inner {
  width: 100%;
  height: 100%;
  min-height: 200px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
}

.photo-placeholder-inner svg {
  width: 28px;
  height: 28px;
  stroke: var(--mid-gray);
  fill: none;
}

/* Caption */
.story-moment__caption {
  font-family: 'DM Sans', sans-serif;
  font-weight: 300;
  font-size: 0.92rem;
  line-height: 1.75;
  color: var(--mid-gray);
  max-width: 380px;
}

/* Mobile: stack vertically */
@media (max-width: 640px) {
  .story-moment,
  .story-moment--right {
    grid-template-columns: 1fr;
    direction: ltr;
    gap: 16px;
  }

  .story-moment__meta {
    text-align: left;
    flex-direction: row;
    align-items: baseline;
    gap: 12px;
  }

  .story-moment__photo--portrait,
  .story-moment__photo--landscape,
  .story-moment__photo--square {
    max-width: 100%;
  }

  .story-timeline {
    gap: 48px;
    margin-top: 40px;
  }
}
```

### 4.3 Lightbox

A zero-dependency, keyboard-navigable, swipe-enabled lightbox. Activates when a `.story-moment__photo` with an `<img>` is clicked.

HTML — insert once, just before `</body>`:

```html
<!-- ═══════ Lightbox ═══════ -->
<div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" aria-hidden="true">
  <button class="lightbox__close" id="lightbox-close" aria-label="Close photo viewer">
    <svg viewBox="0 0 24 24" fill="none" stroke-width="1.2" stroke-linecap="round"><line x1="4" y1="4" x2="20" y2="20"/><line x1="20" y1="4" x2="4" y2="20"/></svg>
  </button>
  <button class="lightbox__nav lightbox__nav--prev" id="lightbox-prev" aria-label="Previous photo">
    <svg viewBox="0 0 24 24" fill="none" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
  </button>
  <div class="lightbox__stage" id="lightbox-stage" aria-live="polite">
    <img class="lightbox__img" id="lightbox-img" src="" alt="">
    <p class="lightbox__caption" id="lightbox-caption"></p>
  </div>
  <button class="lightbox__nav lightbox__nav--next" id="lightbox-next" aria-label="Next photo">
    <svg viewBox="0 0 24 24" fill="none" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
  </button>
  <div class="lightbox__counter" id="lightbox-counter" aria-hidden="true"></div>
</div>
```

CSS:

```css
/* ───────── Lightbox ───────── */
.lightbox {
  position: fixed;
  inset: 0;
  z-index: 500;
  background: rgba(26, 26, 24, 0.96);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.3s ease;
}

.lightbox[aria-hidden="false"] {
  opacity: 1;
  pointer-events: all;
}

.lightbox__stage {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 0 72px;
  max-width: 100%;
  max-height: 100%;
}

.lightbox__img {
  max-width: 90vw;
  max-height: 80vh;
  object-fit: contain;
  border-radius: var(--radius-sm);
  /* Fade + scale in */
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.lightbox__img.transitioning {
  opacity: 0;
  transform: scale(0.97);
}

.lightbox__caption {
  font-family: 'DM Sans', sans-serif;
  font-weight: 300;
  font-size: 0.82rem;
  color: rgba(255,255,255,0.55);
  text-align: center;
  max-width: 480px;
  letter-spacing: 0.03em;
}

.lightbox__close {
  position: absolute;
  top: 20px;
  right: 20px;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255,255,255,0.08);
  border: none;
  border-radius: 50%;
  cursor: pointer;
  transition: background 0.2s ease;
}

.lightbox__close svg {
  width: 16px;
  height: 16px;
  stroke: rgba(255,255,255,0.8);
}

@media (hover: hover) {
  .lightbox__close:hover {
    background: rgba(255,255,255,0.15);
  }
}

.lightbox__nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 52px;
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255,255,255,0.08);
  border: none;
  border-radius: 50%;
  cursor: pointer;
  transition: background 0.2s ease, opacity 0.2s ease;
}

.lightbox__nav--prev { left: 16px; }
.lightbox__nav--next { right: 16px; }

.lightbox__nav svg {
  width: 20px;
  height: 20px;
  stroke: rgba(255,255,255,0.8);
}

.lightbox__nav:disabled {
  opacity: 0.2;
  cursor: not-allowed;
}

@media (hover: hover) {
  .lightbox__nav:not(:disabled):hover {
    background: rgba(255,255,255,0.18);
  }
}

.lightbox__counter {
  position: absolute;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  font-family: 'DM Sans', sans-serif;
  font-size: 0.72rem;
  font-weight: 300;
  letter-spacing: 0.15em;
  color: rgba(255,255,255,0.4);
}

/* Focus visible in lightbox */
.lightbox__close:focus-visible,
.lightbox__nav:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
```

JavaScript (add to main script block):

```js
/* ───────── Lightbox ───────── */
(function() {
  var lightbox     = document.getElementById('lightbox');
  var lightboxImg  = document.getElementById('lightbox-img');
  var lightboxCap  = document.getElementById('lightbox-caption');
  var lightboxCounter = document.getElementById('lightbox-counter');
  var btnClose     = document.getElementById('lightbox-close');
  var btnPrev      = document.getElementById('lightbox-prev');
  var btnNext      = document.getElementById('lightbox-next');

  var images = []; // Array of { src, alt, caption }
  var currentIndex = 0;

  function buildImageList() {
    images = [];
    document.querySelectorAll('.story-moment__photo img').forEach(function(img) {
      var caption = img.closest('.story-moment__body')
        ? img.closest('.story-moment__body').querySelector('.story-moment__caption')
        : null;
      images.push({
        src:     img.src,
        alt:     img.alt || '',
        caption: caption ? caption.textContent.trim() : ''
      });
      img.closest('.story-moment__photo').setAttribute('data-lightbox-index', images.length - 1);
    });
  }

  function showImage(index) {
    if (index < 0 || index >= images.length) return;
    currentIndex = index;
    var data = images[index];

    lightboxImg.classList.add('transitioning');
    setTimeout(function() {
      lightboxImg.src = data.src;
      lightboxImg.alt = data.alt;
      lightboxCap.textContent = data.caption;
      lightboxCounter.textContent = (index + 1) + ' / ' + images.length;
      btnPrev.disabled = index === 0;
      btnNext.disabled = index === images.length - 1;
      lightboxImg.classList.remove('transitioning');
    }, 250);
  }

  function openLightbox(index) {
    buildImageList();
    if (images.length === 0) return;
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    showImage(index);
    btnClose.focus();
  }

  function closeLightbox() {
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lightboxImg.src = '';
  }

  // Click on story photos
  document.querySelectorAll('.story-moment__photo').forEach(function(photo) {
    photo.addEventListener('click', function() {
      var idx = parseInt(photo.getAttribute('data-lightbox-index'), 10);
      if (!isNaN(idx)) openLightbox(idx);
    });
  });

  btnClose.addEventListener('click', closeLightbox);
  btnPrev.addEventListener('click', function() { showImage(currentIndex - 1); });
  btnNext.addEventListener('click', function() { showImage(currentIndex + 1); });

  // Backdrop click
  lightbox.addEventListener('click', function(e) {
    if (e.target === lightbox) closeLightbox();
  });

  // Keyboard
  document.addEventListener('keydown', function(e) {
    if (lightbox.getAttribute('aria-hidden') === 'true') return;
    if (e.key === 'Escape')      closeLightbox();
    if (e.key === 'ArrowLeft')   showImage(currentIndex - 1);
    if (e.key === 'ArrowRight')  showImage(currentIndex + 1);
  });

  // Touch swipe
  var touchStartX = 0;
  lightbox.addEventListener('touchstart', function(e) {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });

  lightbox.addEventListener('touchend', function(e) {
    var dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) {
      dx < 0 ? showImage(currentIndex + 1) : showImage(currentIndex - 1);
    }
  }, { passive: true });
})();
```

---

## PART 5 — SCHEDULE ENHANCEMENT

### 5.1 Elevated Timeline Layout

Replace the current left-border dot approach with a centred vertical axis and alternating event cards (desktop), collapsing to a single-side layout on mobile. Each event gets an illustrated icon marker.

HTML — replace the existing `.timeline` block entirely:

```html
<div class="timeline-v2">

  <div class="timeline-v2__item reveal" data-delay="0">
    <div class="timeline-v2__time-col">
      <p class="timeline-v2__time">15:00</p>
    </div>
    <div class="timeline-v2__axis">
      <div class="timeline-v2__node" aria-hidden="true">
        <!-- Ring icon: groom's rings -->
        <svg viewBox="0 0 24 24" fill="none" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="9" cy="12" r="5"/>
          <circle cx="15" cy="12" r="5"/>
        </svg>
      </div>
      <div class="timeline-v2__line" aria-hidden="true"></div>
    </div>
    <div class="timeline-v2__card">
      <p class="timeline-v2__title">Groom's Preparation</p>
      <p class="timeline-v2__desc">The groom gets ready surrounded by his closest family and friends</p>
    </div>
  </div>

  <div class="timeline-v2__item reveal" data-delay="100">
    <div class="timeline-v2__time-col">
      <p class="timeline-v2__time">16:30</p>
    </div>
    <div class="timeline-v2__axis">
      <div class="timeline-v2__node" aria-hidden="true">
        <!-- Flower/bouquet icon: bride -->
        <svg viewBox="0 0 24 24" fill="none" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="10" r="3"/>
          <path d="M12 13v5"/>
          <path d="M9 10 Q6 7 9 4 Q12 7 12 10"/>
          <path d="M15 10 Q18 7 15 4 Q12 7 12 10"/>
          <path d="M10 11 Q7 14 4 12 Q7 9 10 11"/>
          <path d="M14 11 Q17 14 20 12 Q17 9 14 11"/>
        </svg>
      </div>
      <div class="timeline-v2__line" aria-hidden="true"></div>
    </div>
    <div class="timeline-v2__card">
      <p class="timeline-v2__title">Bride's Preparation</p>
      <p class="timeline-v2__desc">The bride gets ready — hair, makeup, and the final beautiful details</p>
    </div>
  </div>

  <div class="timeline-v2__item reveal" data-delay="200">
    <div class="timeline-v2__time-col">
      <p class="timeline-v2__time">18:00</p>
    </div>
    <div class="timeline-v2__axis">
      <div class="timeline-v2__node timeline-v2__node--ceremony" aria-hidden="true">
        <!-- Cross / church -->
        <svg viewBox="0 0 24 24" fill="none" stroke-width="1" stroke-linecap="round">
          <line x1="12" y1="3" x2="12" y2="21"/>
          <line x1="7" y1="8" x2="17" y2="8"/>
        </svg>
      </div>
      <div class="timeline-v2__line" aria-hidden="true"></div>
    </div>
    <div class="timeline-v2__card timeline-v2__card--featured">
      <p class="timeline-v2__title">The Ceremony</p>
      <p class="timeline-v2__desc">Church ceremony — join us as Neofytos and Tatiana exchange their vows</p>
    </div>
  </div>

  <div class="timeline-v2__item reveal" data-delay="300">
    <div class="timeline-v2__time-col">
      <p class="timeline-v2__time">20:00</p>
    </div>
    <div class="timeline-v2__axis">
      <div class="timeline-v2__node" aria-hidden="true">
        <!-- Clinking glasses -->
        <svg viewBox="0 0 24 24" fill="none" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">
          <path d="M8 3 L5 15 L10 15 Z"/>
          <path d="M16 3 L19 15 L14 15 Z"/>
          <line x1="7.5" y1="15" x2="7.5" y2="21"/>
          <line x1="16.5" y1="15" x2="16.5" y2="21"/>
          <line x1="5" y1="21" x2="10" y2="21"/>
          <line x1="14" y1="21" x2="19" y2="21"/>
        </svg>
      </div>
      <div class="timeline-v2__line" aria-hidden="true"></div>
    </div>
    <div class="timeline-v2__card">
      <p class="timeline-v2__title">Welcome &amp; Buffet</p>
      <p class="timeline-v2__desc">Doors open at Anamnisis Hall. Enjoy the buffet, drinks, and good company</p>
    </div>
  </div>

  <div class="timeline-v2__item reveal" data-delay="400">
    <div class="timeline-v2__time-col">
      <p class="timeline-v2__time">21:30</p>
    </div>
    <div class="timeline-v2__axis">
      <div class="timeline-v2__node" aria-hidden="true">
        <!-- Music note -->
        <svg viewBox="0 0 24 24" fill="none" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">
          <path d="M9 18V5l12-2v13"/>
          <circle cx="6" cy="18" r="3"/>
          <circle cx="18" cy="16" r="3"/>
        </svg>
      </div>
      <!-- No line on last item -->
    </div>
    <div class="timeline-v2__card">
      <p class="timeline-v2__title">First Dance &amp; Celebration</p>
      <p class="timeline-v2__desc">The first dance begins — and then the party. Dance with us until the night ends</p>
    </div>
  </div>

</div>
```

CSS:

```css
/* ───────── Schedule v2 ───────── */
.timeline-v2 {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.timeline-v2__item {
  display: grid;
  grid-template-columns: 64px 48px 1fr;
  gap: 0 16px;
  align-items: start;
}

/* Time column */
.timeline-v2__time-col {
  padding-top: 12px;
  text-align: right;
}

.timeline-v2__time {
  font-family: 'Cormorant Garamond', serif;
  font-weight: 300;
  font-size: 1.4rem;
  color: var(--accent);
  line-height: 1;
  white-space: nowrap;
}

/* Axis: node + connecting line */
.timeline-v2__axis {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0;
}

.timeline-v2__node {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid var(--light-gray);
  background: var(--white);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: border-color 0.3s ease, background 0.3s ease;
  z-index: 1;
}

.timeline-v2__node svg {
  width: 16px;
  height: 16px;
  stroke: var(--mid-gray);
  transition: stroke 0.3s ease;
}

/* Ceremony node is larger + accent-filled */
.timeline-v2__node--ceremony {
  width: 48px;
  height: 48px;
  border-color: var(--accent);
  background: var(--accent-light);
}

.timeline-v2__node--ceremony svg {
  width: 18px;
  height: 18px;
  stroke: var(--accent);
}

/* Connecting line */
.timeline-v2__line {
  width: 1px;
  flex: 1;
  min-height: 40px;
  background: var(--light-gray);
}

/* Card */
.timeline-v2__card {
  padding: 10px 0 40px;
}

.timeline-v2__title {
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
  font-size: 0.85rem;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--dark);
  margin-bottom: 8px;
}

.timeline-v2__desc {
  font-family: 'DM Sans', sans-serif;
  font-weight: 300;
  font-size: 0.88rem;
  line-height: 1.7;
  color: var(--mid-gray);
}

/* Featured card: ceremony */
.timeline-v2__card--featured .timeline-v2__title {
  color: var(--accent);
}

/* Hover: light the node */
@media (hover: hover) {
  .timeline-v2__item:hover .timeline-v2__node {
    border-color: var(--accent);
    background: var(--accent-light);
  }
  .timeline-v2__item:hover .timeline-v2__node svg {
    stroke: var(--accent);
  }
}

/* Mobile: collapse time into card */
@media (max-width: 480px) {
  .timeline-v2__item {
    grid-template-columns: 36px 1fr;
    gap: 0 12px;
  }

  .timeline-v2__time-col {
    display: none;
  }

  .timeline-v2__time-col-inline {
    display: block;
    font-family: 'Cormorant Garamond', serif;
    font-weight: 300;
    font-size: 1rem;
    color: var(--accent);
    margin-bottom: 4px;
  }

  .timeline-v2__node {
    width: 32px;
    height: 32px;
  }

  .timeline-v2__node svg {
    width: 13px;
    height: 13px;
  }
}
```

For mobile, add the time inline inside each `.timeline-v2__card` as a `<p class="timeline-v2__time-col-inline">15:00</p>` before the title. This is hidden on desktop via CSS and visible on mobile.

---

## PART 6 — UPLOAD SECTION POLISH

### 6.1 Guest Photo Wall

Below the upload card, add a live-loading community photo wall showing the most recently uploaded photos from Firebase Storage. This gives the upload section a visual payoff — guests can immediately see contributions from others.

HTML — insert after `.upload-card`:

```html
<!-- Guest Photo Wall -->
<div class="photo-wall" id="photo-wall">
  <p class="photo-wall__heading reveal">From Our Guests</p>
  <p class="photo-wall__sub reveal">Photos shared by everyone celebrating with us</p>
  <div class="photo-wall__grid" id="photo-wall-grid" aria-label="Guest photos">
    <!-- Populated by JS from Firebase Storage -->
    <!-- Skeleton loading state shown initially -->
    <div class="photo-wall__skeleton" aria-hidden="true"></div>
    <div class="photo-wall__skeleton" aria-hidden="true"></div>
    <div class="photo-wall__skeleton" aria-hidden="true"></div>
    <div class="photo-wall__skeleton" aria-hidden="true"></div>
    <div class="photo-wall__skeleton" aria-hidden="true"></div>
    <div class="photo-wall__skeleton" aria-hidden="true"></div>
  </div>
  <p class="photo-wall__empty" id="photo-wall-empty" style="display:none">
    Be the first to share a memory from our day
  </p>
</div>
```

CSS:

```css
/* ───────── Guest Photo Wall ───────── */
.photo-wall {
  margin-top: 64px;
  max-width: 680px;
  margin-left: auto;
  margin-right: auto;
}

.photo-wall__heading {
  font-family: 'Cormorant Garamond', serif;
  font-weight: 300;
  font-size: 1.8rem;
  color: var(--dark);
  text-align: center;
  margin-bottom: 8px;
}

.photo-wall__sub {
  font-family: 'DM Sans', sans-serif;
  font-weight: 300;
  font-size: 0.88rem;
  color: var(--mid-gray);
  text-align: center;
  margin-bottom: 32px;
}

.photo-wall__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

/* Skeleton loading tiles */
.photo-wall__skeleton {
  aspect-ratio: 1/1;
  background: var(--light-gray);
  border-radius: var(--radius-md);
  animation: skeleton-pulse 1.6s ease-in-out infinite;
}

.photo-wall__skeleton:nth-child(2) { animation-delay: 0.15s; }
.photo-wall__skeleton:nth-child(3) { animation-delay: 0.30s; }
.photo-wall__skeleton:nth-child(4) { animation-delay: 0.45s; }
.photo-wall__skeleton:nth-child(5) { animation-delay: 0.60s; }
.photo-wall__skeleton:nth-child(6) { animation-delay: 0.75s; }

@keyframes skeleton-pulse {
  0%, 100% { opacity: 0.5; }
  50%       { opacity: 1; }
}

/* Real photos */
.photo-wall__item {
  aspect-ratio: 1/1;
  border-radius: var(--radius-md);
  overflow: hidden;
  cursor: pointer;
  position: relative;
  background: var(--light-gray);
}

.photo-wall__item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform var(--duration-slow) var(--ease-out-expo);
}

@media (hover: hover) {
  .photo-wall__item:hover img {
    transform: scale(1.06);
  }
}

/* Guest name badge on hover */
.photo-wall__item::after {
  content: attr(data-guest);
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 20px 10px 8px;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.7rem;
  font-weight: 300;
  color: white;
  background: linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 100%);
  opacity: 0;
  transition: opacity 0.3s ease;
}

@media (hover: hover) {
  .photo-wall__item:hover::after {
    opacity: 1;
  }
}

.photo-wall__empty {
  font-family: 'DM Sans', sans-serif;
  font-weight: 300;
  font-size: 0.9rem;
  color: var(--mid-gray);
  text-align: center;
  padding: 40px 0;
}

/* Mobile: 2 columns */
@media (max-width: 480px) {
  .photo-wall__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
```

JavaScript — add to the Firebase module `<script type="module">` block, after Firebase initialisation:

```js
/* ── Load Guest Photo Wall ── */
import { listAll, getDownloadURL, ref as storageRef }
  from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-storage.js';

var photoWallGrid  = document.getElementById('photo-wall-grid');
var photoWallEmpty = document.getElementById('photo-wall-empty');
var MAX_WALL_PHOTOS = 12;

async function loadPhotoWall() {
  if (!storage) {
    // No Firebase — hide skeletons
    if (photoWallGrid) {
      photoWallGrid.innerHTML = '';
      photoWallEmpty.style.display = 'block';
    }
    return;
  }

  try {
    var uploadsRef = storageRef(storage, 'uploads');
    var guestFolders = await listAll(uploadsRef);

    var allFiles = [];
    for (var folder of guestFolders.prefixes) {
      var folderContents = await listAll(folder);
      // Only images (exclude videos for the wall)
      var imageFiles = folderContents.items.filter(function(item) {
        var name = item.name.toLowerCase();
        return name.endsWith('.jpg') || name.endsWith('.jpeg')
            || name.endsWith('.png') || name.endsWith('.webp')
            || name.endsWith('.heic');
      });
      // Capture guest name from folder name
      imageFiles.forEach(function(file) {
        allFiles.push({ ref: file, guestName: folder.name.replace(/_/g, ' ') });
      });
    }

    if (allFiles.length === 0) {
      photoWallGrid.innerHTML = '';
      photoWallEmpty.style.display = 'block';
      return;
    }

    // Shuffle and take up to MAX_WALL_PHOTOS
    allFiles.sort(function() { return Math.random() - 0.5; });
    var selected = allFiles.slice(0, MAX_WALL_PHOTOS);

    // Fetch download URLs
    var urlPromises = selected.map(function(f) {
      return getDownloadURL(f.ref).then(function(url) {
        return { url: url, guestName: f.guestName };
      });
    });

    var results = await Promise.all(urlPromises);

    // Clear skeletons
    photoWallGrid.innerHTML = '';

    results.forEach(function(result) {
      var item = document.createElement('div');
      item.className = 'photo-wall__item';
      item.setAttribute('data-guest', result.guestName);
      item.setAttribute('tabindex', '0');
      item.setAttribute('role', 'img');
      item.setAttribute('aria-label', 'Photo by ' + result.guestName);

      var img = document.createElement('img');
      img.src = result.url;
      img.alt = 'Wedding photo shared by ' + result.guestName;
      img.loading = 'lazy';
      item.appendChild(img);
      photoWallGrid.appendChild(item);
    });

  } catch (err) {
    console.error('Photo wall load error:', err);
    photoWallGrid.innerHTML = '';
    photoWallEmpty.style.display = 'block';
  }
}

loadPhotoWall();
```

### 6.2 Upload Section Visual Improvements

Update the existing upload section copy and add a "wave" after successful upload:

**Copy changes:**

In the HTML, replace:
- `"Capture the moment"` heading with: `"Share Your Moments"`
- Body paragraph with: `"No app, no account. Tap to add your photos and they'll go straight to our private collection. Every angle of the day is a gift."`
- Success title `"Thank you!"` with: `"Your photos are with us"`
- Success text with: `"Thank you for sharing your view of our day. It means everything."`

**Upload success animation:**

Add this CSS:
```css
/* Confetti burst on upload success */
.upload-success.show .upload-success-title {
  animation: success-bounce 0.6s var(--ease-out-expo) both;
  animation-delay: 0.1s;
}

@keyframes success-bounce {
  0%   { opacity: 0; transform: scale(0.8) translateY(8px); }
  60%  { transform: scale(1.04) translateY(-2px); }
  100% { opacity: 1; transform: scale(1) translateY(0); }
}

.upload-success.show svg {
  animation: success-bounce 0.5s var(--ease-out-expo) both;
}

.upload-success.show .upload-success-text {
  animation: success-bounce 0.5s var(--ease-out-expo) both;
  animation-delay: 0.2s;
}
```

Also call `loadPhotoWall()` again after a successful upload so the wall refreshes:

In the `window.showSuccess` function, after showing the success state, add:
```js
// Refresh photo wall after upload
setTimeout(function() {
  if (typeof loadPhotoWall === 'function') loadPhotoWall();
}, 2000); // 2s delay — give Firebase time to process
```

Since `loadPhotoWall` is defined inside the module, expose it the same way `showSuccess` is exposed:
```js
window.loadPhotoWall = loadPhotoWall;
```

Then inside `window.showSuccess`, the call works across the module boundary.

---

## PART 7 — MICRO-INTERACTIONS & ANIMATION SPECIFICATIONS

### 7.1 Complete Animation Inventory

All animations must be wrapped in:
```css
@media (prefers-reduced-motion: reduce) {
  /* Disable all non-essential motion */
  .reveal { transition: none; opacity: 1; transform: none; }
  .hero__bg-canvas { display: none; }
  .countdown-number { transition: none; }
  .lightbox__img { transition: none; }
  * { animation-duration: 0.01ms !important; }
}
```

| Element | Trigger | Property | Duration | Easing | Notes |
|---|---|---|---|---|---|
| `.reveal` | IntersectionObserver | opacity + translateY(20px→0) | 600ms | ease | Existing, keep |
| `.hero__bg-canvas` petals | Continuous | position, opacity | Per-petal ~8–20s cycle | Linear RAF | Reduced motion: hide canvas |
| `.countdown-number` | Every second | opacity + translateY(-4px) | 150ms | ease | Flip class added/removed |
| `.monogram__ring` | Page load | stroke-dashoffset (SVG draw) | 1200ms | ease-out | Optional: add `stroke-dasharray` + `stroke-dashoffset` animation |
| `.story-moment__photo img` | Hover | transform: scale(1.04) | 700ms | cubic-bezier(0.16,1,0.3,1) | Already specced above |
| `.lightbox` | Open/Close | opacity | 300ms | ease | Already specced |
| `.lightbox__img` | Next/Prev | opacity + scale(0.97) | 250ms | ease | Already specced |
| `.rsvp-attending-fields` | Radio change | opacity + translateY(12px→0) | 400ms | cubic-bezier(0.16,1,0.3,1) | Already specced |
| `.rsvp-toggle-face` | Radio select | border-color + background | 200ms | ease | Already specced |
| `.rsvp-radio-indicator::after` | Radio select | transform: scale(0→1) + opacity | 200ms | cubic-bezier(0.16,1,0.3,1) | Already specced |
| `.rsvp-submit-icon` | Button hover | transform: translateX(3px) | 200ms | ease | Already specced |
| `.upload-success` elements | Form success | scale(0.8→1) + translateY(8px→0) | 500ms | cubic-bezier(0.16,1,0.3,1) | Already specced |
| `.botanical-divider` | Scroll reveal | opacity fade-in | 600ms | ease | Uses existing `.reveal` |
| `.timeline-v2__node` | Hover | border-color + background | 300ms | ease | Already specced |
| `.photo-wall__item img` | Hover | transform: scale(1.06) | 700ms | cubic-bezier(0.16,1,0.3,1) | Already specced |
| `.nav-links a` | Hover | color | 300ms | ease | Existing, keep |

### 7.2 Monogram Ring Draw Animation

Optional flourish — the ring draws itself on page load:

```css
.monogram__ring circle {
  stroke-dasharray: 233; /* circumference of r=37: 2π×37 ≈ 232.5 */
  stroke-dashoffset: 233;
  animation: ring-draw 1.4s ease-out 0.3s forwards;
}

@keyframes ring-draw {
  to { stroke-dashoffset: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .monogram__ring circle {
    animation: none;
    stroke-dashoffset: 0;
  }
}
```

### 7.3 Scroll Reveal Stagger Groups

Update the IntersectionObserver stagger logic to support grouped delays within each section:

```js
// Add data-delay attributes to items that should stagger within a section
// Already works via existing el.dataset.delay logic.
// Apply these data-delay values in HTML:
//
// timeline-v2__item:  data-delay="0", "100", "200", "300", "400"
// story-moment:       data-delay="0", "100", "0", "100"
// rsvp-form.reveal:  data-delay="150"
```

### 7.4 Nav Active State

Add a scroll-tracking active state to navigation links — the link for the current visible section gets a subtle accent underline.

```js
/* ───────── Nav Active Section Tracking ───────── */
var navLinks = document.querySelectorAll('.nav-links a');
var sections = document.querySelectorAll('main section[id]');

var sectionObserver = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      var id = entry.target.getAttribute('id');
      navLinks.forEach(function(link) {
        var isActive = link.getAttribute('href') === '#' + id;
        link.classList.toggle('nav-link--active', isActive);
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(function(s) { sectionObserver.observe(s); });
```

CSS for active nav link:

```css
.nav-links a.nav-link--active {
  color: var(--dark);
}

.nav-links a {
  position: relative;
}

.nav-links a::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  right: 0;
  height: 1px;
  background: var(--accent);
  transform: scaleX(0);
  transform-origin: left center;
  transition: transform 0.3s var(--ease-out-expo);
}

.nav-links a.nav-link--active::after {
  transform: scaleX(1);
}
```

---

## PART 8 — MOBILE EXPERIENCE

### 8.1 Updated Mobile Breakpoints

The existing `@media (max-width: 768px)` block should be extended with:

```css
@media (max-width: 768px) {
  /* Existing rules — keep all. Add: */

  /* RSVP */
  .rsvp {
    padding: 60px 20px;
  }

  .rsvp-toggle-group {
    grid-template-columns: 1fr 1fr;
    gap: 10px;
  }

  /* Countdown */
  .hero-countdown {
    margin-top: 28px;
  }

  /* Schedule v2 */
  .timeline-v2__item {
    grid-template-columns: 36px 1fr;
  }

  .timeline-v2__time-col {
    display: none;
  }

  /* Story */
  .story-moment,
  .story-moment--right {
    grid-template-columns: 1fr;
    direction: ltr;
  }

  .story-moment__meta {
    flex-direction: row;
    align-items: baseline;
    gap: 12px;
    text-align: left;
  }

  .story-moment__year {
    font-size: 1.5rem;
  }

  /* Photo wall */
  .photo-wall__grid {
    grid-template-columns: repeat(2, 1fr);
  }

  /* Lightbox on mobile — full screen */
  .lightbox__stage {
    padding: 0 48px;
  }

  .lightbox__nav--prev { left: 4px; }
  .lightbox__nav--next { right: 4px; }

  /* Botanical divider */
  .botanical-divider {
    padding: 28px 0;
  }
}

/* Extra small — 375px and below */
@media (max-width: 375px) {
  .hero-names {
    font-size: 2rem;
  }

  .countdown-unit {
    padding: 0 8px;
  }

  .rsvp-toggle-group {
    grid-template-columns: 1fr;
  }
}
```

### 8.2 Touch-Specific Improvements

Add `touch-action: manipulation` to all buttons and interactive elements to eliminate the 300ms tap delay:

```css
button,
label,
.drop-zone,
.story-moment__photo,
.photo-wall__item,
.rsvp-toggle-option,
.rsvp-radio-option {
  touch-action: manipulation;
}
```

### 8.3 Upload Section — Mobile Tap Target Audit

All tap targets already meet 48×48px minimum from the existing code. Additions for new components:

- `.rsvp-stepper-btn`: set `min-width: 48px; min-height: 48px` (already in spec above)
- `.rsvp-toggle-face`: set `min-height: 76px` on mobile (already in spec above)
- `.lightbox__nav`: `width: 52px; height: 52px` (already in spec above)
- `.photo-wall__item`: no min-size needed (grid cells, not interactive buttons per se — but add `role="img"` and `tabindex="0"` already specced)

### 8.4 Mobile Navigation — Add RSVP

In both `.nav-links` and `.mobile-nav`, add the RSVP link. Final nav order:

Desktop: `Our Day | RSVP | Schedule | Gallery | Photos`
Mobile overlay: `Our Day`, `RSVP`, `Schedule`, `Gallery`, `Photos`

---

## PART 9 — UPDATED HTML SECTION ORDER

The final section order in `<main>`:

1. `#home` — Hero (upgraded)
2. `#our-day` — Our Day (unchanged)
3. `[botanical-divider]`
4. `#rsvp` — RSVP (new)
5. `[botanical-divider]`
6. `#schedule` — Schedule (upgraded timeline-v2)
7. `[botanical-divider]`
8. `#story` — Our Story (upgraded editorial timeline)
9. `[botanical-divider]`
10. `#photos` — Share Photos (upgraded upload + photo wall)
11. Footer (upgraded with monogram)

---

## PART 10 — FOOTER UPGRADE

Updated footer HTML:

```html
<footer class="footer" role="contentinfo">
  <div class="monogram monogram--footer" aria-hidden="true">
    <svg viewBox="0 0 80 80" class="monogram__ring">
      <circle cx="40" cy="40" r="37" fill="none" stroke="currentColor" stroke-width="0.6"/>
    </svg>
    <span class="monogram__letters">N&amp;T</span>
  </div>
  <p class="footer-names">Neofytos &amp; Tatiana</p>
  <p class="label-caption footer-date">[DATE]</p>
  <p class="footer-tagline">Made with love &middot; Athienou, Cyprus</p>
  <a href="https://anamnisis.eu" target="_blank" rel="noopener" class="footer-venue" aria-label="Visit Anamnisis Hall website">Anamnisis Hall &rarr;</a>
</footer>
```

Footer monogram CSS override (white on dark background):

```css
.monogram--footer {
  color: rgba(255,255,255,0.3);
  margin-bottom: 16px;
}

.monogram--footer .monogram__letters {
  color: rgba(255,255,255,0.6);
}
```

---

## IMPLEMENTATION NOTES FOR THE DEVELOPER

1. **Date placeholder:** All instances of `[DATE]` remain untouched. Add `WEDDING_DATETIME` constant at top of the main script block alongside the Firebase constants. Leave it as `'[WEDDING_DATETIME]'` — the countdown JS checks for this and skips if not set.

2. **RSVP endpoint:** Add `const RSVP_ENDPOINT = '';` to the constants block. When the couple creates a Google Form, they paste the form's submission URL here. Alternatively, a Netlify Form (add `netlify` attribute to `<form>`) works with zero backend.

3. **CSS variable additions:** All new `--` tokens go at the bottom of the existing `:root` block. No existing token is renamed or removed.

4. **Removing old timeline CSS:** The `.timeline`, `.timeline::before`, `.timeline-item`, `.timeline-dot`, `.timeline-time`, `.timeline-title`, `.timeline-desc` rules can be deleted once `.timeline-v2` CSS is in place.

5. **Removing old gallery grid CSS:** `.gallery-grid`, `.gallery-col`, `.photo-placeholder` rules are replaced by the story timeline rules. The `.photo-placeholder[data-ratio]` attribute selectors can also be removed.

6. **Script order:** The petal particle IIFE, countdown timer, nav active tracking, lightbox IIFE, and RSVP JS all go in the existing `<script>` block before `</body>`. The photo wall `loadPhotoWall` function and its Firebase imports go in the `<script type="module">` block.

7. **Firebase `listAll` permission:** Requires Firebase Storage Rules to allow `list` on the `uploads/` path. The current rules likely only allow `read` and `write`. Add: `allow list: if true;` to the storage rules for the `uploads` path, or scope it appropriately.

8. **Google Fonts weight addition:** The existing `<link>` href must be updated to include Cormorant Garamond weight 600 and DM Sans weight 500, as specified in section 1.2. This is a single URL change.

9. **No new files required.** Everything remains in `index.html`.

10. **Testing checklist before launch:**
    - Countdown timer displays correctly for a future date (set a test date temporarily)
    - RSVP form: radio toggle reveals correct field groups, stepper works, submit shows success
    - Lightbox: opens on photo click, keyboard arrows navigate, Escape closes, swipe works on mobile
    - Photo wall: shows skeleton then loads images (requires Firebase Storage `list` permission)
    - Upload → success → photo wall refreshes after 2s delay
    - All sections visible at 320px width with no horizontal scroll
    - `prefers-reduced-motion` disables particles, countdown flip, all animations
    - Focus states visible on all interactive elements (Tab key through entire page)
