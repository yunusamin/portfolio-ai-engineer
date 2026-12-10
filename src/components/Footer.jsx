import React from 'react';
import { Mail, Linkedin, Github, Twitter } from 'lucide-react';
import { siteConfig } from '../data/portfolioData';
import { isPlaceholder } from '../theme';

export default function Footer() {
  const socialLinks = [
    {
      label: 'LinkedIn',
      href: siteConfig.socials.linkedin,
      icon: <Linkedin size={18} aria-hidden="true" />,
      external: true
    },
    {
      label: 'GitHub',
      href: siteConfig.socials.github,
      icon: <Github size={18} aria-hidden="true" />,
      external: true
    },
    {
      label: 'X',
      href: siteConfig.socials.twitter,
      icon: <Twitter size={18} aria-hidden="true" />,
      external: true
    },
    {
      label: 'Email',
      href: `mailto:${siteConfig.socials.email}`,
      icon: <Mail size={18} aria-hidden="true" />,
      external: false
    }
  ].filter((item) => item.href && !isPlaceholder(item.href));

  return (
    <footer
      style={{
        backgroundColor: 'var(--navy)',
        color: '#FFFFFF',
        padding: '3.25rem 0'
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1.5rem',
            paddingBottom: '1.75rem',
            borderBottom: '1px solid rgba(148, 163, 184, 0.2)'
          }}
        >
          {/* Left: Brand, Tagline & Pronunciation */}
          <div>
            <div
              style={{
                fontSize: '1.05rem',
                fontWeight: 700,
                color: '#FFFFFF',
                marginBottom: '0.25rem'
              }}
            >
              {siteConfig.brandName}
            </div>
            <p style={{ fontSize: '0.9rem', color: '#94A3B8', margin: '0 0 0.25rem 0' }}>
              {siteConfig.tagline}
            </p>
            <p style={{ fontSize: '0.8rem', color: '#94A3B8', margin: 0 }}>
              {siteConfig.pronunciation}
            </p>
          </div>

          {/* Right: Socials */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            {socialLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                aria-label={item.label}
                title={item.label}
                className="footer-social-btn"
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'rgba(255, 255, 255, 0.06)',
                  border: '1px solid rgba(148, 163, 184, 0.25)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#94A3B8',
                  textDecoration: 'none',
                  transition: 'color var(--transition), border-color var(--transition)'
                }}
              >
                {item.icon}
              </a>
            ))}
          </div>
        </div>

        <div
          style={{
            paddingTop: '1.25rem',
            fontSize: '0.825rem',
            color: '#94A3B8'
          }}
        >
          &copy; {new Date().getFullYear()} {siteConfig.brandName}. All rights reserved.
        </div>
      </div>

      <style>{`
        .footer-social-btn:hover {
          color: #60A5FA !important;
          border-color: #60A5FA !important;
        }
      `}</style>
    </footer>
  );
}
