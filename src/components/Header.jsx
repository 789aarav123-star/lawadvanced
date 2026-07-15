'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const SERVICES = [
  { id: 'civil-rights-litigation', label: 'Civil Rights Litigation' },
  { id: 'consumer-advocacy-litigation', label: 'Consumer Advocacy Litigation' },
  { id: 'corporate-litigation', label: 'Corporate Litigation' },
  { id: 'criminal-defence-litigation', label: 'Criminal Defence Litigation' },
  { id: 'landlord-and-tenant-litigation', label: 'Landlord & Tenant Litigation' },
  { id: 'legal-consulting', label: 'Legal Consulting' },
  { id: 'power-of-attorney', label: 'Power of Attorney' },
  { id: 'property-damage-litigation', label: 'Property Damage Litigation' },
  { id: 'property-dispute-litigation', label: 'Property Dispute Litigation' },
  { id: 'small-business-litigation', label: 'Small Business Litigation' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const pathname = usePathname();
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
    document.body.style.overflow = '';
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  // Close dropdown on Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') { setServicesOpen(false); }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isActive = (path) => pathname === path ? ' nav__link--active' : '';

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/team', label: 'Our Team' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="container header__inner">
        <Link href="/" className="header__brand">
          <span className="header__brand-title">Advanced Law</span>
          <span className="header__brand-sub" style={{ fontFamily: 'var(--font-mono)' }}>Associates</span>
        </Link>

        <nav className={`nav ${menuOpen ? 'nav--open' : ''}`} id="nav">
          <ul className="nav__list">
            {navLinks.map((link) => (
              <li key={link.href} className="nav__item">
                <Link href={link.href} className={`nav__link${isActive(link.href)}`}>
                  {link.label}
                </Link>
              </li>
            ))}
            {/* Desktop Services Dropdown */}
            <li className="nav__item dropdown-wrapper" ref={dropdownRef}
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                className="dropdown-trigger"
                onClick={() => setServicesOpen(!servicesOpen)}
                aria-expanded={servicesOpen}
                aria-haspopup="true"
              >
                Services
                <svg className={`dropdown-chevron ${servicesOpen ? 'open' : ''}`} width="10" height="6" viewBox="0 0 10 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M1 1l4 4 4-4" />
                </svg>
              </button>
              <div className={`dropdown-menu ${servicesOpen ? 'open' : ''}`} role="menu" aria-label="Services">
                {SERVICES.map((service) => (
                  <Link key={service.id} href={`/services#${service.id}`} className="dropdown-item" role="menuitem" onClick={() => setServicesOpen(false)}>
                    {service.label}
                  </Link>
                ))}
              </div>
            </li>
            {/* Mobile Services Toggle (inside ul for proper mobile layout) */}
            <li className="nav__item mobile-services-item">
              <button className="mobile-services-toggle" onClick={() => setMobileServicesOpen(!mobileServicesOpen)} aria-expanded={mobileServicesOpen}>
                Services
                <svg className={`dropdown-chevron ${mobileServicesOpen ? 'open' : ''}`} width="12" height="8" viewBox="0 0 10 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M1 1l4 4 4-4" />
                </svg>
              </button>
              <div className={`mobile-services-list ${mobileServicesOpen ? 'open' : ''}`}>
                {SERVICES.map((service) => (
                  <Link key={service.id} href={`/services#${service.id}`} className="mobile-service-item" onClick={() => { setMenuOpen(false); setMobileServicesOpen(false); }}>
                    {service.label}
                  </Link>
                ))}
              </div>
            </li>
          </ul>
        </nav>

        <div className="header__cta-group">
          <Link href="/contact" className="btn btn--primary" style={{ fontSize: '0.8rem', padding: '8px 14px' }}>
            Free Consultation
          </Link>
          <a href="tel:+9779849087251" className="btn btn--outline" style={{ fontSize: '0.8rem', padding: '8px 14px' }}>
            <i className="fas fa-phone" /> Call
          </a>
        </div>

        <button className={`hamburger ${menuOpen ? 'hamburger--open' : ''}`} onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation menu">
          <span className="hamburger__line" />
          <span className="hamburger__line" />
          <span className="hamburger__line" />
        </button>
      </div>
    </header>
  );
}
