import { SiteFooter, SiteHeader } from '../components/SiteChrome';

export const metadata = {
  title: 'Cookie Policy — Salaro',
  description: 'How Salaro uses cookies on this website.',
};

export default function CookiePolicyPage() {
  return (
    <div className="plain-page p-legal">
      <SiteHeader />
      <main className="plain-page-content wrap">
        <header className="plain-page-hero">
          <p className="lab a">Legal</p>
          <h1 className="serif">Cookie Policy</h1>
          <p className="plain-page-intro">This website does not use cookies, analytics or advertising trackers.</p>
        </header>
        <section className="plain-page-section">
          <h2 className="serif">Cookies and site operation</h2>
          <p>We do not set cookies on this site. If that changes, we will update this policy and provide any notice or choices required before using cookies.</p>
        </section>
        <section className="plain-page-section">
          <h2 className="serif">Questions</h2>
          <p>For questions about this policy, email <a href="mailto:hello@salaro.com">hello@salaro.com</a>.</p>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
