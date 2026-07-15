import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import './home.css';

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="hero">
          <div className="hero__overlay" />
          <div className="hero__bg"><div className="hero__pattern" /></div>
          <div className="container hero__inner">
            <div className="hero__content">
              <span className="hero__badge">Trusted Legal Counsel in Kathmandu</span>
              <h1 className="hero__title">
                <span className="hero__title-line">Advanced Law</span>
                <span className="hero__title-line hero__title-line--accent">Associates</span>
              </h1>
              <p className="hero__subtitle">
                Criminal · Civil · Company Registration &amp; Renewal — experienced legal representation in Tinkune, Kathmandu. Call <strong>984-9087251</strong> for a consultation.
              </p>
              <div className="hero__actions">
                <a href="tel:+9779849087251" className="btn btn--primary btn--lg"><i className="fas fa-phone" /> Call Now</a>
                <a href="https://wa.me/9779849087251" target="_blank" rel="noopener noreferrer" className="btn btn--whatsapp btn--lg"><i className="fab fa-whatsapp" /> WhatsApp</a>
                <Link href="/contact" className="btn btn--outline btn--lg">Send Inquiry</Link>
              </div>
              <div className="hero__stats">
                {[{ n: 18, l: 'Expert Members' }, { n: 10, l: 'Practice Areas' }, { n: 10, l: 'Years of Service', s: false }, { n: 1000, l: 'Cases Resolved' }].map((stat, i) => (
                  <div key={i} className="hero__stat">
                    <span className="hero__stat-number" data-count={stat.n} data-suffix={stat.s !== false ? '+' : 'false'} suppressHydrationWarning>0</span>
                    <span className="hero__stat-label">{stat.l}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="hero__scroll">
            <span>Scroll to explore</span>
            <div className="hero__scroll-mouse"><div className="hero__scroll-dot" /></div>
          </div>
        </section>

        {/* About Preview */}
        <section className="section about">
          <div className="container">
            <div className="section__header">
              <span className="section__tag">About Our Firm</span>
              <h2 className="section__title">A Legacy of <span className="text--gold">Legal Excellence</span></h2>
              <div className="section__divider"><i className="fas fa-gavel" /></div>
              <p className="section__description">Advanced Law Associates offers comprehensive legal counsel across ten specialized practice areas in Kathmandu, Nepal — serving clients with integrity, expertise, and dedication.</p>
            </div>
            <div className="about__grid">
              <div className="about__content">
                <p className="about__text">Based in Tinkune, Kathmandu-32 — near the Traffic Police Office on Baggikhana Marg — our firm is dedicated to protecting your rights and navigating you through the complexities of the legal system.</p>
                <p className="about__text">Our <strong>18-member governing board</strong> brings together expertise spanning criminal defence, civil litigation, corporate law, property disputes, consumer advocacy, and more.</p>
                <div className="about__features">
                  {[{ i: 'fas fa-map-pin', t: 'Prime Location in Tinkune' }, { i: 'fas fa-user-tie', t: 'Direct Lawyer Access' }, { i: 'fas fa-clock', t: 'Sun - Fri 9:30 AM - 6:00 PM' }, { i: 'fas fa-mobile-alt', t: 'Call or WhatsApp Us' }].map((f, idx) => (
                    <div key={idx} className="about__feature"><i className={`${f.i} about__feature-icon`} /><span>{f.t}</span></div>
                  ))}
                </div>
                <Link href="/team" className="btn btn--primary" style={{ marginTop: 24 }}>Meet Our Team <i className="fas fa-arrow-right" /></Link>
              </div>
              <div className="about__image-wrapper">
                <div className="about__image" style={{ backgroundImage: 'url(/images/building-exterior-replacement.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
                  <div className="about__image-overlay" />
                </div>
                <div className="about__quote-card">
                  <i className="fas fa-quote-left about__quote-icon" />
                  <p className="about__quote-text">"Dedicated to protecting your rights and navigating you through the complexities of the legal system with integrity and excellence."</p>
                  <span className="about__quote-author">— Advanced Law Associates, Kathmandu</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="section why-choose">
          <div className="container">
            <div className="section__header">
              <span className="section__tag">Why Choose Us</span>
              <h2 className="section__title">What Sets Us <span className="text--gold">Apart</span></h2>
              <div className="section__divider"><i className="fas fa-gavel" /></div>
            </div>
            <div className="why-choose__grid">
              {[
                { n: '01', t: 'Prime Location', d: 'Based in Tinkune, Kathmandu-32 — near the Traffic Police Office on Baggikhana Marg. Easily accessible from anywhere in the valley.' },
                { n: '02', t: 'Direct Lawyer Access', d: 'When you reach out, you connect directly with the legal team — not a receptionist or call center. Your inquiry goes straight to the people handling your case.' },
                { n: '03', t: 'Always Reachable', d: "We're available by phone, WhatsApp, and email. Whether it's a quick question or a detailed consultation, we're here when you need us." },
                { n: '04', t: 'Comprehensive Counsel', d: 'From criminal defence and civil litigation to property disputes and corporate compliance — we cover ten specialized practice areas.' },
              ].map((item, i) => (
                <div key={i} className="why-choose__card">
                  <div className="why-choose__number">{item.n}</div>
                  <h3 className="why-choose__title">{item.t}</h3>
                  <p className="why-choose__text">{item.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="cta-banner">
          <div className="container">
            <div className="cta-banner__inner">
              <h2 className="cta-banner__title">Ready to Discuss Your Case?</h2>
              <p className="cta-banner__text">Call, WhatsApp, or send us an inquiry. We're ready to help.</p>
              <div className="cta-banner__actions">
                <Link href="/contact" className="btn btn--primary btn--lg"><i className="fas fa-paper-plane" /> Send Your Case Details</Link>
                <a href="tel:+9779849087251" className="btn btn--outline btn--lg"><i className="fas fa-phone" /> Call 984-9087251</a>
                <a href="https://wa.me/9779849087251" target="_blank" rel="noopener noreferrer" className="btn btn--whatsapp btn--lg"><i className="fab fa-whatsapp" /> WhatsApp</a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
