import React, { useEffect, useState } from 'react';

const CONFIG = {
  brandName: 'VB 360',
  tagline: 'AI & Smart Work Skills',
  leadName: 'Vishu Bharadwaj',
  parentName: 'RAMMS GROUPS',
  parentUrl: 'https://rammsgroups.in',
  udyamNo: 'UDYAM-UP-70-0040454',
  email: 'info@rammsgroups.in',
  whatsappNumber: '917991245586',
  // Jab Razorpay payment links ready hon, yahan paste kar dena:
  razorpayLinks: {
    starter99: '',
    creator199: '',
    complete299: '',
  },
};

const COURSES = [
  {
    id: 'starter99',
    tier: 'Starter Pack',
    title: 'ChatGPT Mastery Basics',
    price: '₹99',
    tools: ['ChatGPT'],
    bestFor: 'Students & beginners starting with AI',
    popular: false,
    features: [
      'Smart Hindi & English prompting techniques',
      'Notes, summaries, study & assignment workflows',
      'Daily writing: emails, bios, WhatsApp & captions',
      'Practical beginner examples for mobile & desktop',
    ],
  },
  {
    id: 'creator199',
    tier: 'Creator Pack',
    title: 'ChatGPT + Canva + Gemini',
    price: '₹199',
    tools: ['ChatGPT', 'Canva', 'Gemini'],
    bestFor: 'Creators, freelancers & small business owners',
    popular: true,
    features: [
      'Everything inside the ₹99 ChatGPT Starter Pack',
      'Canva design workflow: posters, thumbnails, PPTs & reels',
      'Gemini for fast research, doc summaries & ideas',
      'Combined workflow to plan content & design faster',
    ],
  },
  {
    id: 'complete299',
    tier: 'Complete AI Pack',
    title: 'ChatGPT + Canva + Gemini + Claude',
    price: '₹299',
    tools: ['ChatGPT', 'Canva', 'Gemini', 'Claude'],
    bestFor: 'Serious learners & digital service starters',
    popular: false,
    features: [
      'Everything inside the ₹199 Creator Pack',
      'Claude for structured long-form docs & proposals',
      'Using Claude for clean coding & website idea drafts',
      'Complete 4-tool daily productivity system',
    ],
  },
];

const FAQS = [
  {
    q: 'Kya paid subscriptions (ChatGPT Plus / Canva Pro) course mein included hain?',
    a: 'Nahi. Yeh practical learning aur skill-building course hai. Ismein kisi bhi AI tool ka paid subscription included nahi hai — aap free versions se hi saari workflows practice kar sakte hain.',
  },
  {
    q: 'Kya main sirf mobile phone se seekh sakta/sakti hoon?',
    a: 'Haan, saare modules mobile aur laptop dono par asaani se seekhe aur practice kiye ja sakte hain.',
  },
  {
    q: 'Payment aur refund policy kya hai?',
    a: 'Saari billing aur invoicing RAMMS GROUPS (Udyam Reg: UDYAM-UP-70-0040454) ke official channels se hoti hai. Digital courses par 5-day (120-hour) refund window lagu hoti hai. Cash ya personal UPI payments bilkul na karein.',
  },
  {
    q: 'VB 360 aur RAMMS GROUPS ka kya relation hai?',
    a: 'VB 360 ek digital learning initiative hai jo Vishu Bharadwaj ke leadership mein RAMMS GROUPS ke official banner aur compliance framework ke andar chalta hai.',
  },
];

