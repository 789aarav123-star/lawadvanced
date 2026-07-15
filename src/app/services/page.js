import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const practices = [
  {
    id: 'civil-rights-litigation',
    icon: 'fa-scale-balanced',
    title: 'Civil Rights Litigation',
    desc: 'Our civil rights practice stands as a bulwark against government overreach and unlawful discrimination, protecting the fundamental liberties enshrined in the constitution. We provide tenacious representation for individuals whose constitutional and statutory rights have been violated by state actors or private entities.',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&h=400&fit=crop&q=80',
    link: '/contact',
  },
  {
    id: 'consumer-advocacy-litigation',
    icon: 'fa-handshake',
    title: 'Consumer Advocacy Litigation',
    desc: 'We hold corporations accountable for deceptive trade practices, defective products, and fraudulent business conduct through aggressive consumer protection litigation. Our team combines deep regulatory knowledge with courtroom tenacity to secure justice for consumers who have been wronged.',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&h=400&fit=crop&q=80',
    link: '/contact',
  },
  {
    id: 'corporate-litigation',
    icon: 'fa-building',
    title: 'Corporate Litigation',
    desc: 'Our corporate litigation practice resolves complex commercial disputes including breach of contract, shareholder conflicts, partnership dissolutions, and regulatory enforcement actions. We provide strategic counsel that protects your business interests while aggressively pursuing favorable resolutions.',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&h=400&fit=crop&q=80',
    link: '/contact',
  },
  {
    id: 'criminal-defence-litigation',
    icon: 'fa-gavel',
    title: 'Criminal Defence Litigation',
    desc: 'We provide vigorous representation from investigation through trial and appeal, protecting your rights at every stage of the criminal justice process. Our defence team brings decades of combined experience in both state and federal criminal matters.',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&h=400&fit=crop&q=80',
    link: '/contact',
  },
  {
    id: 'landlord-and-tenant-litigation',
    icon: 'fa-house-chimney',
    title: 'Landlord & Tenant Litigation',
    desc: 'We resolve eviction proceedings, security deposit disputes, lease violations, and habitability claims for both property owners and tenants with skill and efficiency. Our practice ensures that your property rights are protected while navigating the complexities of rental law.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=600&h=400&fit=crop&q=80',
    link: '/contact',
  },
  {
    id: 'legal-consulting',
    icon: 'fa-file-contract',
    title: 'Legal Consulting',
    desc: 'Our legal consulting practice provides strategic advisory on contract reviews, compliance audits, risk assessment, and transaction structuring for individuals and businesses. We help you navigate complex legal landscapes with confidence and clarity.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop&q=80',
    link: '/contact',
  },
  {
    id: 'power-of-attorney',
    icon: 'fa-file-signature',
    title: 'Power of Attorney',
    desc: 'We draft comprehensive documents that grant trusted individuals authority over financial, medical, and legal decisions on your behalf. Our careful approach ensures your interests are protected while providing the flexibility your situation demands.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=400&fit=crop&q=80',
    link: '/contact',
  },
  {
    id: 'property-damage-litigation',
    icon: 'fa-car-crash',
    title: 'Property Damage Litigation',
    desc: 'We pursue compensation for property damaged by negligence, natural disasters, construction defects, or intentional acts through insurance claims and litigation. Our team fights to ensure you receive full and fair compensation for your losses.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&h=400&fit=crop&q=80',
    link: '/contact',
  },
  {
    id: 'property-dispute-litigation',
    icon: 'fa-landmark',
    title: 'Property Dispute Litigation',
    desc: 'We resolve boundary disagreements, title defects, inheritance conflicts, and adverse possession claims through skilled negotiation and court proceedings. Our deep understanding of property law ensures your real estate interests are vigorously defended.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=400&fit=crop&q=80',
    link: '/contact',
  },
  {
    id: 'small-business-litigation',
    icon: 'fa-store',
    title: 'Small Business Litigation',
    desc: 'We provide dedicated legal support for vendor disputes, employment claims, intellectual property matters, and regulatory compliance tailored to small businesses. Our practical approach helps entrepreneurs protect their ventures while focusing on growth.',
    image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=600&h=400&fit=crop&q=80',
    link: '/contact',
  },
];

export const metadata = {
  title: 'Our Services',
  description: 'Advanced Law Associates offers 10 specialized practice areas in Kathmandu including criminal defence, corporate litigation, property disputes, and more.',
};

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main>
        <section className="section practice" id="services">
          <div className="practice__bg" />
          <div className="container">
            <div className="section__header">
              <span className="section__tag">What We Do</span>
              <h2 className="section__title">Our <span className="text--gold">Practice Areas</span></h2>
              <div className="section__divider"><i className="fas fa-gavel" /></div>
              <p className="section__description">Our firm offers comprehensive legal services across ten specialized practice areas, ensuring you receive expert representation no matter the complexity of your case.</p>
            </div>
            <div className="practice__grid--10">
              {practices.map((p, i) => (
                <div key={i} id={p.id} className="practice__card practice__card--with-image">
                  <img src={p.image} alt={p.title} className="practice__card-image" loading="lazy" />
                  <div className="practice__card-icon"><i className={`fas ${p.icon}`} /></div>
                  <h3 className="practice__card-title">{p.title}</h3>
                  <p className="practice__card-text">{p.desc}</p>
                  <Link href={p.link} className="practice__card-link">Consult Us <i className="fas fa-arrow-right" /></Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="cta-banner">
          <div className="container">
            <div className="cta-banner__inner">
              <h2 className="cta-banner__title">Need Legal Assistance?</h2>
              <p className="cta-banner__text">Our expert team is ready to help with any of these practice areas.</p>
              <div className="cta-banner__actions">
                <Link href="/contact" className="btn btn--primary btn--lg"><i className="fas fa-paper-plane" /> Get a Consultation</Link>
                <a href="tel:+9779849087251" className="btn btn--outline btn--lg"><i className="fas fa-phone" /> Call 984-9087251</a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
