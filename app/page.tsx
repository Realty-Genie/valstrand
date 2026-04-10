"use client";

import { useState } from "react";

interface LeadForm {
  name: string;
  email: string;
  company: string;
  role: string;
  phone: string;
  message: string;
}

export default function Home() {
  const [form, setForm] = useState<LeadForm>({
    name: "",
    email: "",
    company: "",
    role: "",
    phone: "",
    message: "",
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    console.log("Lead form submission:", form);
  }

  function scrollToForm() {
    document.getElementById("lead-form")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      {/* NAV */}
      <nav className="ep-nav">
        <div className="ep-logo">ExecPresence</div>
        <div className="ep-nav-links">
          <a href="#how-it-works">How it works</a>
          <a href="#testimonials">Testimonials</a>
          <a href="#pricing">Pricing</a>
          <button className="ep-nav-cta" onClick={scrollToForm}>Book a call</button>
        </div>
      </nav>

      {/* HERO */}
      <div className="ep-hero">
        <div className="ep-hero-badge">LinkedIn Reputation Management for CEOs &amp; Leaders</div>
        <h1>
          Your LinkedIn should open doors,<br />
          not collect dust.<br />
          <em>We make that happen.</em>
        </h1>
        <p>Done-for-you thought leadership, content creation, and audience growth — so you show up as the leader you already are.</p>
        <button className="ep-btn-primary" onClick={scrollToForm}>Start for $300 — First Month →</button>
        <span className="ep-hero-note">Then $1,000/mo. Cancel anytime. No long-term contracts.</span>
        <div className="ep-hero-stats">
          <div>
            <div className="ep-stat-num">50+</div>
            <div className="ep-stat-label">Executives currently served</div>
          </div>
          <div>
            <div className="ep-stat-num">3.2×</div>
            <div className="ep-stat-label">Average follower growth</div>
          </div>
          <div>
            <div className="ep-stat-num">4.8★</div>
            <div className="ep-stat-label">Average client rating</div>
          </div>
        </div>
      </div>

      <div className="ep-container">

        {/* SERVICES */}
        <div className="ep-section">
          <div className="ep-section-label">What we do</div>
          <div className="ep-section-title">Your full-service LinkedIn engine</div>
          <div className="ep-section-sub">We handle every layer — you only spend 30 minutes a week on approvals.</div>
          <div className="ep-services-grid">
            <div className="ep-service-card">
              <div className="ep-svc-icon">
                <svg viewBox="0 0 24 24"><path d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" /></svg>
              </div>
              <h3>Thought Leadership Content</h3>
              <p>Weekly long-form posts rooted in your expertise. Written to position you as the go-to voice in your industry, not generic executive filler.</p>
            </div>
            <div className="ep-service-card">
              <div className="ep-svc-icon">
                <svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" /></svg>
              </div>
              <h3>Social Post Generation</h3>
              <p>Daily or near-daily posts in your authentic voice — insights, opinions, and stories that your network actually stops to read.</p>
            </div>
            <div className="ep-service-card">
              <div className="ep-svc-icon">
                <svg viewBox="0 0 24 24">
                  <circle cx="18" cy="5" r="3" />
                  <circle cx="6" cy="12" r="3" />
                  <circle cx="18" cy="19" r="3" />
                  <path d="M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98" />
                </svg>
              </div>
              <h3>Audience Engagement</h3>
              <p>Meaningful replies, proactive commenting, and strategic connection requests. We build real relationships at scale, every day.</p>
            </div>
            <div className="ep-service-card">
              <div className="ep-svc-icon">
                <svg viewBox="0 0 24 24">
                  <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
                </svg>
              </div>
              <h3>Audience Building</h3>
              <p>Targeted follower growth to expand your network with the right people — investors, clients, partners, top talent.</p>
            </div>
          </div>
        </div>

        {/* PROOF BAR */}
        <div className="ep-proof-bar">
          <div><div className="ep-pb-num">50+</div><div className="ep-pb-txt">Active executives &amp; CEOs</div></div>
          <div><div className="ep-pb-num">12M+</div><div className="ep-pb-txt">Total impressions generated</div></div>
          <div><div className="ep-pb-num">98%</div><div className="ep-pb-txt">Monthly retention rate</div></div>
          <div><div className="ep-pb-num">30 min</div><div className="ep-pb-txt">Your time per week</div></div>
        </div>

        {/* TESTIMONIALS */}
        <div className="ep-section" id="testimonials">
          <div className="ep-section-label">Testimonials</div>
          <div className="ep-section-title">What executives are saying</div>
          <div className="ep-section-sub">Identities kept private at client request. Results are real.</div>
          <div className="ep-testi-grid">

            <div className="ep-testi-card">
              <div className="ep-testi-header">
                <div className="ep-avatar">
                  <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" /></svg>
                </div>
                <div>
                  <div className="ep-t-name">CEO, Series B SaaS</div>
                  <div className="ep-t-role">Technology · 200–500 employees</div>
                </div>
              </div>
              <div className="ep-stars">★★★★★</div>
              <div className="ep-testi-text">"Within 60 days my inbound pipeline shifted noticeably. Two board members reached out after seeing my posts. I hadn't changed anything except my LinkedIn presence."</div>
            </div>

            <div className="ep-testi-card">
              <div className="ep-testi-header">
                <div className="ep-avatar">
                  <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" /></svg>
                </div>
                <div>
                  <div className="ep-t-name">Managing Director, PE Fund</div>
                  <div className="ep-t-role">Financial Services · Private Equity</div>
                </div>
              </div>
              <div className="ep-stars">★★★★★</div>
              <div className="ep-testi-text">"The team nailed my voice from week one. My network grew by 4,000 targeted connections in 3 months. Worth every dollar — this is a business development channel, not social media."</div>
            </div>

            <div className="ep-testi-card">
              <div className="ep-testi-header">
                <div className="ep-avatar">
                  <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" /></svg>
                </div>
                <div>
                  <div className="ep-t-name">Chief Revenue Officer</div>
                  <div className="ep-t-role">Enterprise Software · GTM Leader</div>
                </div>
              </div>
              <div className="ep-stars">★★★★★</div>
              <div className="ep-testi-text">"I was skeptical someone else could write like me. They were better at capturing my POV than I was. I've been referred three new clients directly from LinkedIn content."</div>
            </div>

            <div className="ep-testi-card">
              <div className="ep-testi-header">
                <div className="ep-avatar">
                  <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" /></svg>
                </div>
                <div>
                  <div className="ep-t-name">Founder &amp; CEO</div>
                  <div className="ep-t-role">Professional Services · 50 employees</div>
                </div>
              </div>
              <div className="ep-stars">★★★★★</div>
              <div className="ep-testi-text">"I went from 900 to 11,000 followers in 5 months. More importantly, the quality of my audience changed — actual decision-makers engaging with my content every week."</div>
            </div>

          </div>
        </div>

        {/* PRICING */}
        <div className="ep-section" id="pricing">
          <div className="ep-section-label">Pricing</div>
          <div className="ep-section-title">Simple, flat pricing. No surprises.</div>
          <div style={{ marginTop: "1.5rem" }}>
            <div className="ep-pricing-card">
              <div className="ep-price-badge">Full-Service Executive Plan</div>
              <div className="ep-price-row">
                <div className="ep-price-main">$1,000</div>
                <div className="ep-price-per">/ month</div>
              </div>
              <div className="ep-price-trial">→ First month just $300 — try it with zero risk.</div>
              <div className="ep-features-grid">
                <div className="ep-feature-item"><span className="ep-chk" /><span>8–12 posts/month</span></div>
                <div className="ep-feature-item"><span className="ep-chk" /><span>2 thought leadership articles</span></div>
                <div className="ep-feature-item"><span className="ep-chk" /><span>Daily engagement &amp; replies</span></div>
                <div className="ep-feature-item"><span className="ep-chk" /><span>Targeted audience growth</span></div>
                <div className="ep-feature-item"><span className="ep-chk" /><span>Weekly content brief call</span></div>
                <div className="ep-feature-item"><span className="ep-chk" /><span>Monthly performance report</span></div>
                <div className="ep-feature-item"><span className="ep-chk" /><span>Dedicated content strategist</span></div>
                <div className="ep-feature-item"><span className="ep-chk" /><span>Cancel anytime</span></div>
              </div>
              <button className="ep-btn-gold" onClick={scrollToForm}>Get started for $300 →</button>
              <div className="ep-price-note">No contracts. No setup fees. Billed monthly after trial.</div>
            </div>
          </div>
        </div>

        {/* HOW IT WORKS */}
        <div className="ep-section" id="how-it-works">
          <div className="ep-section-label">Process</div>
          <div className="ep-section-title">How it works</div>
          <div className="ep-steps">
            <div className="ep-step-row">
              <div className="ep-step-n">01</div>
              <div>
                <div className="ep-step-h">Onboarding &amp; voice capture</div>
                <div className="ep-step-p">A 45-minute session where we extract your story, expertise, opinions, and goals. We build a voice profile so everything sounds like you — not a generic executive.</div>
              </div>
            </div>
            <div className="ep-step-row">
              <div className="ep-step-n">02</div>
              <div>
                <div className="ep-step-h">Strategy &amp; content calendar</div>
                <div className="ep-step-p">Your dedicated strategist builds a 30-day content plan around your goals — pipeline, recruiting, fundraising, or industry authority.</div>
              </div>
            </div>
            <div className="ep-step-row">
              <div className="ep-step-n">03</div>
              <div>
                <div className="ep-step-h">Content creation &amp; your approval</div>
                <div className="ep-step-p">We write and queue everything. You review in under 30 minutes, approve with one click, and we handle publishing, engagement, and replies daily.</div>
              </div>
            </div>
            <div className="ep-step-row">
              <div className="ep-step-n">04</div>
              <div>
                <div className="ep-step-h">Grow, iterate, compound</div>
                <div className="ep-step-p">Monthly performance reviews and strategy refinement. Your audience and authority compound with every month you're active.</div>
              </div>
            </div>
          </div>
        </div>

        {/* LEAD CAPTURE FORM */}
        <div className="ep-form-section" id="lead-form">
          <div className="ep-section-label">Get started</div>
          <div className="ep-form-title">Book your free strategy call</div>
          <div className="ep-form-sub">Tell us a bit about yourself and we'll reach out within 24 hours to schedule your onboarding session.</div>
          <form onSubmit={handleSubmit}>
            <div className="ep-form-grid">
              <div className="ep-form-group">
                <label className="ep-form-label" htmlFor="name">Full Name *</label>
                <input
                  className="ep-form-input"
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Jane Smith"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="ep-form-group">
                <label className="ep-form-label" htmlFor="email">Work Email *</label>
                <input
                  className="ep-form-input"
                  id="email"
                  name="email"
                  type="email"
                  placeholder="jane@company.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="ep-form-group">
                <label className="ep-form-label" htmlFor="company">Company</label>
                <input
                  className="ep-form-input"
                  id="company"
                  name="company"
                  type="text"
                  placeholder="Acme Corp"
                  value={form.company}
                  onChange={handleChange}
                />
              </div>
              <div className="ep-form-group">
                <label className="ep-form-label" htmlFor="role">Your Role / Title</label>
                <input
                  className="ep-form-input"
                  id="role"
                  name="role"
                  type="text"
                  placeholder="CEO, Founder, MD…"
                  value={form.role}
                  onChange={handleChange}
                />
              </div>
              <div className="ep-form-group">
                <label className="ep-form-label" htmlFor="phone">Phone (optional)</label>
                <input
                  className="ep-form-input"
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+1 555 000 0000"
                  value={form.phone}
                  onChange={handleChange}
                />
              </div>
              <div className="ep-form-group full">
                <label className="ep-form-label" htmlFor="message">What's your main goal on LinkedIn?</label>
                <textarea
                  className="ep-form-input"
                  id="message"
                  name="message"
                  rows={3}
                  placeholder="Pipeline, recruiting, fundraising, brand authority…"
                  value={form.message}
                  onChange={handleChange}
                  style={{ resize: "vertical" }}
                />
              </div>
            </div>
            <button type="submit" className="ep-form-submit">
              Request My Free Strategy Call →
            </button>
            <div className="ep-form-note">No commitment. We'll reach out within 24 hours.</div>
          </form>
        </div>

        {/* FINAL CTA */}
        <div className="ep-cta-section">
          <h2>Your peers are already building<br />their reputation. Are you?</h2>
          <p>Join 50+ executives who've turned LinkedIn into their most powerful business asset.</p>
          <div className="ep-cta-btns">
            <button className="ep-btn-primary" onClick={scrollToForm}>Start for $300 →</button>
            <button className="ep-btn-outline" onClick={scrollToForm}>Book a free strategy call</button>
          </div>
          <p style={{ color: "#6B8BAF", fontSize: "11px", marginTop: "1.25rem" }}>
            First month $300 · Then $1,000/mo · Cancel anytime · No contracts
          </p>
        </div>

      </div>

      <footer className="ep-footer">
        © 2026 ExecPresence · LinkedIn Reputation Management for Executives<br />
        <span style={{ marginTop: "6px", display: "block" }}>hello@execpresence.com · Privacy Policy · Terms</span>
      </footer>
    </>
  );
}
