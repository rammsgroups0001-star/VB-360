import React, { useEffect, useState } from 'react';

const CONFIG = {
  brandName: 'DB 360',
  tagline: 'AI & Smart Work Skills',
  leadName: 'Vishu Bharadwaj',
  parentName: 'RAMMS GROUPS',
  parentUrl: 'https://rammsgroups.in',
  udyamNo: 'UDYAM-UP-70-0040454',
  email: 'info@rammsgroups.in',
  whatsappDisplay: '+91 7991245586',
  whatsappNumber: '917991245586',
  // Razorpay payment links ready hone par yahan paste karo:
  razorpayLinks: {
    demo0: '',
    starter99: '',
    creator199: '',
    complete299: '',
  },
};

const DEMO_PACK = {
  id: 'demo0',
  tier: 'Free Demo',
  title: '₹0 AI Starter Demo & Overview',
  price: '₹0',
  tools: ['ChatGPT Basics', 'Roadmap', 'Free Preview'],
  summary: 'Start free — understand how AI tools fit daily work before buying any paid pack.',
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
      'Smart Hindi & English prompt structures',
      'Notes, summaries, study & assignment workflows',
      'Emails, bios, WhatsApp replies & social captions',
      'Easy mobile & laptop friendly practical examples',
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
      'Everything included in the ₹99 ChatGPT Starter Pack',
      'Canva designs: posters, reels, thumbnails & PPTs',
      'Gemini for fast research, doc summaries & ideas',
      'Combined workflow to plan & design content faster',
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
      'Everything included in the ₹199 Creator Pack',
      'Claude for structured long-form docs & proposals',
      'Using Claude for clean coding & website drafts',
      'Complete 4-tool smart work productivity system',
    ],
  },
];

const FAQS = [
  {
    q: 'Kya paid AI subscriptions (ChatGPT Plus / Canva Pro / Claude Pro) isme included hain?',
    a: 'Nahi. Yeh practical learning aur skill-building course hai. Isme kisi bhi AI tool ka paid subscription included nahi hai — aap free versions se hi saari workflows seekh aur practice kar sakte hain.',
  },
  {
    q: 'Kya sirf mobile phone se yeh courses seekh sakte hain?',
    a: 'Haan, saare modules mobile aur laptop dono par aasani se seekhe aur practice kiye ja sakte hain.',
  },
  {
    q: 'Payment aur refund policy kya hai?',
    a: 'Saari billing aur invoicing RAMMS GROUPS (Udyam Reg: UDYAM-UP-70-0040454) ke official channels se hi hoti hai. Digital courses par 5-day (120-hour) refund window lagu hoti hai. Personal UPI ya cash payment bilkul na karein.',
  },
  {
    q: 'DB 360 aur RAMMS GROUPS ka kya relation hai?',
    a: 'DB 360 ek digital learning brand hai jo RAMMS GROUPS ke official banner, billing aur compliance framework ke under manage hota hai.',
  },
];

