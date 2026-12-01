'use client';
import { useEffect, useState } from 'react';
import CapabilityDemo from './components/CapabilityDemo';
import CaseStudies from './components/CaseStudies';
import PhpNoticeBar from './components/PhpNoticeBar';

export default function HomePage() {
  const [activeStage, setActiveStage] = useState(0);
  const [stagePaused, setStagePaused] = useState(false);
  const [stageFocused, setStageFocused] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', email: '', website: '' });
  const [contactStatus, setContactStatus] = useState('idle');
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer;
    const sync = () => { clearTimeout(timer); if (!motion.matches && !stagePaused && !stageFocused && !document.hidden) timer = setTimeout(() => setActiveStage(i => (i + 1) % 5), 5000); };
    sync(); motion.addEventListener('change', sync); document.addEventListener('visibilitychange', sync);
    return () => { clearTimeout(timer); motion.removeEventListener('change', sync); document.removeEventListener('visibilitychange', sync); };
  }, [activeStage, stagePaused, stageFocused]);
  useEffect(() => {
    const elements = document.querySelectorAll('.p-home .rv');
     const bands = document.querySelectorAll('.p-home .agency-atmosphere');
     const motionObserver = 'IntersectionObserver' in window ? new IntersectionObserver(entries => entries.forEach(entry => entry.target.classList.toggle('agency-visible', entry.isIntersecting))) : null;
     bands.forEach(el => motionObserver ? motionObserver.observe(el) : el.classList.add('agency-visible'));
    if (!('IntersectionObserver' in window)) {
      elements.forEach(el => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    }), { threshold: 0, rootMargin: '0px 0px -16px 0px' });
    elements.forEach(el => io.observe(el));
    return () => { io.disconnect(); motionObserver?.disconnect(); };
  }, []);

  async function handleContactSubmit(event) {
    event.preventDefault();
    setContactStatus('sending');
    const website = contactForm.website.trim();
    const message = `I’d like a free website check.${website ? ` Website: ${website}` : ' I do not have a website yet.'}`;

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: contactForm.name,
          email: contactForm.email,
          company: '',
          message,
        }),
      });
      setContactStatus(response.ok ? 'sent' : 'error');
    } catch {
      setContactStatus('error');
    }
  }

  function updateContactField(field, value) {
    setContactForm(form => ({ ...form, [field]: value }));
    setContactStatus(status => status === 'error' ? 'idle' : status);
  }

  return (
    <div className="p-home home-signature">
        <PhpNoticeBar />
        <div className="topbar">
          <div className="wrap">
            <a href="/" className="brand">Sala<span>ro</span></a>
            <nav id="home-navigation" className="nav"><a href="/practice">Services</a><a href="/work">Our Work</a><a href="/studio">About</a><a href="/contact">Contact</a></nav>
            <button type="button" className="menu-toggle" aria-expanded="false" aria-label="Toggle navigation menu"><span className="menu-icon" aria-hidden="true"></span><span className="menu-label">Menu</span></button>
            <a href="/contact" className="top-cta">Start a project</a>
          </div>
        </div>


        <header className="hero drifting-field hero-motion-v13" onPointerLeave={e=>{e.currentTarget.style.removeProperty("--hero-x");e.currentTarget.style.removeProperty("--hero-y");}} onPointerMove={e=>{const r=e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty("--hero-x",`${e.clientX-r.left}px`);e.currentTarget.style.setProperty("--hero-y",`${e.clientY-r.top}px`);}}>
          <div className="hero-wired-field hero-network-field" aria-hidden="true">
            <svg className="hero-network-svg" viewBox="0 0 1920 900" preserveAspectRatio="none" focusable="false">
              <defs>
                <filter id="heroGlow"><feGaussianBlur stdDeviation="2.5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
              </defs>
              <g className="hero-net-grid">
                <path d="M0 150 H1920M0 300 H1920M0 450 H1920M0 600 H1920M0 750 H1920" />
                <path d="M240 0 V900M480 0 V900M720 0 V900M960 0 V900M1200 0 V900M1440 0 V900M1680 0 V900" />
              </g>
              <g className="hero-wire wire-copper"><path d="M0 70 H120 L170 28 H430 L480 74 H640 L700 40"/><path className="wire-signal" d="M0 70 H120 L170 28 H430 L480 74 H640 L700 40" pathLength="100" style={{animationDelay:'0s'}}/><circle cx="170" cy="28" r="3.5"/><circle cx="480" cy="74" r="3"/><circle className="node-pulse" cx="480" cy="74" r="3"/></g>
              <g className="hero-wire wire-teal"><path d="M0 320 H42 L82 280 V160 L124 118 H220"/><path className="wire-signal" d="M0 320 H42 L82 280 V160 L124 118 H220" pathLength="100" style={{animationDelay:'-1.2s'}}/><circle cx="82" cy="280" r="3.5"/><circle cx="124" cy="118" r="3"/><circle className="node-pulse" cx="82" cy="280" r="3.5"/></g>
              <g className="hero-wire wire-copper"><path d="M0 660 H50 L86 624 V450 L130 406"/><path className="wire-signal" d="M0 660 H50 L86 624 V450 L130 406" pathLength="100" style={{animationDelay:'-2.4s'}}/><circle cx="86" cy="624" r="3.5"/><circle className="node-pulse" cx="86" cy="624" r="3.5"/></g>
              <g className="hero-wire wire-teal"><path d="M560 0 V45 L610 90 H760 L810 140"/><path className="wire-signal" d="M560 0 V45 L610 90 H760 L810 140" pathLength="100" style={{animationDelay:'-3.1s'}}/><circle cx="610" cy="90" r="3.5"/><circle className="node-pulse" cx="610" cy="90" r="3.5"/></g>
              <g className="hero-wire wire-copper"><path d="M980 900 V820 L1030 770 V640 L1080 590"/><path className="wire-signal" d="M980 900 V820 L1030 770 V640 L1080 590" pathLength="100" style={{animationDelay:'-4s'}}/><circle cx="1030" cy="770" r="3.5"/><circle className="node-pulse" cx="1030" cy="770" r="3.5"/></g>
              <g className="hero-wire wire-teal"><path d="M1540 0 V50 L1590 96 H1720 L1790 156 H1920"/><path className="wire-signal" d="M1540 0 V50 L1590 96 H1720 L1790 156 H1920" pathLength="100" style={{animationDelay:'-5.2s'}}/><circle cx="1590" cy="96" r="3.5"/><circle cx="1790" cy="156" r="3"/><circle className="node-pulse" cx="1790" cy="156" r="3.5"/></g>
              <g className="hero-wire wire-copper"><path d="M1920 280 H1855 L1810 325 V460 L1755 515 H1640"/><path className="wire-signal" d="M1920 280 H1855 L1810 325 V460 L1755 515 H1640" pathLength="100" style={{animationDelay:'-6.4s'}}/><circle cx="1810" cy="325" r="3.5"/><circle cx="1755" cy="515" r="3"/><circle className="node-pulse" cx="1810" cy="325" r="3.5"/></g>
              <g className="hero-wire wire-teal"><path d="M1920 560 H1860 L1820 600 V700 L1770 750 H1680"/><path className="wire-signal" d="M1920 560 H1860 L1820 600 V700 L1770 750 H1680" pathLength="100" style={{animationDelay:'-7.3s'}}/><circle cx="1820" cy="600" r="3.5"/><circle className="node-pulse" cx="1820" cy="600" r="3.5"/></g>
              <g className="hero-wire wire-copper"><path d="M1920 860 H1760 L1710 810 H1580 L1530 760"/><path className="wire-signal" d="M1920 860 H1760 L1710 810 H1580 L1530 760" pathLength="100" style={{animationDelay:'-8.5s'}}/><circle cx="1710" cy="810" r="3.5"/><circle className="node-pulse" cx="1710" cy="810" r="3.5"/></g>
              <g className="hero-wire wire-teal"><path d="M360 900 V830 L410 780 H520 L560 740"/><path className="wire-signal" d="M360 900 V830 L410 780 H520 L560 740" pathLength="100" style={{animationDelay:'-9.6s'}}/><circle cx="410" cy="780" r="3.5"/><circle className="node-pulse" cx="410" cy="780" r="3.5"/></g>
              <g className="hero-wire wire-copper"><path d="M1320 0 V60 L1360 100 V210 L1410 260"/><path className="wire-signal" d="M1320 0 V60 L1360 100 V210 L1410 260" pathLength="100" style={{animationDelay:'-10.8s'}}/><circle cx="1360" cy="100" r="3.5"/><circle className="node-pulse" cx="1360" cy="100" r="3.5"/></g>
            </svg>
          </div>
          <div className="hero-net-notes" aria-hidden="true">
            <span className="hero-net-note note-arch"><i className="note-dot" />System Architecture</span>
            <span className="hero-net-note note-eng"><i className="note-dot" />Custom Engineering</span>
            <span className="hero-net-note note-api"><i className="note-dot" />API Integration</span>
            <span className="hero-net-note note-cloud"><i className="note-dot" />Cloud Ready</span>
            <span className="hero-net-note note-perf"><i className="note-dot" />Performance</span>
          </div>
          <div className="wrap"><div className="grid">
            <div className="hero-left">
              <span className="lab a">A UK-led digital consultancy</span>
              <span className="lab">Practising since 1995</span>
              <EngineeringHero />
            </div>

            <div className="hero-right">
              <div className="hero-kicker"><span></span> BUILD · MIGRATE · ADVISE</div>
              <h1 className="serif"><span className="hero-reveal-part">Websites, online shops and AI tools —</span>{" "}<em className="it hero-reveal-part">built by people</em>{" "}<span className="hero-reveal-part">who've done this for 30 years.</span></h1>
              <p className="sub">We're a small team. You deal directly with the founder, from the first call to launch day and after.</p>
              <div className="actions">
                <a href="/contact" className="btn-line">Get a free website check <span className="arw" aria-hidden="true"><svg className="arw-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg></span></a>
                <a href="tel:+447485222490" className="direct-call">
                  <span className="direct-call-icon" aria-hidden="true"><svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.69 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.26a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.69A2 2 0 0 1 22 16.92z"/><path d="M15 2a7 7 0 0 1 7 7M15 6a3 3 0 0 1 3 3"/></svg></span>
                  <span className="direct-call-content"><span>Or call</span><strong>07485 222490</strong></span><span className="direct-call-arrow" aria-hidden="true">↗</span>
                </a>
              </div>
              <div className="signature-proof" aria-label="Salaro at a glance">
                <div><strong>30+</strong><span>Years in software and the web</span></div>
                <div><strong>Nearly 1,000</strong><span>Websites built since 1995</span></div>
                <div><strong>Direct</strong><span>Access to the founder</span></div>
              </div>
            </div>
          </div></div>
        </header>

        <section className="php-migration band" id="move-from-php">
          <div className="wrap">
            <div className="php-migration-head">
              <div className="php-migration-copy">
                <div className="eyebrow lab a">Is your website getting old?</div>
                <h2 className="serif">Slow, hard to update, or <span className="it">nobody looks after it?</span></h2>
                <p>Many business websites still run on old code that is difficult to maintain and can create security risks. We rebuild your site on fast, secure modern hosting, bringing your words, pictures and search visibility with you.</p>
                <div className="php-migration-price php-price-feature">
                  <span className="php-price-kicker">PHP migration · Starting from</span>
                  <div className="php-price-grid"><div className="php-price-amount"><strong>£300</strong><span>Basic PHP migrations</span></div><div className="php-price-description"><b>Free initial audit</b><p>Existing bespoke applications are quoted individually after a free audit.</p></div></div>
                  <div className="php-price-foot"><span aria-hidden="true">✓</span> Clear pricing · Modern hosting</div>
                </div>
                <a href="/contact" className="btn-line">Get a free website check <span className="arw">→</span></a>
              </div>
              <div className="php-stack" aria-label="From a slow, ageing website to a fast, modern website">
                <div className="php-stack-card php-stack-old"><svg className="php-browser-art" viewBox="0 0 220 144" aria-hidden="true"><rect x="8" y="8" width="204" height="128" rx="5" fill="#fffdf8" stroke="currentColor" strokeOpacity=".45"/><path d="M8 29H212" stroke="currentColor" strokeOpacity=".35"/><g fill="currentColor" opacity=".6"><circle cx="20" cy="19" r="2.5"/><circle cx="29" cy="19" r="2.5"/><circle cx="38" cy="19" r="2.5"/></g><g stroke="currentColor" strokeOpacity=".5" fill="none"><path d="M22 47H198V66H22Z M22 76H76V122H22Z M86 76H198 M86 87H185 M86 98H193 M86 109H160"/><path className="php-art-pulse" d="M91 120h18l5-8 7 15 6-7h25" strokeWidth="2"/></g></svg><span className="lab">Before</span><strong>Old site</strong><small>Slow to load · hard to update · security risks</small><i aria-hidden="true">…</i></div>
                <span className="php-stack-arrow" aria-hidden="true"><span>→</span></span>
                <div className="php-stack-card php-stack-new"><svg className="php-browser-art" viewBox="0 0 220 144" aria-hidden="true"><rect x="8" y="8" width="204" height="128" rx="5" fill="#fffdf8" stroke="currentColor" strokeOpacity=".45"/><path d="M8 29H212" stroke="currentColor" strokeOpacity=".35"/><g fill="currentColor" opacity=".6"><circle cx="20" cy="19" r="2.5"/><circle cx="29" cy="19" r="2.5"/><circle cx="38" cy="19" r="2.5"/></g><rect x="21" y="42" width="178" height="38" rx="3" fill="#dce9df"/><path d="M31 53h64M31 62h45" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><path className="php-art-pulse" d="M128 67l12-10 12 4 22-15 13 3" fill="none" stroke="currentColor" strokeWidth="2"/><g fill="#e4ebe2" stroke="currentColor" strokeOpacity=".25"><rect x="21" y="89" width="54" height="33" rx="3"/><rect x="83" y="89" width="54" height="33" rx="3"/><rect x="145" y="89" width="54" height="33" rx="3"/></g></svg><span className="lab">After</span><strong>New site</strong><small>Secure hosting · easier to manage</small><i aria-hidden="true">✓</i></div>
              </div>
            </div>
            <div className="php-includes">
              <div className="eyebrow lab a">What’s included</div>
              <ol>
                <li><span>01</span><div><h3>Free check</h3><p>We review your current site, hosting and risks, then send a short written report.</p></div></li>
                <li><span>02</span><div><h3>Fixed price</h3><p>One price, agreed up front. No surprises.</p></div></li>
                <li><span>03</span><div><h3>Rebuild</h3><p>We rebuild your site on a modern framework, keeping your look, pages and URLs.</p></div></li>
                <li><span>04</span><div><h3>Switch-over</h3><p>Redirects, SEO checks and a carefully planned launch to keep disruption to a minimum.</p></div></li>
                <li><span>05</span><div><h3>Looked after</h3><p>Hosting is £10/month in our Vercel account or £20/month in your own environment. Site support and management is £10/month.</p></div></li>
              </ol>
            </div>
          </div>
        </section>

        <div className="signal-line"></div>

<section className="services band contour-drift capabilities-v21">
          <AgencyAtmosphere kind="capabilities" />
  <div className="wrap">
    <div className="eyebrow lab a rv">What we build</div>

    <div className="svc-heading-price rv">
    <h2 className="serif">
      Everything works on <span className="it">phone, tablet and computer.</span>
    </h2>
      <a href="/build#web" className="svc-heading-offer"><span className="svc-heading-offer-copy"><span className="lab">Website development</span><span>Basic websites from</span></span><strong>£300</strong><span className="svc-heading-arrow" aria-hidden="true">↗</span></a>
    </div>

    <div className="svc-grid rv">

      <div className="svc">
        <div className="svc-visual"><div className="idx serif">01</div></div>
        <CapabilityDemo type={0} />
        <div className="kind lab a">Development</div>
        <h3 className="serif">Websites</h3>
        <p>Fast, easy to read, and easy to find on Google.</p>
        <p className="svc-price"><strong>From £300</strong></p>
        <a href="/build#web" className="arwlink">
          Learn More <span className="arw">→</span>
        </a>
      </div>

      <div className="svc svc-commerce">
        <div className="svc-visual"><div className="idx serif">02</div></div>
        <CapabilityDemo type={1} />
        <div className="kind lab a">Commerce</div>
        <h3 className="serif">Online shops</h3>
        <p>Shopify or custom, with card and PayPal payments.</p>
        <p className="svc-price"><strong>Quoted per project</strong></p>
        <a href="/build#commerce" className="arwlink">
          Learn More <span className="arw">→</span>
        </a>
      </div>

      <div className="svc">
        <div className="svc-visual"><div className="idx serif">03</div></div>
        <CapabilityDemo type={2} />
        <div className="kind lab a">Mobile</div>
        <h3 className="serif">Mobile apps</h3>
        <p>iPhone and Android apps for your customers or staff.</p>
        <p className="svc-price"><strong>Quoted per project</strong></p>
        <a href="/build#apps" className="arwlink">
          Learn More <span className="arw">→</span>
        </a>
      </div>

      <div className="svc">
        <div className="svc-visual"><div className="idx serif">04</div></div>
        <CapabilityDemo type={3} />
        <div className="kind lab a">Intelligence</div>
        <h3 className="serif">AI helpers</h3>
        <p>Chatbots and automation that save you hours of admin.</p>
        <p className="svc-price"><strong>Quoted per project</strong></p>
        <a href="/build#ai" className="arwlink">
          Learn More <span className="arw">→</span>
        </a>
      </div>

    </div>

  </div>
</section>

        <section className="clients band selected-work-v26">
          <div className="wrap rv">
            <div className="eyebrow lab a">Our work</div>
            <h2 className="serif">We build and run <span className="it">our own businesses</span> on the same technology we sell you.</h2>
              <CaseStudies />
          </div>
        </section>

        <div className="signal-line"></div>
        <section className="pipeline band contour-drift pipeline-aligned pipeline-spectrum pipeline-refined" data-stage={activeStage}>
          <AgencyAtmosphere kind="pipeline" />
          <div className="wrap">
            <div className="head-row rv">
              <h2 className="serif">How we <span className="it">work</span>.</h2>
              <p className="desc">You know what happens next at every stage: we agree the plan and price, show you the design, build in the open, then launch and support the site.</p>
            </div>
            <div className="pipe-markers">
              <span className="lab a">You stay in the loop</span>
              <span className="lab">Five clear steps</span>
            </div>
            <div className="journey-panel journey-linear final-journey" style={{"--active-point": `${10 + activeStage * 20}%`}} onPointerEnter={e=>{if(e.pointerType==='mouse')setStagePaused(true)}} onPointerLeave={()=>setStagePaused(false)} onFocusCapture={()=>setStageFocused(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setStageFocused(false)}}>
              <div className="journey-progress" aria-hidden="true"><span style={{width:`${activeStage*25}%`,"--journey-progress":`${activeStage*25}%`}} /></div>
              <div className="journey-steps" aria-label="Project steps">
                {deliveryStages.map((item,i)=>(<button type="button" key={item.name} className={`journey-step ${activeStage===i?'selected':''}`} aria-pressed={activeStage===i} onMouseEnter={()=>setActiveStage(i)} onFocus={()=>setActiveStage(i)} onClick={()=>setActiveStage(i)}>
                  <span className="journey-art"><StageGraphic index={i}/></span><span className="journey-name">{item.name}</span><span className="journey-short">{item.short}</span><span className="journey-node" aria-hidden="true"><i/></span>
                </button>))}
              </div>
              <div className="journey-connector" aria-hidden="true"/><div className="journey-detail" key={activeStage}>
                <div><span className="lab a">Step 0{activeStage+1} · {deliveryStages[activeStage].name}</span><h3 className="serif">{deliveryStages[activeStage].title}</h3><p>{deliveryStages[activeStage].description}</p></div>
                <div className="journey-detail-right"><span className="lab">What we focus on</span><div className="journey-focus-row"><div className="journey-tags">{deliveryStages[activeStage].tags.map(tag=><span key={tag}>{tag}</span>)}</div></div></div>
              </div>
            </div>
            <div className="pipe-foot">
              <span className="lab">A person reviews every stage</span>
            </div>
          </div>
        </section>


        <section className="home-about band">
          <div className="wrap">
            <div className="home-about-grid">
              <div className="home-about-intro">
                <div className="eyebrow lab a">Who you’ll work with</div>
                <h2 className="serif">One person to talk to. <span className="it">A team that’s been with us for years.</span></h2>
                <p className="home-about-copy">You deal with Salar directly, here in Surrey. Your site is built by our development team in Pondicherry, India, who have worked with us since the 2000s. Together, we’ve built nearly 1,000 websites since 1995.</p>
                <div className="home-founder">
                  <span className="home-founder-mark" aria-hidden="true">SG</span>
                  <span className="home-founder-bio"><strong>Salar Golestanian</strong><span>Founder · 30+ years in software and the web</span></span>
                </div>
              </div>
              <ol className="home-about-steps" aria-label="What to expect">
                <li><span className="home-about-number"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z M8 9h8 M8 12h5"/></svg><small>01</small></span><div><h3>We talk</h3><p>A free call to understand your business and what you need.</p></div></li>
                <li><span className="home-about-number"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 3h12v18H6z M9 8h6 M9 12h6 M9 16h4"/></svg><small>02</small></span><div><h3>You get a fixed price</h3><p>A clear plan and one price, before any work starts.</p></div></li>
                <li><span className="home-about-number"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 5h18v14H3z M3 9h18 M7 14h4 M14 12h4v4h-4z"/></svg><small>03</small></span><div><h3>You see it first</h3><p>You approve the design before we build it.</p></div></li>
                <li><span className="home-about-number"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12l5 5L20 6 M4 21h16"/></svg><small>04</small></span><div><h3>We launch, and stay</h3><p>We go live, then keep your site fast, safe and up to date.</p></div></li>
              </ol>
            </div>
            <figure className="home-about-testimonial">
              <blockquote className="serif">Salaro helped us clarify the brief, sharpen the experience, and ship something that feels like a <em>real product</em> — not a patchwork of requests.</blockquote>
              <figcaption><strong>Rachel Morrow</strong><span>Managing Director · HBM Partners</span></figcaption>
            </figure>
          </div>
        </section>


        <section className="home-contact-band" id="contact">
          <div className="wrap">
            <div className="home-contact-grid">
              <div className="home-contact-copy">
                <div className="eyebrow lab a">Contact</div>
                <h2 className="serif">Get your <em className="contact-em">free website check.</em></h2>
                <p>Tell us your web address. We’ll take a look and get back to you. There’s no obligation.</p>
                <div className="home-contact-review">
                  <span className="lab">What we’ll check</span>
                  <p>We’ll look at how clearly your site explains your offer, how it works on mobile and whether visitors know what to do next.</p>
                </div>
                <div className="home-contact-details">
                  <div><span className="contact-method-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 3H4a1 1 0 0 0-1 1c0 9 8 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a15 15 0 0 1-7-7l2-2z"/></svg></span><span>Call</span><a href="tel:+447485222490">07485 222490</a></div>
                  <div><span className="contact-method-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 5h18v14H3z M3 5l9 8 9-8"/></svg></span><span>Email</span><a href="mailto:hello@salaro.com">hello@salaro.com</a></div>
                </div>
              </div>
              <div className="home-contact-form-wrap">
                <div className="contact-form-heading"><span className="lab">Website review</span><span className="contact-free-label">Free · No obligation</span></div>
                {contactStatus === 'sent' ? (
                  <div className="home-contact-success" role="status">
                    <h3 className="serif">Thanks — we’ve got your request.</h3>
                    <p>We’ll review the details and get back to you shortly.</p>
                  </div>
                ) : (
                  <form className="home-contact-form" onSubmit={handleContactSubmit}>
                    <label htmlFor="home-contact-name">Your name</label>
                    <input id="home-contact-name" name="name" autoComplete="name" required value={contactForm.name} onChange={event => updateContactField('name', event.target.value)} />
                    <label htmlFor="home-contact-email">Email</label>
                    <input id="home-contact-email" name="email" type="email" autoComplete="email" required value={contactForm.email} onChange={event => updateContactField('email', event.target.value)} />
                    <label htmlFor="home-contact-website">Your current website <span>(if you have one)</span></label>
                    <input id="home-contact-website" name="website" type="text" inputMode="url" autoComplete="url" placeholder="www.yourbusiness.co.uk" value={contactForm.website} onChange={event => updateContactField('website', event.target.value)} />
                    {contactStatus === 'error' && <p className="home-contact-error" role="alert">We couldn’t send your request. Please email hello@salaro.com or call 07485 222490.</p>}
                    <button type="submit" disabled={contactStatus === 'sending'}>{contactStatus === 'sending' ? 'Sending…' : 'Send — get my free check'}<span aria-hidden="true">→</span></button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>


        <footer className="dark-lattice">
          <div className="cols">
            <div className="foot-top">
              <div>
                <a href="/" className="fbrand">Salaro</a>
                <p>A UK-led digital consultancy. Practising since 1995.</p>
              </div>
              <div className="fcol"><h5>Services</h5><a href="/build">Websites</a><a href="/migrate">Migration</a><a href="/#move-from-php">PHP migration</a><a href="/advise">Advice</a></div>
              <div className="fcol"><h5>Our Work</h5><a href="/work">Recent projects</a><a href="/archive">Project archive</a></div>
              <div className="fcol"><h5>About</h5><a href="/studio">Our team</a><a href="/writing">Writing</a></div>
              <div className="fcol"><h5>Contact</h5><a href="mailto:hello@salaro.com">hello@salaro.com</a><a href="/contact">Get in touch</a><a href="https://uk.linkedin.com/in/salaro">LinkedIn</a></div>
            </div>
            <div className="foot-bot">
              <span className="lab">© 2026 Salaro · a trading name of S. Golestanian, sole trader · 39 Cater Gardens, Guildford, Surrey GU3 3BY</span>
              <span className="lab">Practising since 1995</span>
            </div>
          </div>
        </footer>
    </div>
  );
}

const deliveryStages = [
 {name:'Discover',short:'Start with the right questions',title:'Start with the right questions.',description:"We learn how your business works, who your customers are and what's not working today. No brief is too rough to start with.",tags:['Research','Business needs','User insight']},
 {name:'Strategy',short:'Decide what to build',title:'Decide what to build — and what not to.',description:'We turn what we learned into a clear plan, with scope, platform, budget and timeline. You get a fixed quote before any build work starts.',tags:['Scope','Platform choice','Fixed quote']},
 {name:'Design',short:'See it before we build it',title:'See it before we build it.',description:'We design the key pages and flows so you can click through and give feedback early. Changes are cheap at this stage, so we make them here.',tags:['Wireframes','Visual design','Prototype']},
 {name:'Develop',short:'Build in the open',title:'Built in the open.',description:'Our team builds on a live preview link you can check at any time. AI tools speed up routine work, and a person reviews every change.',tags:['Live previews','AI-assisted build','Human review']},
 {name:'Launch',short:'Go live, then improve',title:'Go live, then keep improving.',description:'We handle hosting, redirects, SEO checks and the switch-over. After launch we stay on for support and improvements.',tags:['Launch','SEO','Ongoing support']}
];
function StageGraphic({index}) {return <svg className="journey-svg" viewBox="0 0 120 82" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
 <circle cx="60" cy="41" r="39" opacity=".13" strokeDasharray="2 5"/><path d="M4 41h112M60 2v78" opacity=".12" strokeDasharray="2 4"/><circle cx="60" cy="41" r="32" opacity=".12"/>
 {index===0?<><circle cx="53" cy="37" r="19"/><circle cx="53" cy="37" r="11" opacity=".4"/><path d="M67 51l19 19" strokeWidth="4"/><path className="journey-motion" d="M53 18v19l15 10"/><circle cx="53" cy="37" r="3" fill="currentColor"/></>:index===1?<><path d="M25 22h70M25 41h70M25 60h70" opacity=".4"/>{[ [42,22],[76,41],[54,60] ].map(([x,y])=><circle key={y} cx={x} cy={y} r="6" fill="#fff9f2"/>)}<path className="journey-motion" d="M42 22L76 41 54 60" strokeDasharray="4 4"/></>:index===2?<><rect x="22" y="15" width="76" height="52" rx="3"/><path d="M22 25h76M31 33h27v24H31zM65 34h24M65 42h24M65 50h16"/><rect className="journey-motion" x="31" y="33" width="27" height="24" fill="currentColor" opacity=".2"/></>:index===3?<><rect x="20" y="15" width="80" height="52" rx="4"/><path d="M20 25h80M45 35L34 43l11 8M75 35l11 8-11 8M65 32L55 55" strokeWidth="2"/><path className="journey-motion" d="M31 60h58" strokeDasharray="5 4"/></>:<><path d="M60 13C76 25 79 43 60 58 41 43 44 25 60 13Z"/><circle cx="60" cy="33" r="7"/><path d="M47 43l-10 14 15-3M73 43l10 14-15-3"/><path className="journey-motion" d="M54 62l6 12 6-12" strokeWidth="2"/></>}
 </svg>}


function EngineeringHero(){
  return <div className="blueprint-hero" onPointerMove={e=>{if(e.pointerType!== 'mouse')return;const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--bp-x',`${(e.clientX-r.left-r.width/2)/30}px`);e.currentTarget.style.setProperty('--bp-y',`${(e.clientY-r.top-r.height/2)/30}px`);}} onPointerLeave={e=>{e.currentTarget.style.removeProperty('--bp-x');e.currentTarget.style.removeProperty('--bp-y');}}>
    <svg className="bp-art" viewBox="0 0 480 365" role="img" aria-label="Digital architecture layers assemble into a finished website">
      <defs><radialGradient id="bp-halo"><stop stopColor="#d7c2a6" stopOpacity=".36"/><stop offset="1" stopColor="#d7c2a6" stopOpacity="0"/></radialGradient><linearGradient id="bp-paper" x2="1" y2="1"><stop stopColor="#fffaf1"/><stop offset="1" stopColor="#eadbc8"/></linearGradient></defs>
      <ellipse cx="240" cy="185" rx="220" ry="170" fill="url(#bp-halo)"/>
      <g className="bp-float">
        <ellipse cx="240" cy="302" rx="145" ry="18" fill="#9b8067" opacity=".09"/>
        <g className="bp-guides" fill="none" stroke="#b29a80" strokeWidth=".8" strokeDasharray="3 5"><path d="M65 130L245 55L415 145L235 220Z M65 130V222L235 312L415 237V145M235 220V312"/><path d="M40 235L235 340L440 254M40 228V242M440 247V261"/></g>
        <g className="bp-layer bp-base"><path d="M75 224L245 153L405 238L235 309Z" fill="#d9c5ab" stroke="#a88e72"/><path d="M75 224V232L235 317L405 246V238L235 309Z" fill="#c6ad90" stroke="#a88e72"/><path d="M104 225L245 166L375 237L235 295Z" fill="none" stroke="#a88e72" strokeDasharray="3 4"/><path className="bp-signal" pathLength="100" d="M104 225L245 166L375 237L235 295Z"/></g>
        <g className="bp-layer bp-code"><path d="M75 178L245 107L405 192L235 263Z" fill="#dce7de" fillOpacity=".94" stroke="#829f91"/><g transform="matrix(1 -.418 .88 .468 75 178)" fill="none" stroke="#557c70" strokeWidth="1.5"><rect x="18" y="18" width="132" height="145" rx="3"/><path d="M18 35H150M30 48H90M40 62H125M40 76H105M30 90H115M40 104H85M30 118H100M30 132H65"/><path d="M110 105l-9 9 9 9m15-18 9 9-9 9" stroke="#7a2f1c"/></g></g>
        <g className="bp-layer bp-design"><path d="M75 124L245 53L405 138L235 209Z" fill="url(#bp-paper)" stroke="#a58a72" strokeWidth="1.2"/><g transform="matrix(1 -.418 .88 .468 75 124)"><rect x="10" y="10" width="150" height="160" rx="3" fill="#fcf8ef" stroke="#c5b19b"/><path d="M10 30H160" stroke="#c5b19b"/><text x="20" y="24" fontSize="11" fontFamily="Georgia" fill="#7a2f1c">salaro.</text><rect x="20" y="40" width="130" height="77" fill="#eee1d0"/><path d="M29 55H83M29 65H75" stroke="#7a2f1c" strokeWidth="3"/><path d="M29 78H73M29 85H65" stroke="#b09c86" strokeWidth="2"/><rect x="29" y="94" width="39" height="12" fill="#7a2f1c"/><rect x="91" y="50" width="49" height="55" fill="#b5cbbd"/><path d="M99 91L112 69L122 83L134 60" fill="none" stroke="#49776c" strokeWidth="2"/>{[20,65,110].map(x=><g key={x}><rect x={x} y="128" width="40" height="25" fill="#dce7de"/><path d={`M${x} 159h32`} stroke="#a58a72"/></g>)}</g></g>
        <g className="bp-labels" fontSize="10" letterSpacing="1.6" fill="#7a2f1c"><path d="M65 87H112L145 100M350 174H425M65 265H115" fill="none" stroke="#b29a80" strokeWidth=".8"/><text x="20" y="82">DESIGN</text><text x="425" y="166" textAnchor="end">CODE</text><text x="20" y="258">DEPLOY</text></g>
      </g>
    </svg>
    <p className="bp-caption serif">From architecture to experience.</p>
    <div className="bp-footer"><span>1995</span><span className="bp-journey-arrow" aria-hidden="true"><svg viewBox="0 0 240 16" preserveAspectRatio="none"><path d="M6 8H232" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" vectorEffect="non-scaling-stroke" opacity=".45"/><path d="M227 4L234 8L227 12" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke"/><circle cx="4" cy="8" r="1.8" fill="currentColor" opacity=".7"/><path className="bp-arrow-signal" d="M6 8H228" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" vectorEffect="non-scaling-stroke"/></svg></span><span>Today</span></div>
  </div>;
}

// Decorative edge-only artwork; each band has its own visual vocabulary.
function AgencyAtmosphere({kind}) {
 const paths = {
  pipeline:['M0 18H92L124 50H220','M0 140H65L105 100H205'],
  capabilities:['M12 78V15H76','M155 155H218V92'],
  devices:['M-45 90a105 105 0 1 0 210 0a105 105 0 1 0 -210 0','M-15 90a75 75 0 1 0 150 0a75 75 0 1 0 -150 0'],
  commerce:['M0 30H50L95 75H165L220 130','M0 145H50L90 105H145L200 50'],
  work:['M12 15H210V155H12Z','M25 85H195'],
  sector:['M5 30L70 65L125 15L195 80L145 145L70 65L25 145L145 145'],
  ethos:['M0 20H220M0 60H220M0 100H220M0 140H220M20 0V170M80 0V170M140 0V170M200 0V170'],
  footer:['M0 35H80L110 65H220','M0 130H120L150 100H220']
 }[kind];
 return <div className={`agency-atmosphere agency-${kind}`} aria-hidden="true">
 {['work','sector','ethos'].includes(kind)&&<svg className="agency-full-field" viewBox="0 0 1200 800" preserveAspectRatio="none" fill="none" focusable="false">
 {Array.from({length:5},(_,i)=>{const y=70+i*160;const d=kind==='sector'?`M0 ${y} L180 ${y+45} L390 ${y-25} L620 ${y+55} L850 ${y-20} L1200 ${y+35}`:kind==='work'?`M0 ${y} H160 L210 ${y+45} H510 L560 ${y} H940 L990 ${y+35} H1200`:`M0 ${y} H1200 M${100+i*245} 0 V800`;return <g key={i}><path className="full-track" d={d}/><path className="full-signal" d={d} pathLength="100" style={{animationDelay:`-${i*2.1}s`}}/></g>})}
 {Array.from({length:24},(_,i)=>{const x=35+(i*173)%1130,y=25+(i*127)%750;return <g key={i} transform={`translate(${x} ${y})`}><circle className="full-node" r="3"/><circle className="full-ring" r="8" style={{animationDelay:`-${i*.7}s`}}/><path className="full-plus" d="M-6 0H6M0 -6V6" style={{animationDelay:`-${i*.8}s`}}/><path className="full-star" d="M0 -7L2 -2L7 0L2 2L0 7L-2 2L-7 0L-2 -2Z" style={{animationDelay:`-${i*.9}s`}}/></g>})}
 {kind==='work'&&<path className="full-scan" d="M0 0H1200"/>}
 </svg>}
 {[0,1].map(side=><svg key={side} className={`agency-edge agency-edge-${side}`} viewBox="0 0 230 170" fill="none" focusable="false">
 {paths.map((d,i)=><g key={i}><path className="agency-track" d={d}/><path className="agency-travel" d={d} pathLength="100" style={{animationDelay:`-${i*2+side}s`}}/></g>)}
 {[[30,35],[95,75],[165,125],[205,42]].map(([x,y],i)=><g key={i} transform={`translate(${x} ${y})`}><circle className="agency-node" r="2.8"/><circle className="agency-ring" r="7" style={{animationDelay:`-${i*1.3}s`}}/></g>)}
 {[[45,115],[145,35],[200,145]].map(([x,y],i)=><g key={i} transform={`translate(${x} ${y})`}><path className="agency-plus" d="M-5 0H5M0 -5V5" style={{animationDelay:`-${i*2}s`}}/></g>)}
 <path className="agency-star" d="M112 112l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z"/>
 {kind==='work'&&<path className="agency-scan" d="M20 25H200"/>}
 </svg>)}
 </div>;
}
