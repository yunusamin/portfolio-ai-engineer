import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 25);

      const sections = ['hero', 'about', 'education', 'skills', 'projects', 'testimonials', 'contact'];
      const scrollPos = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Education', href: '#education', id: 'education' },
    { label: 'Skills', href: '#skills', id: 'skills' },
    { label: 'Projects', href: '#projects', id: 'projects' },
    { label: 'Testimonial', href: '#testimonials', id: 'testimonials' },
    { label: 'Contact', href: '#contact', id: 'contact' }
  ];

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
        backgroundColor: scrolled ? 'rgba(11, 15, 18, 0.92)' : 'rgba(11, 15, 18, 0.65)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: `1px solid ${scrolled ? 'var(--border-medium)' : 'var(--border-subtle)'}`,
        transition: 'background-color 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease',
        boxShadow: scrolled ? '0 10px 30px rgba(0, 0, 0, 0.4)' : 'none'
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%' }}>
        {/* Logo / Monogram */}
        <a
          href="#hero"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            textDecoration: 'none',
            color: 'var(--text-primary)',
            fontWeight: 700,
            fontSize: '1.05rem',
            letterSpacing: '-0.02em'
          }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '34px',
              height: '34px',
              backgroundColor: 'rgba(45, 212, 191, 0.12)',
              border: '1px solid var(--border-accent)',
              borderRadius: 'var(--radius-sm)',
              color: 'var(--accent-teal)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.85rem',
              fontWeight: 800
            }}
          >
            YA
          </span>
          <span style={{ display: 'flex', alignItems: 'baseline', gap: '3px' }}>
            <span>{personalInfo.name}</span>
            <span style={{ color: 'var(--accent-teal)', fontWeight: 800 }}>.</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1.75rem'
          }}
          className="desktop-nav"
        >
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              style={{
                color: activeSection === link.id ? 'var(--text-primary)' : 'var(--text-secondary)',
                fontSize: '0.9rem',
                fontWeight: 500,
                textDecoration: 'none',
                position: 'relative',
                padding: '0.4rem 0.1rem',
                transition: 'color var(--transition-fast)'
              }}
            >
              {link.label}
              {activeSection === link.id && (
                <span
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    width: '100%',
                    height: '2px',
                    backgroundColor: 'var(--accent-teal)',
                    borderRadius: 'var(--radius-full)'
                  }}
                />
              )}
            </a>
          ))}

          <a
            href="#contact"
            className="btn btn-sm"
            style={{
              backgroundColor: 'rgba(45, 212, 191, 0.1)',
              border: '1px solid var(--border-accent)',
              color: 'var(--accent-teal)',
              borderRadius: 'var(--radius-full)',
              padding: '0.45rem 1rem'
            }}
          >
            <span>Let's Talk</span>
            <ArrowUpRight size={14} />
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
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-sm)',
            color: 'var(--text-primary)',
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
            backgroundColor: 'rgba(11, 15, 18, 0.98)',
            borderBottom: '1px solid var(--border-medium)',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            backdropFilter: 'blur(20px)'
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={handleLinkClick}
              style={{
                color: activeSection === link.id ? 'var(--accent-teal)' : 'var(--text-primary)',
                fontSize: '1rem',
                fontWeight: 500,
                textDecoration: 'none',
                padding: '0.5rem 0'
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={handleLinkClick}
            className="btn btn-primary btn-sm"
            style={{ marginTop: '0.5rem', justifyContent: 'center' }}
          >
            <span>Contact Me</span>
            <ArrowUpRight size={14} />
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 820px) {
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

