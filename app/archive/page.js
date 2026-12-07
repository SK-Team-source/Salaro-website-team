import { SiteFooter, SiteHeader } from '../components/SiteChrome';

export default function ArchivePage() {
  return (
    <div className="pg-archive">
      <SiteHeader active="work" />
      <header className="masthead">
        <div className="wrap">
          <div className="grid">
            <div className="archive-visual rv in">
              <div className="archive-label"><span>PROJECT ARCHIVE</span><span>REVIEW STATUS</span></div>
              <div className="archive-art" aria-hidden="true">
                <svg viewBox="0 0 360 240" fill="none">
                  <path d="M40 194H320M40 38V194" stroke="#b9ad99" />
                  {[0, 1, 2, 3, 4, 5, 6].map((n) => (
                    <g key={n} className="archive-sheet" style={{ animationDelay: `${n * 0.32}s` }} transform={`translate(${48 + n * 38} ${118 - n * 12})`}>
                      <rect width="52" height="70" rx="3" fill={['#e7ebe1', '#f4e5d9', '#e2e9ed'][n % 3]} stroke="#a99b87" />
                      <path d="M10 15H42M10 25H34M10 35H40" stroke="#847766" />
                      <circle cx="13" cy="55" r="3" fill="#7a2f1c" />
                    </g>
                  ))}
                  <path className="archive-trace" d="M48 204H310" stroke="#7a2f1c" strokeWidth="2" strokeDasharray="8 7" />
                  <circle className="archive-cursor" cx="48" cy="204" r="5" fill="#7a2f1c" />
                </svg>
              </div>
              <div className="archive-label"><span>PROJECT DETAILS</span><span>AWAITING APPROVAL</span></div>
              <div className="archive-visual-foot"><strong>Review</strong><span>Before publication</span></div>
            </div>
            <div className="archive-copy rv in">
              <div className="eyebrow lab a kicker">Our work · Archive</div>
              <h1>Project archive.</h1>
              <p className="lead">We are preparing older project details for publication. For current examples and case studies, visit our work page.</p>
              <div className="aside">
                <div className="row"><span className="k">Archive</span><span className="v">Under review</span></div>
                <div className="row"><span className="k">Current examples</span><span className="v">Our work page</span></div>
                <div className="cta"><a href="/work" className="btn-line">View current case studies <span className="arw">→</span></a></div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <nav className="subnav" aria-label="Archive navigation">
        <div className="wrap">
          <a href="#archive" className="on">Selected case studies</a>
          <span className="grow" />
          <a href="/work" className="mini-cta">View our work →</a>
        </div>
      </nav>

      <section className="band" id="archive">
        <div className="wrap">
          <div className="arch-controls rv in">
            <div className="lab">Selected case studies</div>
            <div className="lab a">Project details are being reviewed</div>
          </div>
          <div className="arch rv in">
            <div className="yr">
              <div className="y serif">Review</div>
              <div className="rows">
                <div className="row">
                  <span className="p-name serif">Project names and descriptions will be added after review.</span>
                  <span className="p-d">Awaiting approval</span>
                  <span className="p-s">Not published</span>
                  <span className="p-a" aria-hidden="true">→</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
