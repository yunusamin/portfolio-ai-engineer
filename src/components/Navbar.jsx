import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../data/portfolioData';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);

      const sections = siteConfig.navLinks.map((link) => link.id);
      const scrollPos = window.scrollY + 120;

      let current = '';
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            current = section;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        height: 'var(--header-height)',
        backgroundColor: '#FFFFFF',
        borderBottom: '1px solid var(--sky-100)',
        boxShadow: scrolled ? '0 2px 12px rgba(37, 99, 235, 0.08)' : 'none',
        transition: 'box-shadow var(--transition)'
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '100%'
        }}
      >
        {/* Brand */}
        <a
          href="#hero"
          style={{
            textDecoration: 'none',
            color: 'var(--text-heading)',
            fontWeight: 700,
            fontSize: '1.05rem',
            letterSpacing: '-0.02em',
            whiteSpace: 'nowrap'
          }}
        >
          {siteConfig.brandName}
        </a>

        {/* Desktop Navigation */}
        <nav className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '1.75rem' }}>
          {siteConfig.navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className="nav-link"
                style={{
                  color: isActive ? 'var(--primary)' : 'var(--text-body)',
                  fontSize: '0.925rem',
                  fontWeight: 500,
                  textDecoration: 'none',
                  transition: 'color var(--transition)'
                }}
              >
                {link.label}
              </a>
            );
          })}

          <a href={siteConfig.calLink} className="btn btn-primary btn-sm">
            Book a Call
          </a>
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          className="mobile-nav-btn"
          style={{
            display: 'none',
            backgroundColor: '#ffffff',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-sm)',
            color: 'var(--text-heading)',
            padding: '8px',
            cursor: 'pointer'
          }}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileOpen && (
        <div
          style={{
            backgroundColor: '#ffffff',
            borderBottom: '1px solid var(--border-color)',
            padding: '1.25rem 1.5rem 1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.875rem',
            boxShadow: '0 8px 20px rgba(15, 23, 42, 0.08)'
          }}
        >
          {siteConfig.navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={handleLinkClick}
              style={{
                color: activeSection === link.id ? 'var(--primary)' : 'var(--text-heading)',
                fontSize: '1rem',
                fontWeight: 500,
                textDecoration: 'none',
                padding: '0.35rem 0'
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href={siteConfig.calLink}
            onClick={handleLinkClick}
            className="btn btn-primary btn-sm"
            style={{ marginTop: '0.25rem', justifyContent: 'center' }}
          >
            Book a Call
          </a>
        </div>
      )}

      <style>{`
        .nav-link:hover {
          color: var(--primary) !important;
        }
        @media (max-width: 768px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-nav-btn {
            display: flex !important;
          }
        }
      `}</style>
    </header>
  );
}
