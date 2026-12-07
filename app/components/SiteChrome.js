'use client';

import { useState } from 'react';

export function SiteHeader({ active }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    { href: '/practice', label: 'Services', key: 'services' },
    { href: '/migrate', label: 'Migration', key: 'migration' },
    { href: '/work', label: 'Our Work', key: 'work' },
    { href: '/studio', label: 'About', key: 'about' },
    { href: '/contact', label: 'Contact', key: 'contact' },
  ];

  return (
    <div className="topbar">
      <div className="wrap">
        <a href="/" className="brand" aria-label="Salaro home">Salaro</a>
        <nav className={`nav${menuOpen ? ' open' : ''}`} aria-label="Main navigation">
          {links.map((link) => (
            <a href={link.href} className={active === link.key ? 'active' : undefined} key={link.key}>{link.label}</a>
          ))}
        </nav>
        <button type="button" className={`menu-toggle${menuOpen ? ' open' : ''}`} aria-expanded={menuOpen} aria-label="Toggle navigation menu" onClick={() => setMenuOpen(!menuOpen)}><span className="menu-icon" aria-hidden="true"></span><span className="menu-label">Menu</span></button>
        <a href="/contact" className="top-cta">Start a conversation</a>
      </div>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="dark-lattice site-footer">
      <div className="cols">
        <div className="foot-top">
          <div>
            <a href="/" className="fbrand">Salaro</a>
            <p>A UK-led digital consultancy with a delivery team in India.</p>
            <p>Guildford, Surrey, UK</p>
          </div>
          <div className="fcol"><h5>Services</h5><a href="/practice">Websites and digital products</a><a href="/migrate">Website migration</a><a href="/advise">Digital advice</a></div>
          <div className="fcol"><h5>Our work</h5><a href="/work">Case studies</a><a href="/work">Project archive</a></div>
          <div className="fcol"><h5>Contact</h5><a href="mailto:hello@salaro.com">hello@salaro.com</a><a href="/contact">Contact Salaro</a></div>
          <div className="fcol"><h5>Legal</h5><a href="/privacy">Privacy Policy</a><a href="/cookies">Cookie Policy</a><a href="/terms">Terms and Conditions</a></div>
        </div>
        <div className="foot-bot">
          <span className="lab">© 2026 Salaro · a trading name of Salar Golestanian, sole trader</span>
          <span className="lab">Guildford, Surrey, UK</span>
        </div>
      </div>
    </footer>
  );
}
