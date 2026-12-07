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
                  <span className="lab advice-stage">{['Define direction', 'Assess the system', 'Clarify next steps'][index]}</span>
                </div>
                <div className="advice-diagram">
                  <svg className="signal-art" viewBox="0 0 240 120" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {index === 0 && <><rect x="25" y="18" width="190" height="84" rx="4"/><path d="M25 39H215M40 29H65M45 58H90M45 72H78M45 86H85"/><rect x="110" y="76" width="20" height="14" className="diagram-wash advice-bar" style={{animationDelay:"0s"}}/><rect x="141" y="61" width="20" height="29" className="diagram-wash advice-bar" style={{animationDelay:".25s"}}/><rect x="172" y="46" width="20" height="44" className="diagram-wash advice-bar" style={{animationDelay:".5s"}}/><path className="signal-motion" d="M112 66L151 48L190 30"/>{[[112,66],[151,48],[190,30]].map(([x,y],i)=><circle key={x} className="inner-milestone" cx={x} cy={y} r="4" style={{animationDelay:`${i*.7}s`}}/>)}<circle className="advice-travel" cx="112" cy="66" r="3" fill="currentColor"/></>}
                    {index === 1 && <><rect x="30" y="20" width="155" height="80" rx="4"/><path d="M30 38H185M42 29H62"/><path className="inner-wave" d="M45 68H67L79 51L94 83L108 62H129"/><g className="inner-lens"><circle cx="160" cy="69" r="27" className="diagram-wash"/><circle cx="160" cy="69" r="19"/><path d="M180 88L205 109" strokeWidth="3"/><circle className="signal-pulse" cx="160" cy="69" r="5"/><path className="advice-scan" d="M145 69H175"/><circle className="advice-ring" cx="160" cy="69" r="19"/></g></>}
                    {index === 2 && <><rect x="48" y="12" width="144" height="96" rx="4"/><path d="M65 29H145M65 38H125"/>{[52,72,92].map((y,i)=><g key={y}><rect x="65" y={y-8} width="13" height="13" rx="2" className="diagram-wash"/><path className="advice-check" style={{animationDelay:`${i*.55}s`}} d={`M68 ${y-2}l3 3 5 -6`}/><path d={`M88 ${y-2}H172`} opacity=".25"/><path className="inner-progress" style={{animationDelay:`${i*.55}s`}} d={`M88 ${y-2}H172`}/></g>)}<circle className="inner-complete" cx="207" cy="91" r="12"/><path className="inner-complete" d="M201 91l4 4 8 -9"/></>}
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
