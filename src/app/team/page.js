import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TeamMemberCard from '@/components/TeamMemberCard';

const TEAM_MEMBERS = [
  { name: 'Shantiram Khatiwada', role: 'President (अध्यक्ष)', phone: '9851046327', image: 'Screen Shot 2026-07-15 at 1.39.46 PM.png', initials: 'SK' },
  { name: 'Ramchandra Neupane', role: 'Vice President (उपाध्यक्ष)', phone: '9851028607', image: 'Screen Shot 2026-07-15 at 1.39.55 PM.png', initials: 'RN' },
  { name: 'Rabindra Kumar Dhungana', role: 'Secretary (सचिव)', phone: '9851096767', image: 'Screen Shot 2026-07-15 at 1.40.05 PM.png', initials: 'RD' },
  { name: 'Indu Karki', role: 'Joint Secretary (सह-सचिव)', phone: '9841555568', image: 'Screen Shot 2026-07-15 at 1.40.13 PM.png', initials: 'IK' },
  { name: 'Milan Shrestha', role: 'Treasurer (कोषाध्यक्ष)', phone: '9851107238', image: 'Screen Shot 2026-07-15 at 1.40.21 PM.png', initials: 'MS' },
  { name: 'Ramita Maharjan', role: 'Female Member (महिला सदस्य)', phone: '9841400431', image: 'Screen Shot 2026-07-15 at 1.40.32 PM.png', initials: 'RM' },
  { name: 'Bhawani Bhattarai Ghimire', role: 'Female Member (महिला सदस्य)', phone: '9841869521', image: 'Screen Shot 2026-07-15 at 1.40.50 PM.png', initials: 'BB' },
  { name: 'Ishwor Prasad Pudasaini', role: 'Open Member (खुला सदस्य)', phone: '9851003107', image: 'Screen Shot 2026-07-15 at 1.41.01 PM.png', initials: 'IP' },
  { name: 'Shyam Rokka', role: 'Open Member (खुला सदस्य)', phone: '9841222178', image: 'Screen Shot 2026-07-15 at 1.41.11 PM.png', initials: 'SR' },
  { name: 'Dharmaraj Poudel', role: 'Open Member (खुला सदस्य)', phone: '9851111580', image: 'Screen Shot 2026-07-15 at 1.41.19 PM.png', initials: 'DP' },
  { name: 'Rajaraj Ghimire', role: 'Open Member (खुला सदस्य - क्र.सं. ५)', phone: '9851247797', image: 'Screen Shot 2026-07-15 at 1.41.25 PM.png', initials: 'RG' },
  { name: 'Lavanyaraj Karki', role: 'Open Member (खुला सदस्य - क्र.सं. ६)', phone: '9841140237', image: 'Screen Shot 2026-07-15 at 1.41.33 PM.png', initials: 'LK' },
  { name: 'Dhanajit Basnet', role: 'Open Member (खुला सदस्य - क्र.सं. ७)', phone: '9841770908', image: 'Screen Shot 2026-07-15 at 1.41.42 PM.png', initials: 'DB' },
  { name: 'Shubham Runaal', role: 'Open Member (खुला सदस्य - क्र.सं. ८)', phone: '9851331612', image: 'Screen Shot 2026-07-15 at 1.41.48 PM.png', initials: 'SR' },
  { name: 'Sarita Acharya', role: 'Open Member (खुला सदस्य - क्र.सं. ९)', phone: '9841277810', image: 'Screen Shot 2026-07-15 at 1.42.30 PM.png', initials: 'SA' },
  { name: 'Ram Kumar Khatiwada', role: 'Open Member (खुला सदस्य - क्र.सं. १०)', phone: '9849174622', image: 'Screen Shot 2026-07-15 at 1.42.50 PM.png', initials: 'RK' },
  { name: 'Bhavesh Gautam', role: 'Open Member (खुला सदस्य - क्र.सं. ११)', phone: '9851147192', image: 'Screen Shot 2026-07-15 at 1.43.10 PM.png', initials: 'BG' },
  { name: 'Sagar Sharma', role: 'Open Member (खुला सदस्य - क्र.सं. १२)', phone: '9851045216', image: 'Screen Shot 2026-07-15 at 1.43.21 PM.png', initials: 'SS' },
];

export const metadata = {
  title: 'Our Team',
  description: 'Meet the 18-member governing board of Advanced Law Associates in Kathmandu — dedicated legal professionals serving justice in Nepal.',
};

export default function TeamPage() {
  return (
    <>
      <Header />
      <main>
        <section className="section team" style={{ background: 'var(--color-bg)' }}>
          <div className="container">
            <div className="section__header">
              <span className="section__tag">Our Governing Body</span>
              <h2 className="section__title">Meet Our <span className="text--gold">Leadership</span></h2>
              <div className="section__divider"><i className="fas fa-gavel" /></div>
              <p className="section__description">
                <span style={{ fontFamily: 'var(--font-body)', fontStyle: 'italic', color: 'var(--color-secondary)' }}>सञ्चालक समिति</span> — Our 18-member governing board brings together seasoned legal professionals dedicated to serving justice in Kathmandu.
              </p>
            </div>
            <div className="team__grid">
              {TEAM_MEMBERS.map((member, i) => (
                <TeamMemberCard key={i} member={member} />
              ))}
            </div>
          </div>
        </section>

        <section className="cta-banner">
          <div className="container">
            <div className="cta-banner__inner">
              <h2 className="cta-banner__title">Speak With Our Legal Team</h2>
              <p className="cta-banner__text">Reach out for a consultation. We're ready to help with your legal matter.</p>
              <div className="cta-banner__actions">
                <a href="/contact" className="btn btn--primary btn--lg"><i className="fas fa-paper-plane" /> Contact Us</a>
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
