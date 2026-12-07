import { SiteFooter, SiteHeader } from '../components/SiteChrome';

export default function StudioPage() {
  return (
    <div className="p-studio">
      <SiteHeader active="about" />
      <header className="hero drifting-field studio-left-banner">
        <div className="wrap">
          <div className="studio-top-pills">
            <div><span className="studio-pill studio-live">About Salaro</span></div>
            <div><span className="studio-pill">UK-led · delivery team in India</span></div>
          </div>
          <div className="hero-inner">
            <div className="studio-architecture">
              <div className="studio-cap lab"><span>How we work</span><span>One team</span></div>
              <div className="studio-blueprint">
                <svg viewBox="0 0 420 300" role="img" aria-label="A project moving from planning through design and development">
                  <defs>
                    <pattern id="studio-grid-current" width="20" height="20" patternUnits="userSpaceOnUse">
                      <path d="M20 0H0V20" fill="none" stroke="#b9ad9b" strokeWidth=".5" opacity=".35" />
                    </pattern>
                  </defs>
                  <rect x="8" y="8" width="404" height="284" rx="12" fill="url(#studio-grid-current)" />
                  <path d="M92 150H165M255 150H328" stroke="#9c8f7c" strokeWidth="2" strokeDasharray="5 6" />
                  {[
                    { x: 24, label: 'PLAN', color: '#7a2f1c', fill: '#f2e3d8' },
                    { x: 166, label: 'DESIGN', color: '#526b59', fill: '#e3ebe0' },
                    { x: 308, label: 'DELIVER', color: '#79613b', fill: '#efe4cf' },
                  ].map((step) => (
                    <g key={step.label}>
                      <rect x={step.x} y="112" width="88" height="76" rx="8" fill={step.fill} stroke={step.color} />
                      <circle cx={step.x + 14} cy="126" r="4" fill={step.color} />
                      <text x={step.x + 44} y="154" textAnchor="middle" fontSize="12" fontFamily="monospace" fill={step.color}>{step.label}</text>
                      <path d={`M${step.x + 18} 168h52`} stroke={step.color} opacity=".35" />
                    </g>
                  ))}
                </svg>
              </div>
              <div className="studio-legend">
                {['Direct communication', 'Clear scope', 'Regular updates'].map((label, index) => (
                  <span key={label}><b>0{index + 1}</b>{label}</span>
                ))}
              </div>
            </div>
            <div className="hero-copy">
              <div className="eyebrow lab a">About Salaro</div>
              <h1 className="serif">
                <span className="reveal-line"><span>A UK-led <span className="it">consultancy</span>,</span></span>
                <span className="reveal-line"><span>working as one team.</span></span>
              </h1>
              <p className="sub">Salar Golestanian leads the business from Guildford, Surrey. Our delivery team in India works with him to plan and deliver websites and digital products.</p>
              <a className="studio-primary" href="#studio-services">How we work <span>↘</span></a>
            </div>
          </div>
        </div>
      </header>

      <div className="signal-line" />

      <section className="svc studio-service studio-service-0" id="studio-services">
        <div className="wrap">
          <div className="svc-row">
            <div className="rv in svc-copy">
              <div className="svc-node"><span className="svc-node-dot" /><div className="num lab">01 / Who you work with</div></div>
              <h3 className="serif">Direct contact, one team.</h3>
              <p className="desc">You speak directly with Salar about your goals, priorities and decisions. The delivery team in India works on the design and development, with clear handovers and regular updates.</p>
              <a href="/contact" className="arwlink">Talk to Salaro <span className="arw">→</span></a>
            </div>
            <div className="rv in fig-box">
              <div className="service-visual-head"><span>WHO YOU WORK WITH</span><span>01 / 02</span></div>
              <div className="fig-inner">
                <svg viewBox="0 0 520 260" role="img" aria-label="Salar in the UK working with the delivery team in India">
                  <path d="M112 130H408" stroke="#b9ad9b" strokeWidth="2" strokeDasharray="6 8" />
                  <circle cx="112" cy="130" r="58" fill="#f2e3d8" stroke="#7a2f1c" />
                  <circle cx="408" cy="130" r="58" fill="#e3ebe0" stroke="#526b59" />
                  <path d="M92 130a20 20 0 1 1 40 0a20 20 0 0 1-40 0M82 168c4-17 16-26 30-26s26 9 30 26" fill="none" stroke="#7a2f1c" strokeWidth="3" />
                  <circle cx="408" cy="112" r="16" fill="none" stroke="#526b59" strokeWidth="3" />
                  <path d="M378 160c4-22 16-33 30-33s26 11 30 33M378 130h60M408 96c-14 17-14 34 0 48M408 96c14 17 14 34 0 48" fill="none" stroke="#526b59" strokeWidth="2" />
                  <text x="112" y="222" textAnchor="middle" fontSize="13" fontFamily="monospace" fill="#5c5348">UK LEAD</text>
                  <text x="408" y="222" textAnchor="middle" fontSize="13" fontFamily="monospace" fill="#5c5348">INDIA TEAM</text>
                </svg>
              </div>
              <div className="service-visual-foot"><span><i />Direct contact</span><span><i />Shared delivery</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="svc studio-service studio-service-1">
        <div className="wrap">
          <div className="svc-row">
            <div className="rv in svc-copy">
              <div className="svc-node"><span className="svc-node-dot" /><div className="num lab">02 / How we work</div></div>
              <h3 className="serif">Clear decisions and visible progress.</h3>
              <p className="desc">We keep communication direct, explain decisions in plain language and agree scope before building. You can see progress and discuss changes as the work moves forward.</p>
              <a href="/contact" className="arwlink">Discuss your project <span className="arw">→</span></a>
            </div>
            <div className="rv in fig-box">
              <div className="service-visual-head"><span>PROJECT APPROACH</span><span>02 / 02</span></div>
              <div className="fig-inner">
                <svg viewBox="0 0 520 260" role="img" aria-label="A clear project plan with regular progress reviews">
                  <path d="M72 130H448" stroke="#b9ad9b" strokeWidth="2" />
                  {[92,204,316,428].map((x, index) => (
                    <g key={x}>
                      <circle cx={x} cy="130" r="24" fill={['#f2e3d8', '#e3ebe0', '#e2e9ed', '#efe4cf'][index]} stroke={['#7a2f1c', '#526b59', '#405d70', '#79613b'][index]} />
                      <text x={x} y="136" textAnchor="middle" fontSize="13" fontFamily="monospace" fill="#5c5348">0{index + 1}</text>
                      <path d={`M${x - 26} 184h52`} stroke="#b9ad9b" strokeWidth="2" />
                    </g>
                  ))}
                  <text x="92" y="222" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#5c5348">AGREE</text>
                  <text x="204" y="222" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#5c5348">PLAN</text>
                  <text x="316" y="222" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#5c5348">BUILD</text>
                  <text x="428" y="222" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#5c5348">REVIEW</text>
                </svg>
              </div>
              <div className="service-visual-foot"><span><i />Agree scope</span><span><i />Review progress</span></div>
            </div>
          </div>
        </div>
      </section>

      <div className="dark-block">
        <div className="cta rv in">
          <h2 className="serif">Let's start with a <em>conversation.</em></h2>
          <p>Talk directly with Salar about your goals and what you need from your next digital project.</p>
          <div className="btns">
            <a href="/contact" className="b1">Start a conversation</a>
            <a href="mailto:hello@salaro.com" className="b2">hello@salaro.com</a>
          </div>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}
