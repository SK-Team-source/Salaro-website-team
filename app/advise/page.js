import { SiteFooter, SiteHeader } from '../components/SiteChrome';

const adviceSteps = [
  ['Plan', 'Clarify the goals, constraints and possible approaches.'],
  ['Review', 'Look at an existing website, product or delivery process.'],
  ['Recommend', 'Set out practical next steps in plain language.'],
];

export default function AdvisePage() {
  return (
    <div className="pg-advise">
      <SiteHeader active="services" />
      <header className="masthead advise-editorial">
        <div className="wrap">
          <div className="grid">
            <div className="advise-visual rv in">
              <div className="advise-pill">Independent perspective</div>
              <div className="advise-panel">
                <div className="advise-label lab">A clearer direction <span>01 / 03</span></div>
                <svg viewBox="0 0 360 270" aria-hidden="true" className="advise-compass">
                  <g fill="none" stroke="#b9aa96" strokeWidth="1">
                    <circle cx="180" cy="135" r="91" />
                    <circle cx="180" cy="135" r="68" strokeDasharray="2 5" />
                    <circle cx="180" cy="135" r="42" />
                    <path d="M180 24V246M69 135H291M116 71L244 199M116 199L244 71" opacity=".45" />
                    <path d="M180 44L259 181H101Z" stroke="#526b59" strokeDasharray="4 5" />
                  </g>
                  <g className="advise-orbit"><circle cx="180" cy="44" r="5" fill="#7a2f1c" /><circle cx="180" cy="226" r="3" fill="#526b59" /></g>
                  <g className="advise-needle"><path d="M180 72L193 135L180 198L167 135Z" fill="#7a2f1c" /><path d="M180 135L180 198L167 135Z" fill="#bda98b" /></g>
                  <circle cx="180" cy="135" r="9" fill="#f5f0e6" stroke="#7a2f1c" />
                  <g fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#526b59" textAnchor="middle"><text x="180" y="15">PLAN</text><text x="61" y="202">REVIEW</text><text x="300" y="202">DECIDE</text></g>
                </svg>
                <div className="advise-caption"><span className="serif">Clarity first.</span><span className="lab">Practical next steps</span></div>
              </div>
            </div>
            <div className="advise-copy rv in">
              <div className="advise-pill">UK-led advice</div>
              <div className="advise-copy-inner">
                <div className="eyebrow lab a kicker">Services · Digital advice</div>
                <h1>Get a clear view <span className="it">before</span> you commit.</h1>
                <p className="lead">Salar Golestanian leads the work from the UK, with delivery support from our team in India. We help businesses decide what to build, improve or leave as it is.</p>
                <div className="aside">
                  <div className="row"><span className="k">Service</span><span className="v">Digital advice</span></div>
                  <div className="row"><span className="k">Approach</span><span className="v">Independent and practical</span></div>
                  <div className="row"><span className="k">Outcome</span><span className="v">Clear next steps</span></div>
                  <div className="cta"><a href="/contact" className="btn-line">Talk through a question <span className="arw">→</span></a></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <nav className="subnav" aria-label="On this page">
        <div className="wrap">
          <a href="#help" className="on">What we can help with</a>
          <a href="#conversation">A practical first conversation</a>
          <span className="grow" />
          <a href="/contact" className="mini-cta">Contact Salaro →</a>
        </div>
      </nav>

      <section className="signals band" id="help">
        <div className="wrap">
          <div className="head-row rv in">
            <h2 className="serif">What we can <span className="it">help with.</span></h2>
            <p className="desc">We can review a planned website or platform change, help make sense of a technical problem, or give your team an independent view of the next steps.</p>
          </div>
          <div className="sig-grid">
            {adviceSteps.map(([title, description], index) => (
              <div className="sig" key={title}>
                <div className="signal-top">
                  <div className="n serif">0{index + 1}</div>
                  <svg className="signal-art" viewBox="0 0 100 60" aria-hidden="true">
                    {index === 0 && <><path d="M12 44H86M20 44V28H34V44M42 44V18H56V44M64 44V8H78V44" /><path className="signal-motion" d="M18 24L48 12L76 4" /></>}
                    {index === 1 && <><path d="M12 28H35L45 12L57 44L67 28H88" /><circle className="signal-pulse" cx="45" cy="12" r="5" /></>}
                    {index === 2 && <><rect x="15" y="8" width="46" height="40" rx="3" /><path d="M24 19H50M24 27H44M24 35H39" /><circle cx="65" cy="34" r="13" /><path className="signal-motion" d="M74 44L87 55" /></>}
                  </svg>
                </div>
                <h4 className="serif">{title}</h4>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ethos" id="conversation">
        <div className="wrap">
          <div className="grid">
            <div className="rv in">
              <div className="eyebrow lab a">A practical first conversation</div>
              <div className="small serif">Start with what you are unsure about.</div>
            </div>
            <div className="big serif rv in">
              Tell us what you are considering and what you are unsure about. We will discuss whether our experience is a fit and agree the scope and fee before any advisory work begins.
              <p className="actions"><a href="/contact" className="btn-line">Contact Salaro <span className="arw">→</span></a></p>
            </div>
          </div>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
