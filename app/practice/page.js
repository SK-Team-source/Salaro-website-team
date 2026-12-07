import { SiteFooter, SiteHeader } from '../components/SiteChrome';

const projectSteps = [
  ['Strategy', 'Agree the goals, scope and approach before work begins.'],
  ['Design', 'Shape and review the main pages and user journeys before development.'],
  ['Develop', 'Build the agreed work with regular progress updates and review.'],
  ['Launch', 'Prepare the site to go live and agree any further work separately.'],
];

export default function PracticePage() {
  return (
    <div className="p-practice practice-signature">
      <SiteHeader active="services" />
      <header className="hero drifting-field">
        <div className="wrap">
          <div className="hero-inner">
            <div className="hero-copy">
              <div className="eyebrow lab a">Services</div>
              <div className="practice-hero-body">
                <h1 className="serif">Digital work, <span className="rust">explained</span> clearly.</h1>
                <p className="sub">Salar Golestanian leads the business from the UK, working with an experienced delivery team in India. Together, we plan, design, build and launch websites and digital products.</p>
                <div className="practice-hero-actions">
                  <a href="/contact" className="practice-project-cta">Start a conversation <span aria-hidden="true">→</span></a>
                  <a href="/work" className="practice-work-cta">Explore our work <span aria-hidden="true">↗</span></a>
                </div>
              </div>
              <div className="practice-hero-details">
                <div className="practice-hero-disciplines lab"><span>Strategy</span><span>Design</span><span>Development</span></div>
              </div>
            </div>
            <div className="hero-viz">
              <div className="viz-cap"><span className="lab a">How we work</span><span className="lab">UK-led · delivery team in India</span></div>
              <div className="practice-globe-art" role="img" aria-label="A connected digital delivery team">
                <svg viewBox="0 0 680 380" aria-hidden="true">
                  <defs>
                    <pattern id="practiceDots" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#526b59" opacity=".65" /></pattern>
                     <radialGradient id="practiceSphere" cx="35%" cy="28%" r="75%"><stop stopColor="#fffdf8" /><stop offset="1" stopColor="#e7d8c3" /></radialGradient>
                    <linearGradient id="practiceOrbit"><stop stopColor="#b5c7b7" /><stop offset="1" stopColor="#b46a42" /></linearGradient>
                  </defs>
                  <ellipse cx="340" cy="190" rx="290" ry="95" transform="rotate(-17 340 190)" fill="none" stroke="url(#practiceOrbit)" strokeDasharray="3 7" />
                  <circle cx="340" cy="190" r="142" fill="url(#practiceSphere)" stroke="#cdbba3" />
                  <g fill="none" stroke="#cbbda9" strokeWidth="1" opacity=".65">
                    <ellipse cx="340" cy="190" rx="72" ry="142" />
                    <ellipse cx="340" cy="190" rx="118" ry="142" />
                    <ellipse cx="340" cy="190" rx="142" ry="48" />
                    <ellipse cx="340" cy="190" rx="142" ry="98" />
                  </g>
                  <g fill="url(#practiceDots)" opacity=".8"><path d="M257 91l38 -20 36 13 12 24 39 7 28 27 -16 24 -37 -3 -17 26 -31 -12 -15 -34 -31 -12Z"/><path d="M305 181l36 4 31 25 -10 42 -26 48 -20 -19 -10 -39 -23 -30Z"/><path d="M390 117l45 5 28 29 13 42 -20 30 -24 -13 -12 -35 -30 -17Z"/></g>
                   <path className="signature-orbit" d="M225 154C270 74 402 82 456 211" fill="none" stroke="#b5735a" strokeWidth="5" opacity=".22" />
                   <path d="M225 154C270 74 402 82 456 211" fill="none" stroke="#7a2f1c" strokeWidth="2" />
                  <circle className="signature-beacon" cx="225" cy="154" r="15" fill="none" stroke="#7a2f1c" />
                   <circle className="signature-beacon" cx="456" cy="211" r="15" fill="none" stroke="#526b59" />
                   <circle cx="225" cy="154" r="8" fill="#7a2f1c" />
                  <circle cx="456" cy="211" r="8" fill="#526b59" />
                  <text x="225" y="136" textAnchor="middle" fill="#5c5348" fontFamily="monospace" fontSize="13">UK</text>
                  <text x="456" y="237" textAnchor="middle" fill="#5c5348" fontFamily="monospace" fontSize="13">INDIA</text>
                </svg>
              </div>
              <div className="practice-proof-grid">
                <div><b>UK</b><span>Business led by Salar</span></div>
                <div><b>India</b><span>Experienced delivery team</span></div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <nav className="practice-index" aria-label="On this page">
        <div className="wrap">
          <span className="lab">Explore the practice</span>
          <div className="practice-index-links">
            <a href="#project">How a project works <span aria-hidden="true">↘</span></a>
            <a href="#team">Who you work with <span aria-hidden="true">↘</span></a>
          </div>
        </div>
      </nav>

      <section className="row contour-drift client-delivery" id="project">
        <div className="wrap">
          <div className="grid">
            <div className="rowhead rv in">
              <div className="num lab a">01 / How a project works</div>
              <h2 className="serif">Clear steps, <span className="rust">from the start.</span></h2>
            </div>
            <div className="content rv in">
              <p>We start by understanding your business, your customers and what needs to change. You see the plan and the design before development begins. Our team shares progress as it builds, then prepares the site for launch.</p>
              <ul className="client-flow">
                {projectSteps.map(([title, description], index) => (
                  <li key={title}>
                    <span className="client-node" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                    <strong>{title}</strong>
                    <small>{description}</small>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="row client-global" id="team">
        <div className="wrap">
          <div className="grid">
            <div className="rowhead rv in">
              <div className="num lab a">02 / Who you work with</div>
              <h2 className="serif">UK-led. <span className="rust">Delivered together.</span></h2>
            </div>
            <div className="content rv in">
              <div className="loc">
                <span className="ic" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d="M12 22C12 22 5 14 5 9a7 7 0 0 1 14 0c0 5-7 13-7 13Z" /><circle cx="12" cy="9" r="2.5" /></svg>
                </span>
                <div><h4 className="serif">Salar Golestanian · UK</h4><p>You work directly with Salar in the UK.</p></div>
              </div>
              <div className="loc">
                <span className="ic" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M3 12H21M12 3a14 14 0 0 1 0 18" /></svg>
                </span>
                <div><h4 className="serif">Delivery team · India</h4><p>Our delivery team in India works with him on design, development and project delivery.</p></div>
              </div>
              <div className="client-connection"><span>Salar leads your project</span><i aria-hidden="true" /><span>Our team delivers the work</span></div>
              <p className="loc-note">We agree who is doing what, how we will communicate and what is included before the project starts.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta" id="start-project">
        <div className="wrap">
          <div className="rv in">
            <div className="lab">Ready to start?</div>
            <h2 className="serif">Let's talk through your <em>project</em>.</h2>
            <div className="btns">
              <a href="/contact" className="btn-primary">Start a conversation <span>→</span></a>
              <a href="/work" className="btn-ghost">Explore our work</a>
            </div>
          </div>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
