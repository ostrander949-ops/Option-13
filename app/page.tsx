
'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'

export default function HomePage(){
  const lines = [
    'Personalized playbooks for <strong>$500</strong>',
    'Custom route plans for <strong>$500</strong>',
    'Personnel reports for <strong>$500</strong>',
    'Custom territory plans for <strong>$500</strong>',
    'Referral data analytics for <strong>$500</strong>',
  ]

  const [index, setIndex] = useState(0)
  const [hover, setHover] = useState(false)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (!hover) {
      timerRef.current = setInterval(() => {
        setIndex((i) => (i + 1) % lines.length)
      }, 5000)
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
        timerRef.current = null
      }
    }
  }, [hover])

  return (
    <main>
      {/* HERO */}
      <section id="why" className="container hero">
        <div className="hero-wrap">
          <div>
            <div className="kicker">Why we do it</div>
            <h1>Hospice is a sacred promise. It's our responsibility to sell it well.</h1>

            <p className="para">
              Too many hospices struggle to keep that promise: agencies can close, margins get thin, and even strong
              agencies wobble when census dips—or when it surges and you're scrambling, overpaying RNs. Finding and keeping
              great liaisons is hard, onboarding takes time, referral sources change and reputation suffers if there's a service failure.
            </p>

            <p className="para">
              Exceptional liaisons are stewards of your brand. They earn trust with physicians and discharge planners,
              bring empathy and presence to every conversation, and uphold a standard of professionalism that reflects
              your agency’s values. One underperforming rep can stall growth, stress operations, and strain relationships
              the whole community depends on.
            </p>

            <p className="para">
              We help you steady the system. Starting with <strong>IGNITE</strong>—a focused 60-minute assessment—we map the
              referral path, clarify roles, and deliver a preliminary playbook. Then we operationalize the <strong>FLOW method</strong>
              and strategic planning (with in-person <strong>Sales Kickoffs</strong> available) so your reputation and referrals rise together.
            </p>

            <div className="hero-cta">
              <a className="ds-btn ds-btn-primary" href="https://calendly.com/montgomery-ostrander-sandler" target="_blank" rel="noopener">
                Book IGNITE
              </a>
              <a className="ds-link" href="/contact">Talk to us</a>
            </div>
          </div>

          {/* Right-side rotating hover offer */}
          <div>
            <div
              className="ds-hero-offer"
              onMouseEnter={() => setHover(true)}
              onMouseLeave={() => setHover(false)}
              onClick={(e) => {
                const target = e.target as HTMLElement
                const anchor = target.closest('a')
                if (!anchor) window.open('https://calendly.com/montgomery-ostrander-sandler','_blank','noopener')
              }}
              aria-live="polite"
            >
              {!hover && (
                <div className="ds-hero-rotating">
                  <span className="ds-hero-line" dangerouslySetInnerHTML={{__html: lines[index]}} />
                </div>
              )}
              {hover && (
                <div className="ds-hero-hover">
                  <p className="ds-hover-title">IGNITE Session — $500</p>
                  <p className="ds-hover-sub">60-minute Zoom meeting</p>
                  <ul className="ds-hero-options">
                    <li>Performance gap analysis</li>
                    <li>Referral map</li>
                    <li>Preliminary playbook</li>
                  </ul>
                  <div className="ds-hero-links" style={{marginTop: '10px'}}>
                    <a className="ds-btn ds-btn-primary" href="https://calendly.com/montgomery-ostrander-sandler" target="_blank" rel="noopener">
                      Book IGNITE
                    </a>
                    <a className="ds-link" href="/contact">Contact</a>
                  </div>
                  <div className="ds-hero-options">
                    Options after IGNITE: Playbooks, Route Plans, Personnel Reports, Territory Plans, Referral Analytics — each $500.
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* OFFERINGS */}
      <section id="offerings" className="container section">
        <h2>Offerings</h2>
        <p className="sub">Start with <strong>IGNITE</strong>, then scale with training or engage us for deeper transformation.</p>

        <div className="ds-grid">
          <article className="ds-card">
            <h3>IGNITE — Assessment & Activation</h3>
            <p>In a 60‑minute Zoom, we analyze your current referral path, surface bottlenecks, and deliver a preliminary playbook your team can use immediately.</p>
            <div className="options">
              <h4>Available only after IGNITE:</h4>
              <ul>
                <li>Personalized Playbook — <strong>$500</strong></li>
                <li>Custom Route Plan — <strong>$500</strong></li>
                <li>Personnel Report — <strong>$500</strong></li>
                <li>Custom Territory Plan — <strong>$500</strong></li>
                <li>Referral Data Analytics — <strong>$500</strong></li>
              </ul>
            </div>
            <div className="ds-price">$500</div>
            <div style={{marginTop:'8px'}}>
              <a className="ds-btn ds-btn-primary" href="https://calendly.com/montgomery-ostrander-sandler" target="_blank" rel="noopener">Book IGNITE</a>
            </div>
          </article>

          <article className="ds-card">
            <h3>Group Training (Monthly)</h3>
            <p>Customized weekly Zooms for your agency, team, and territories. We operationalize FLOW, sharpen field execution, and measure lift in referrals.</p>
            <div className="options">
              <h4>Optional add‑ons:</h4>
              <ul>
                <li>Personnel Report (per individual) — <strong>$500</strong></li>
                <li>3rd‑Party Performance Gap Analysis — <strong>$5,000</strong></li>
              </ul>
            </div>
            <div className="ds-price">$5,000 / month</div>
            <div style={{marginTop:'8px'}}>
              <a className="ds-btn ds-btn-primary" href="https://calendly.com/montgomery-ostrander-sandler" target="_blank" rel="noopener">Discuss training</a>
            </div>
          </article>

          <article className="ds-card">
            <h3>Custom Consulting</h3>
            <p>Strategic planning, sales motion design, data & BI, leadership development, NASW ethics and compliance—tailored to organizational goals.</p>
            <div className="options">
              <h4>Flagship:</h4>
              <ul>
                <li>Sales Kickoff (IGNITE Live) — in‑person, 2 days of training — <strong>$10,000</strong></li>
              </ul>
            </div>
            <p className="ds-small">We align territories, coverage models, dashboards, and coaching so growth becomes system‑driven—not personality‑driven.</p>
            <div style={{marginTop:'8px'}}>
              <a className="ds-btn ds-btn-primary" href="https://calendly.com/montgomery-ostrander-sandler" target="_blank" rel="noopener">Request a scope</a>
            </div>
          </article>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="container section">
        <h2>About Discovery Science</h2>
        <p className="sub">We combine Sandler‑style field execution with data‑driven planning to raise referrals quickly and sustainably.</p>
        <div className="about">
          <div className="avatar">
            <Image
              src="/monty.jpg"
              alt="Montgomery Ostrander — Discovery Science"
              width={320}
              height={320}
              priority
              style={{ objectFit: 'cover' }}
            />
          </div>
          <div>
            <h3>Montgomery Ostrander, Founder</h3>
            <p className="ds-small">Sales leader and trainer with deep hospice & home health experience. Former Director of Business Development, Microsoft Partner Business Manager, and GTM lead in health tech. Creator of the FLOW method and The Liaison Method for healthcare sales.</p>
            <p className="ds-small">Monty helps teams replace “hero selling” with a codified motion—so new hires ramp faster, top reps soar higher, and admissions become predictable.</p>
            <div style={{marginTop:'10px'}}>
              <a className="ds-btn ds-btn-primary" href="https://calendly.com/montgomery-ostrander-sandler" target="_blank" rel="noopener">Book IGNITE</a>
              <a className="ds-link" href="/contact" style={{marginLeft:'12px'}}>Contact</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
