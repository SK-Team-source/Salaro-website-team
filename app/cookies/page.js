import { SiteFooter, SiteHeader } from '../components/SiteChrome';

export const metadata = {
  title: 'Cookie Policy — Salaro',
  description: 'This website does not use cookies, analytics or advertising trackers.',
};

export default function CookiePolicyPage() {
  return (
    <div className="p-legal cookies-editorial">
      <SiteHeader />

      <header className="hero">
        <div className="wrap">
          <div className="hero-inner">
            <div className="hero-viz" aria-hidden="true">
              <div className="cookies-label">Legal / Website settings</div>
              <div className="cookies-art">
                <svg viewBox="0 0 420 240" fill="none">
                  <circle cx="128" cy="120" r="82" stroke="#b9c4b4" strokeDasharray="2 7" />
                  <circle cx="128" cy="120" r="62" fill="#e1e9df" stroke="#526b59" strokeWidth="1.5" />
                  <circle cx="162" cy="79" r="17" fill="#f8f4eb" />
                  <circle cx="178" cy="103" r="13" fill="#f8f4eb" />
                  <circle cx="164" cy="128" r="9" fill="#f8f4eb" />
                  <circle cx="105" cy="94" r="5" fill="#7a2f1c" />
                  <circle cx="130" cy="83" r="4" fill="#7a2f1c" />
                  <circle cx="101" cy="132" r="5" fill="#7a2f1c" />
                  <circle cx="133" cy="151" r="4" fill="#7a2f1c" />
                  <rect x="225" y="46" width="172" height="148" rx="4" fill="#f8f5ed" stroke="#cfc5b0" />
                  <text x="243" y="70" fill="#7a2f1c" fontFamily="monospace" fontSize="9" letterSpacing="1.5">SITE TRACKING</text>
                  <path d="M243 83H379" stroke="#dcd3c2" />
                  <text x="243" y="107" fill="#5c5348" fontFamily="monospace" fontSize="9">COOKIES</text>
                  <text x="243" y="139" fill="#5c5348" fontFamily="monospace" fontSize="9">ANALYTICS</text>
                  <text x="243" y="171" fill="#5c5348" fontFamily="monospace" fontSize="9">ADVERTISING</text>
                  <g fill="#e1e9df" stroke="#879b88">
                    <rect x="344" y="94" width="35" height="17" rx="8.5" />
                    <rect x="344" y="126" width="35" height="17" rx="8.5" />
                    <rect x="344" y="158" width="35" height="17" rx="8.5" />
                  </g>
                  <g fill="#526b59">
                    <circle cx="352" cy="102.5" r="5" />
                    <circle cx="352" cy="134.5" r="5" />
                    <circle cx="352" cy="166.5" r="5" />
                  </g>
                  <text x="363" y="106" fill="#405747" fontFamily="monospace" fontSize="7">OFF</text>
                  <text x="363" y="138" fill="#405747" fontFamily="monospace" fontSize="7">OFF</text>
                  <text x="363" y="170" fill="#405747" fontFamily="monospace" fontSize="7">OFF</text>
                </svg>
              </div>
              <div className="cookies-caption">SALARO <span> / </span> NO TRACKING</div>
            </div>

            <div className="hero-copy">
              <div className="cookies-label">Cookie policy</div>
              <h1 className="serif">Cookie policy for <span className="it">Salaro</span></h1>
              <p className="sub">This website does not use cookies, analytics or advertising trackers.</p>
              <nav className="cookies-index" aria-label="Cookie policy sections">
                <a href="#current-use">01 / Current use</a>
                <a href="#changes">02 / Future changes</a>
                <a href="#questions">03 / Questions</a>
              </nav>
            </div>
          </div>
        </div>
      </header>

      <main className="cookies-reading">
        <section className="section" id="current-use">
          <div className="wrap">
            <div className="cookies-heading">
              <span className="cookies-number">01</span>
              <h2>How this site uses cookies</h2>
            </div>
            <div className="cookies-body">
              <p>We do not set cookies on this site and do not use analytics or advertising trackers.</p>
              <div className="cookies-status" aria-label="Current tracking status">
                <div><span>Cookies</span><strong>Not used</strong></div>
                <div><span>Analytics</span><strong>Not used</strong></div>
                <div><span>Advertising</span><strong>Not used</strong></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="changes">
          <div className="wrap">
            <div className="cookies-heading">
              <span className="cookies-number">02</span>
              <h2>If our use changes</h2>
            </div>
            <div className="cookies-body">
              <p>If we introduce cookies in the future, we will update this policy and provide any notice or choices required before using them.</p>
            </div>
          </div>
        </section>

        <section className="section" id="questions">
          <div className="wrap">
            <div className="cookies-heading">
              <span className="cookies-number">03</span>
              <h2>Questions</h2>
            </div>
            <div className="cookies-body">
              <p>For questions about this policy, email <a href="mailto:hello@salaro.com">hello@salaro.com</a>.</p>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
