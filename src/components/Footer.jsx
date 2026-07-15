import Link from 'next/link';

export default function Footer() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    name: 'Advanced Law Associates',
    email: 'om87251@gmail.com',
    telephone: '+977-984-9087251',
    url: 'https://www.google.com/maps/place/Advanced+Law+Associates+Kathmandu',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Near Traffic Police Office, Baggikhana Marg, Tinkune',
      addressLocality: 'Kathmandu',
      postalCode: '44600',
      addressCountry: 'NP',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 27.685463,
      longitude: 85.3445335,
    },
    areaServed: 'Kathmandu, Nepal',
  };
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Link href="/" className="logo">
              <span className="logo__icon">
                <i className="fas fa-scale-balanced" />
              </span>
              <span className="logo__text">
                <span className="logo__title">Advanced Law</span>
                <span className="logo__subtitle">Associates</span>
              </span>
            </Link>
            <p className="footer__desc">
              Criminal, civil, and corporate law in Kathmandu, Nepal.
              Serving clients with integrity, excellence, and dedication.
            </p>
            <div className="footer__social">
              <a href="tel:+9779849087251" className="footer__social-link" aria-label="Call us"><i className="fas fa-phone" /></a>
              <a href="https://wa.me/9779849087251" target="_blank" rel="noopener noreferrer" className="footer__social-link" aria-label="WhatsApp"><i className="fab fa-whatsapp" /></a>
              <a href="mailto:om87251@gmail.com" className="footer__social-link" aria-label="Email"><i className="fas fa-envelope" /></a>
            </div>
          </div>

          <div className="footer__col">
            <h4 className="footer__heading">Practice Areas</h4>
            <ul className="footer__links">
              <li><Link href="/services">Civil Rights Litigation</Link></li>
              <li><Link href="/services">Corporate Litigation</Link></li>
              <li><Link href="/services">Criminal Defence Litigation</Link></li>
              <li><Link href="/services">Property Dispute Litigation</Link></li>
              <li><Link href="/services">Legal Consulting</Link></li>
              <li><Link href="/services">Small Business Litigation</Link></li>
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__heading">Quick Links</h4>
            <ul className="footer__links">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/team">Our Team</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__heading">Contact</h4>
            <ul className="footer__links footer__links--contact">
              <li><a href="tel:+9779849087251">984-9087251</a></li>
              <li><a href="tel:+9779813081281">981-3081281</a></li>
              <li><a href="mailto:om87251@gmail.com">om87251@gmail.com</a></li>
              <li><span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem' }}>Sun - Fri: 9:30 AM - 6:00 PM</span></li>
            </ul>
            <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
              <a href="tel:+9779849087251" className="btn btn--primary" style={{ padding: '10px 18px', fontSize: '0.8rem' }}>
                <i className="fas fa-phone" /> Call
              </a>
              <a href="https://wa.me/9779849087251" target="_blank" rel="noopener noreferrer" className="btn btn--whatsapp" style={{ padding: '10px 18px', fontSize: '0.8rem' }}>
                <i className="fab fa-whatsapp" /> WhatsApp
              </a>
            </div>
          </div>
        </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

        <div className="footer__bottom">
          <p>&copy; {new Date().getFullYear()} Advanced Law Associates. All rights reserved.</p>
          <p>This site is for informational purposes only and does not constitute legal advice.</p>
        </div>
      </div>
    </footer>
  );
}
