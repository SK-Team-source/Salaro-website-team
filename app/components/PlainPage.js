import { SiteFooter, SiteHeader } from './SiteChrome';

export default function PlainPage({ active, pageClass, eyebrow, title, intro, sections = [], ctaHref = '/contact', ctaLabel = 'Talk to Salaro about your project' }) {
  return (
    <div className={`plain-page ${pageClass}`}>
      <SiteHeader active={active} />
      <main className="plain-page-content wrap">
        <header className="plain-page-hero">
          {eyebrow && <p className="lab a">{eyebrow}</p>}
          <h1 className="serif">{title}</h1>
          <p className="plain-page-intro">{intro}</p>
        </header>
        {sections.map((section) => (
          <section className="plain-page-section" key={section.title}>
            <h2 className="serif">{section.title}</h2>
            {section.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {section.items && (
              <ul>
                {section.items.map((item) => <li key={item}><strong>{item.split(':')[0]}:</strong>{item.includes(':') ? item.slice(item.indexOf(':') + 1) : ''}</li>)}
              </ul>
            )}
          </section>
        ))}
        <p className="plain-page-cta"><a href={ctaHref}>{ctaLabel} <span aria-hidden="true">→</span></a></p>
      </main>
      <SiteFooter />
    </div>
  );
}