function DbLogoMark({ size = 42, uid = 'nav' }) {
  const bgId = `dbBg-${uid}`;
  const arcId = `dbArc-${uid}`;
  const bId = `dbBlue-${uid}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="brand-mark-svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={bgId} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0f2352" />
          <stop offset="52%" stopColor="#060c1b" />
          <stop offset="100%" stopColor="#03050a" />
        </linearGradient>
        <linearGradient id={arcId} x1="8" y1="54" x2="56" y2="10" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1d4ed8" />
          <stop offset="60%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#ffffff" />
        </linearGradient>
        <linearGradient id={bId} x1="34" y1="22" x2="47" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#93c5fd" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>
      </defs>
      <rect
        width="64"
        height="64"
        rx="17"
        fill={`url(#${bgId})`}
        stroke="rgba(147,197,253,0.45)"
        strokeWidth="1.8"
      />
      <path
        d="M55.2 25.8 A24 24 0 1 1 44 11.2"
        stroke={`url(#${arcId})`}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="51" cy="17.4" r="3.2" fill="#ffffff" />
      <path
        d="M17.5 22 L22 22 C27.8 22 29.5 26 29.5 32 C29.5 38 27.8 42 22 42 L17.5 42 Z"
        stroke="#ffffff"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path
        d="M34.5 42 L34.5 22 L40.5 22 C44.2 22 45.5 24.3 45.5 27 C45.5 29.7 43.8 31.8 40 31.8 L34.5 31.8 M40.2 31.8 C44.8 31.8 46.8 34.1 46.8 37 C46.8 40 44.8 42 40.8 42 L34.5 42"
        stroke={`url(#${bId})`}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckSvg() {
  return (
    <svg
      className="check-icon"
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function ShieldSvg() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function PlaySvg() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="14" x="2" y="5" rx="3" />
      <path d="m10 9 5 3-5 3V9Z" />
    </svg>
  );
}

function ChatSvg() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

export default function Db360App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);
  const [copied, setCopied] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    topic: 'Course Inquiry (₹99 / ₹199 / ₹299)',
    message: '',
  });
  const [formError, setFormError] = useState('');

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCourse(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const buildCourseWhatsAppUrl = (course) => {
    const text = `Hi RAMMS GROUPS / DB 360 Team, I want details for ${course.title} (${course.price}). Please share official enrollment instructions.`;
    return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const buildCourseMailUrl = (course) => {
    const subject = `DB 360 Enrollment - ${course.title} (${course.price})`;
    const body = `Hello RAMMS GROUPS Team,\n\nI want to join ${course.title} (${course.price}) under DB 360.\nPlease share official details and next steps.\n\nName:\nCity:\nPhone:`;
    return `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleEnrollClick = (course) => {
    const directLink = CONFIG.razorpayLinks[course.id];
    if (directLink) {
      window.open(directLink, '_blank', 'noopener,noreferrer');
      return;
    }
    setSelectedCourse(course);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleFormChange = (e) => {
    setFormError('');
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const sendContactWhatsApp = () => {
    if (!formData.name.trim() || !formData.message.trim()) {
      setFormError('Please enter your name and message before sending.');
      return;
    }
    const text = [
      `Hello DB 360 / RAMMS GROUPS Team,`,
      `Name: ${formData.name.trim()}`,
      formData.contact.trim() ? `Phone/City: ${formData.contact.trim()}` : null,
      `Topic: ${formData.topic}`,
      `Message: ${formData.message.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');
    window.open(
      `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const sendContactEmail = () => {
    if (!formData.name.trim() || !formData.message.trim()) {
      setFormError('Please enter your name and message before sending.');
      return;
    }
    const subject = `DB 360 Contact - ${formData.topic}`;
    const body = [
      `Name: ${formData.name.trim()}`,
      `Phone/City: ${formData.contact.trim() || 'Not provided'}`,
      `Topic: ${formData.topic}`,
      '',
      formData.message.trim(),
    ].join('\n');
    window.location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="app-shell">
      <div className="bg-scene" aria-hidden="true">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <div className="bg-grid" />
      </div>

      {/* Liquid Glass Sticky Navbar */}
      <div className="navbar-wrap">
        <header className="navbar">
          <a href="#top" className="brand" aria-label="DB 360 Home">
            <DbLogoMark size={42} uid="nav" />
            <span className="brand-text">
              <span className="brand-title">{CONFIG.brandName}</span>
              <span className="brand-sub">{CONFIG.tagline}</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Main Navigation">
            <a href="#courses">Courses</a>
            <a href="#about">About</a>
            <a href="#faq">FAQ</a>
            <a href="#contact">Contact Us</a>
          </nav>

          <div className="nav-actions">
            <a
              href={CONFIG.parentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-glass btn-sm btn-parent"
            >
              {CONFIG.parentName} ↗
            </a>
            <a href="#contact" className="btn btn-white btn-sm btn-nav-contact">
              Contact Us
            </a>
            <button
              type="button"
              className="menu-toggle"
              aria-label="Toggle Menu"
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
            <a
              href="#contact"
              className="btn btn-blue btn-full"
              onClick={() => setMenuOpen(false)}
            >
              Contact Us
            </a>
            <a
              href={CONFIG.parentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-glass btn-full"
            >
              Visit {CONFIG.parentName} Main Site ↗
            </a>
          </div>
        )}
      </div>

      <main id="top">
        {/* Hero Section */}
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="pill">
                <span className="pill-dot" />
                Powered by {CONFIG.parentName} • Official Sub-Brand
              </div>

              <h1 className="hero-title">
                Master Practical <span className="text-glow">AI Tools &amp; Smart Work</span> Skills
              </h1>

              <p className="hero-desc">
                ChatGPT, Canva, Gemini aur Claude ko study, content creation,
                design aur daily workflows mein smart tareeke se use karna seekhein
                — Hindi + English friendly modules, ₹0 Free Demo se ₹299 tak.
              </p>

              <div className="hero-cta">
                <a href="#courses" className="btn btn-white">
                  Explore Courses
                </a>
                <a href="#contact" className="btn btn-blue">
                  Contact Us
                </a>
                <a
                  href={CONFIG.parentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-glass"
                >
                  rammsgroups.in ↗
                </a>
              </div>

              <div className="trust-row">
                <span className="trust-chip">MSME: {CONFIG.udyamNo}</span>
                <span className="trust-chip">5-Day Refund Window</span>
                <span className="trust-chip">Hindi &amp; English</span>
                <span className="trust-chip">Zero Hidden Fees</span>
              </div>
            </div>

            <aside className="glass-stack-card" aria-label="Course Tiers Summary">
              <div className="stack-head">
                <span>
                  <span className="stack-dot" />
                  DB 360 Learning Path
                </span>
                <span>Led by {CONFIG.leadName}</span>
              </div>

              <div className="stack-rows">
                <div className="stack-row">
                  <div>
                    <strong>Demo Preview</strong>
                    <small>Basics &amp; AI Roadmap</small>
                  </div>
                  <span className="stack-price">₹0</span>
                </div>
                <div className="stack-row">
                  <div>
                    <strong>Starter Pack</strong>
                    <small>ChatGPT</small>
                  </div>
                  <span className="stack-price">₹99</span>
                </div>
                <div className="stack-row active">
                  <div>
                    <strong>Creator Pack ★</strong>
                    <small>ChatGPT + Canva + Gemini</small>
                  </div>
                  <span className="stack-price">₹199</span>
                </div>
                <div className="stack-row">
                  <div>
                    <strong>Complete AI Pack</strong>
                    <small>ChatGPT + Canva + Gemini + Claude</small>
                  </div>
                  <span className="stack-price">₹299</span>
                </div>
              </div>

              <div className="stack-foot">
                <span>Official billing via rammsgroups.in</span>
                <a href="#courses" style={{ color: '#93c5fd', fontWeight: 700 }}>
                  View all →
                </a>
              </div>
            </aside>
          </div>
        </section>

        {/* Courses Section */}
        <section className="section" id="courses">
          <div className="container">
            <div className="section-head">
              <span className="section-label">Simple Pricing</span>
              <h2>Choose Your AI Course Pack</h2>
              <p>
                Har tier clear hai — apni zaroorat ke hisaab se tools pack chunein
                ya pehle ₹0 Free Demo dekh kar shuru karein.
              </p>
            </div>

            <div className="demo-banner">
              <div className="demo-copy">
                <span className="demo-tag">₹0 • Free Demo Course</span>
                <h3>Start With Our Free AI Starter Demo</h3>
                <p>{DEMO_PACK.summary}</p>
              </div>
              <button
                type="button"
                className="btn btn-white"
                onClick={() => handleEnrollClick(DEMO_PACK)}
              >
                Get Free Demo
              </button>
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
                  <p className="course-best">{course.bestFor}</p>

                  <div className="price-row">
                    <span className="price">{course.price}</span>
                    <span className="price-note">one-time fee</span>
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
                    className={`btn btn-full ${
                      course.popular ? 'btn-dark' : 'btn-blue'
                    }`}
                    onClick={() => handleEnrollClick(course)}
                  >
                    Enroll Now • {course.price}
                  </button>
                </article>
              ))}
            </div>

            <p className="course-note">
              <strong>Important Note:</strong> Paid subscriptions (ChatGPT Plus,
              Canva Pro, Gemini Advanced, Claude Pro) course fee mein included
              nahi hain. Yeh sirf practical learning modules hain — koi guaranteed
              income ya job claim nahi kiya jata.
            </p>
          </div>
        </section>

        {/* About & Parent Backing + Free Awareness */}
        <section className="section" id="about">
          <div className="container">
            <div className="section-head">
              <span className="section-label">About DB 360</span>
              <h2>Trusted Parent Backing &amp; Free Awareness</h2>
              <p>
                {CONFIG.brandName} ko {CONFIG.leadName} dwara lead kiya jata hai,
                aur billing, invoicing aur official compliance{' '}
                <strong>{CONFIG.parentName}</strong> ke under handle hota hai.
              </p>
            </div>

            <div className="info-grid">
              <div className="glass-box">
                <div className="box-icon">
                  <ShieldSvg />
                </div>
                <h3>RAMMS GROUPS Parent Framework</h3>
                <p>
                  Transparency aur safety ke liye sabhi orders aur support sirf
                  official <strong>{CONFIG.parentName}</strong> channels par hi
                  manage kiye jaate hain.
                </p>
                <ul className="mini-list">
                  <li>• MSME Udyam Reg: <strong>{CONFIG.udyamNo}</strong></li>
                  <li>• Official Email: <strong>{CONFIG.email}</strong></li>
                  <li>• Official Billing: Only via <strong>rammsgroups.in</strong></li>
                  <li>• Refund Policy: <strong>5-day (120-hour) window</strong></li>
                </ul>
              </div>

              <div className="glass-box">
                <div className="box-icon">
                  <PlaySvg />
                </div>
                <h3>Free YouTube &amp; Awareness Content</h3>
                <p>
                  Paid AI packs ke alawa, beginners ke liye useful educational
                  videos aur general insurance awareness bhi free share ki jati hai.
                </p>
                <ul className="mini-list">
                  <li>• Daily beginner AI tips &amp; mini demos</li>
                  <li>• Cyber insurance general awareness basics</li>
                  <li>• Fire insurance general awareness basics</li>
                  <li>• Educational purpose only (not licensed insurance advice)</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Us Section */}
        <section className="section" id="contact">
          <div className="container">
            <div className="section-head">
              <span className="section-label">Get In Touch</span>
              <h2>Contact Us</h2>
              <p>
                Course detail, ₹0 free demo, ya payment verification ke liye seedha
                hamari official team se contact karein.
              </p>
            </div>

            <div className="contact-grid">
              <div className="contact-panel">
                <h3>Official Contact Details</h3>
                <p>
                  Personal UPI ya unknown links par bharosa na karein — sirf
                  neeche diye verified channels se baat karein.
                </p>

                <div className="contact-item">
                  <div>
                    <small>Official Email</small>
                    <strong>{CONFIG.email}</strong>
                  </div>
                  <button
                    type="button"
                    className="copy-btn"
                    onClick={handleCopyEmail}
                  >
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                </div>

                <div className="contact-item">
                  <div>
                    <small>Official WhatsApp</small>
                    <strong>{CONFIG.whatsappDisplay}</strong>
                  </div>
                  <a
                    href={`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent('Hi DB 360 / RAMMS GROUPS Team, I have a query about your AI courses.')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="copy-btn"
                  >
                    Chat ↗
                  </a>
                </div>

                <div className="contact-item">
                  <div>
                    <small>Parent Company</small>
                    <strong>{CONFIG.parentName} (rammsgroups.in)</strong>
                  </div>
                  <a
                    href={CONFIG.parentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="copy-btn"
                  >
                    Open ↗
                  </a>
                </div>

                <div className="contact-item">
                  <div>
                    <small>Brand Lead</small>
                    <strong>{CONFIG.leadName} • DB 360</strong>
                  </div>
                </div>
              </div>

              <form
                className="contact-form-card"
                onSubmit={(e) => e.preventDefault()}
              >
                <h3>Send Us a Message</h3>
                <p>
                  Details bharne ke baad apni pasand se WhatsApp ya Email button
                  dabayein (koi automatic message nahi bheja jata).
                </p>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="db-name">Your Name *</label>
                    <input
                      id="db-name"
                      name="name"
                      type="text"
                      placeholder="e.g. Rahul Kumar"
                      value={formData.name}
                      onChange={handleFormChange}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="db-contact">Phone / City</label>
                    <input
                      id="db-contact"
                      name="contact"
                      type="text"
                      placeholder="e.g. 98XXXXXX12 / Patna"
                      value={formData.contact}
                      onChange={handleFormChange}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="db-topic">Select Topic</label>
                  <select
                    id="db-topic"
                    name="topic"
                    value={formData.topic}
                    onChange={handleFormChange}
                  >
                    <option>₹0 Free Demo Course</option>
                    <option>Course Inquiry (₹99 / ₹199 / ₹299)</option>
                    <option>Payment / Refund Support</option>
                    <option>General Collaboration</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="db-message">Your Message *</label>
                  <textarea
                    id="db-message"
                    name="message"
                    placeholder="Apna sawal ya jis course ke baare mein jaanna hai woh likhein..."
                    value={formData.message}
                    onChange={handleFormChange}
                  />
                </div>

                {formError && <div className="form-error">{formError}</div>}

                <div className="form-actions">
                  <button
                    type="button"
                    className="btn btn-blue"
                    onClick={sendContactWhatsApp}
                  >
                    Send on WhatsApp ↗
                  </button>
                  <button
                    type="button"
                    className="btn btn-white"
                    onClick={sendContactEmail}
                  >
                    Send via Email
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="section" id="faq">
          <div className="container">
            <div className="section-head">
              <span className="section-label">FAQ</span>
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
                      <span className="faq-icon">{isOpen ? '−' : '+'}</span>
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
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="footer-brand-row">
                <DbLogoMark size={38} uid="foot" />
                <h4>
                  {CONFIG.brandName} — {CONFIG.tagline}
                </h4>
              </div>
              <p>
                Led by {CONFIG.leadName}. Official digital learning brand under{' '}
                <strong>{CONFIG.parentName}</strong> (Udyam Reg: {CONFIG.udyamNo}).
              </p>
            </div>
            <div>
              <h4>Quick Links</h4>
              <ul className="footer-links">
                <li><a href="#courses">Courses (₹0 – ₹299)</a></li>
                <li><a href="#about">About &amp; Awareness</a></li>
                <li><a href="#contact">Contact Us</a></li>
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
              <ul className="footer-links">
                <li>
                  Email: <a href={`mailto:${CONFIG.email}`}>{CONFIG.email}</a>
                </li>
                <li>
                  WhatsApp:{' '}
                  <a
                    href={`https://wa.me/${CONFIG.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {CONFIG.whatsappDisplay}
                  </a>
                </li>
                <li>
                  Parent Site:{' '}
                  <a
                    href={CONFIG.parentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    rammsgroups.in ↗
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>
              <strong>Independent Educational Disclaimer:</strong> DB 360 is an
              independent learning brand under RAMMS GROUPS. It is not affiliated
              with, sponsored, or endorsed by OpenAI (ChatGPT), Canva, Google
              (Gemini), or Anthropic (Claude).
            </p>
            <p>
              © {new Date().getFullYear()} DB 360 • Powered by RAMMS GROUPS. All
              rights reserved.
            </p>
          </div>
        </div>
      </footer>

      <a href="#contact" className="floating-contact" aria-label="Contact Us">
        <ChatSvg />
        <span>Contact Us</span>
      </a>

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
            <p className="modal-price">
              {selectedCourse.price} •{' '}
              {selectedCourse.id === 'demo0' ? 'Free Access' : 'One-time fee'}
            </p>
            <div className="modal-tools">
              {selectedCourse.tools.map((tool) => (
                <span key={tool} className="tool-pill">
                  {tool}
                </span>
              ))}
            </div>
            <p style={{ fontSize: '0.9rem', color: '#cbd5e1' }}>
              Official details aur link lene ke liye{' '}
              <strong>{CONFIG.parentName}</strong> ke verified channel se connect
              karein:
            </p>
            <div className="modal-actions">
              <a
                href={buildCourseWhatsAppUrl(selectedCourse)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-blue btn-full"
              >
                Continue on WhatsApp ↗
              </a>
              <a
                href={buildCourseMailUrl(selectedCourse)}
                className="btn btn-white btn-full"
              >
                Request via Email ({CONFIG.email})
              </a>
              <a
                href="#contact"
                className="btn btn-glass btn-full"
                onClick={() => setSelectedCourse(null)}
              >
                Open Contact Us Form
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