function CheckSvg() {
  return (
    <svg
      className="check-icon"
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export default function Vb360App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCourse(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const buildWhatsAppUrl = (course) => {
    const text = `Hi RAMMS GROUPS / VB 360 Team, I want to enroll in ${course.title} (${course.price}). Please share the official payment link and course access details.`;
    return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const buildMailUrl = (course) => {
    const subject = `VB 360 Enrollment Inquiry - ${course.title} (${course.price})`;
    const body = `Hello RAMMS GROUPS Team,\n\nI would like to enroll in the ${course.title} course (${course.price}) under VB 360.\nPlease share the official payment link and next steps.\n\nName:\nCity:\nPhone:`;
    return `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleEnrollClick = (course) => {
    const directUrl = CONFIG.razorpayLinks[course.id];
    if (directUrl) {
      window.open(directUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    setSelectedCourse(course);
  };

  return (
    <div>
      {/* Sticky Liquid Glass Header */}
      <div className="navbar-wrap">
        <header className="navbar">
          <a href="#top" className="brand" aria-label="VB 360 Home">
            <span className="brand-mark">VB</span>
            <span className="brand-text">
              <span className="brand-title">{CONFIG.brandName}</span>
              <span className="brand-sub">{CONFIG.tagline}</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Main navigation">
            <a href="#courses">Courses</a>
            <a href="#about">About</a>
            <a href="#faq">FAQ</a>
            <a href="#contact">Contact</a>
          </nav>

          <div className="nav-actions">
            <a
              href={CONFIG.parentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-parent"
            >
              {CONFIG.parentName} ↗
            </a>
            <button
              type="button"
              className="menu-toggle"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? '✕' : '☰'}
            </button>
          </div>
        </header>

        {menuOpen && (
          <div className="mobile-menu">
            <a href="#courses" onClick={() => setMenuOpen(false)}>Courses</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
            <a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
            <a
              href={CONFIG.parentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-parent"
              style={{ justifyContent: 'center' }}
            >
              Visit {CONFIG.parentName} Main Site ↗
            </a>
          </div>
        )}
      </div>

      {/* Hero Section */}
      <main id="top">
        <section className="hero">
          <div className="container">
            <div className="pill">
              <span className="pill-dot" />
              A Digital Learning Brand Powered by {CONFIG.parentName}
            </div>
            <h1>
              Practical AI Tools &amp; <span>Smart Work Skills</span> Made Simple
            </h1>
            <p>
              ChatGPT, Canva, Gemini aur Claude ko rozana ke kaam, design, content
              aur smart workflows mein use karna seekhein — clear, beginner-friendly
              guides ke saath, sirf ₹99 se shuru.
            </p>
            <div className="hero-cta">
              <a href="#courses" className="btn-primary">
                Explore Courses (₹99 – ₹299)
              </a>
              <a
                href={CONFIG.parentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                Main Website: rammsgroups.in ↗
              </a>
            </div>
            <div className="trust-row">
              <span className="trust-chip">MSME: {CONFIG.udyamNo}</span>
              <span className="trust-chip">5-Day Refund Window</span>
              <span className="trust-chip">Mobile &amp; Laptop Friendly</span>
              <span className="trust-chip">Zero Hidden Joining Fees</span>
            </div>
          </div>
        </section>

        {/* Course Plans */}
        <section className="section" id="courses">
          <div className="container">
            <div className="section-head">
              <span className="section-label">Simple Pricing</span>
              <h2>Choose Your AI Learning Pack</h2>
              <p>
                Har pack mein step-by-step practical usage cover hai. Apni zaroorat
                ke hisaab se tool pack choose karein.
              </p>
            </div>

            <div className="courses-grid">
              {COURSES.map((course) => (
                <article
                  key={course.id}
                  className={`course-card ${course.popular ? 'popular' : ''}`}
                >
                  {course.popular && (
                    <span className="badge-popular">Most Popular</span>
                  )}
                  <span className="tier-name">{course.tier}</span>
                  <h3 className="course-title">{course.title}</h3>
                  <div className="price-row">
                    <span className="price">{course.price}</span>
                    <span className="price-note">one-time course fee</span>
                  </div>
                  <div className="tool-pills">
                    {course.tools.map((tool) => (
                      <span key={tool} className="tool-pill">
                        {tool}
                      </span>
                    ))}
                  </div>
                  <ul className="course-features">
                    {course.features.map((item) => (
                      <li key={item}>
                        <CheckSvg />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className={course.popular ? 'btn-primary' : 'btn-secondary'}
                    style={{ width: '100%' }}
                    onClick={() => handleEnrollClick(course)}
                  >
                    Enroll in {course.price} Pack
                  </button>
                </article>
              ))}
            </div>

            <p className="course-note">
              <strong>Note:</strong> Paid subscriptions (ChatGPT Plus, Canva Pro,
              Gemini Advanced, Claude Pro) course fee mein included nahi hain. Yeh
              sirf learning aur practical training modules hain — koi guaranteed
              income ya job claim nahi kiya jata.
            </p>
          </div>
        </section>

        {/* About & Free Awareness Section */}
        <section className="section" id="about">
          <div className="container">
            <div className="section-head">
              <span className="section-label">About VB 360</span>
              <h2>Skill Building + Free Awareness</h2>
              <p>
                {CONFIG.brandName} ko {CONFIG.leadName} dwara lead kiya jata hai aur
                official billing, trust aur compliance {CONFIG.parentName} ke through
                manage hota hai.
              </p>
            </div>

            <div className="info-grid">
              <div className="glass-box">
                <h3>Official Parent Backing</h3>
                <p>
                  Aapka payment aur support record hamesha{' '}
                  <strong>{CONFIG.parentName}</strong> ke verified channel se hi
                  process hota hai.
                </p>
                <ul className="mini-list">
                  <li>• Registered Ref: <strong>{CONFIG.udyamNo}</strong></li>
                  <li>• Official Email: <strong>{CONFIG.email}</strong></li>
                  <li>• Official Billing: Only via <strong>rammsgroups.in</strong></li>
                  <li>• Refund Window: <strong>5 days (120 hours)</strong></li>
                </ul>
              </div>

              <div className="glass-box">
                <h3>Free Learning &amp; Awareness Videos</h3>
                <p>
                  Paid AI tool packs ke alawa, {CONFIG.brandName} par general
                  awareness ke liye free educational content bhi share kiya jata hai.
                </p>
                <ul className="mini-list">
                  <li>• Beginner AI tips &amp; mini demo lessons</li>
                  <li>• Cyber insurance general awareness basics</li>
                  <li>• Fire insurance general awareness basics</li>
                  <li>• Educational purpose only (not licensed insurance advice)</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="section" id="faq">
          <div className="container">
            <div className="section-head">
              <span className="section-label">Questions</span>
              <h2>Frequently Asked Questions</h2>
            </div>

            <div className="faq-list">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.q} className="faq-item">
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    >
                      <span>{faq.q}</span>
                      <span>{isOpen ? '−' : '+'}</span>
                    </button>
                    {isOpen && <div className="faq-answer">{faq.a}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer" id="contact">
        <div className="container">
          <div className="footer-grid">
            <div>
              <h4>{CONFIG.brandName} — {CONFIG.tagline}</h4>
              <p>
                Led by {CONFIG.leadName}. Powered by{' '}
                <strong>{CONFIG.parentName}</strong> (Udyam Reg: {CONFIG.udyamNo}).
              </p>
            </div>
            <div>
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#courses">Courses (₹99 / ₹199 / ₹299)</a></li>
                <li><a href="#about">About &amp; Awareness</a></li>
                <li><a href="#faq">FAQ</a></li>
                <li>
                  <a
                    href={CONFIG.parentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    RAMMS GROUPS Main Website ↗
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4>Official Support</h4>
              <ul>
                <li>Email: <a href={`mailto:${CONFIG.email}`}>{CONFIG.email}</a></li>
                <li>
                  WhatsApp:{' '}
                  <a
                    href={`https://wa.me/${CONFIG.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    +91 7991245586
                  </a>
                </li>
                <li>Website: <a href={CONFIG.parentUrl} target="_blank" rel="noopener noreferrer">rammsgroups.in</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>
              <strong>Independent Educational Disclaimer:</strong> VB 360 is an
              independent learning brand under RAMMS GROUPS. It is not affiliated
              with, sponsored, or endorsed by OpenAI (ChatGPT), Canva, Google
              (Gemini), or Anthropic (Claude).
            </p>
            <p>
              © {new Date().getFullYear()} VB 360 • Powered by RAMMS GROUPS. All
              rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Enrollment Modal (Fallback until direct Razorpay links are pasted) */}
      {selectedCourse && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Enroll in ${selectedCourse.title}`}
          onClick={() => setSelectedCourse(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Close modal"
              onClick={() => setSelectedCourse(null)}
            >
              ×
            </button>
            <h3>{selectedCourse.title}</h3>
            <p className="modal-price">{selectedCourse.price} • One-time fee</p>
            <p style={{ fontSize: '0.9rem', color: '#475569' }}>
              Official payment link aur access details lene ke liye neeche se
              <strong> {CONFIG.parentName}</strong> ke verified channel par connect
              karein:
            </p>
            <div className="modal-actions">
              <a
                href={buildWhatsAppUrl(selectedCourse)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Enroll via Official WhatsApp ↗
              </a>
              <a href={buildMailUrl(selectedCourse)} className="btn-secondary">
                Send Enrollment Email ({CONFIG.email})
              </a>
            </div>
            <p className="modal-fineprint">
              Safety Note: Sirf official {CONFIG.parentName} invoice / Razorpay
              link par hi payment karein. 5-day refund window applies.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
