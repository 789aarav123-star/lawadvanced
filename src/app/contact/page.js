import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';

export const metadata = {
  title: 'Contact',
  description: 'Reach Advanced Law Associates in Tinkune, Kathmandu. Call 984-9087251, WhatsApp, or send us an inquiry online.',
};

const infoItems = [
  { icon: 'fas fa-map-pin', title: 'Office Address', text: 'Near Traffic Police Office, Baggikhana Marg, Tinkune, Kathmandu-32, Nepal 44600' },
  { icon: 'fas fa-phone-alt', title: 'Phone Numbers', text: '984-9087251 · 981-3081281', href: 'tel:+9779849087251' },
  { icon: 'fas fa-envelope', title: 'Email Addresses', text: 'om87251@gmail.com / omprakash2035@yahoo.com' },
  { icon: 'fab fa-whatsapp', title: 'WhatsApp', text: 'Chat on WhatsApp', href: 'https://wa.me/9779849087251' },
  { icon: 'fas fa-clock', title: 'Office Hours', text: 'Sun - Fri: 9:30 AM - 6:00 PM' },
];

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <section className="section contact" id="contact">
          <div className="container">
            <div className="section__header">
              <span className="section__tag">Get in Touch</span>
              <h2 className="section__title">Contact <span className="text--gold">Us</span></h2>
              <div className="section__divider"><i className="fas fa-gavel" /></div>
              <p className="section__description">Call, WhatsApp, email, or send us your case details online. We're here to help.</p>
            </div>
            <div className="contact__grid">
              <div className="contact__info">
                {infoItems.map((item, i) => (
                  <div key={i} className="contact__info-card">
                    <div className="contact__info-icon"><i className={item.icon}></i></div>
                    <div className="contact__info-content">
                      <h4>{item.title}</h4>
                      <p>
                        {item.href ? (
                          <a href={item.href} style={{ color: 'var(--color-primary)' }} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">{item.text}</a>
                        ) : item.text}
                      </p>
                    </div>
                  </div>
                ))}
                <div className="contact__map">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.68253284477!2d85.3445335!3d27.685463!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb190033324d53%3A0xdbdb13a8fed913e9!2sAdvanced%20Law%20Associates%20Kathmandu!5e0!3m2!1sen!2snp!4v1"
                    width="100%"
                    height="250"
                    style={{ border: 0, borderRadius: 12 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Map showing Advanced Law Associates location in Tinkune, Kathmandu"
                  />
                </div>
              </div>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
