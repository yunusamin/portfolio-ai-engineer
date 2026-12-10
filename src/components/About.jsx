import React from 'react';
import { aboutData } from '../data/portfolioData';
import { isPlaceholder } from '../theme';

export default function About() {
  const hasRealPhoto = aboutData.photoUrl && !isPlaceholder(aboutData.photoUrl);

  return (
    <section id="about" className="section section-alt">
      <div className="container">
        <div className="about-grid">
          {/* Avatar / Photo Slot with Offset Blue Shape */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '280px',
              margin: '0 auto',
              paddingRight: '14px',
              paddingBottom: '14px'
            }}
          >
            {/* Offset blue shape */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: '14px',
                left: '14px',
                right: 0,
                bottom: 0,
                backgroundColor: 'var(--sky-100)',
                borderRadius: '16px',
                zIndex: 0
              }}
            />

            {hasRealPhoto ? (
              <img
                src={aboutData.photoUrl}
                alt={`${aboutData.boldName}, Amanah Automation`}
                style={{
                  position: 'relative',
                  zIndex: 1,
                  width: '100%',
                  aspectRatio: '1 / 1',
                  objectFit: 'cover',
                  borderRadius: '16px',
                  display: 'block',
                  boxShadow: 'var(--shadow-card)'
                }}
              />
            ) : (
              <div
                role="img"
                aria-label={`Avatar with initials ${aboutData.initials} for ${aboutData.boldName}`}
                style={{
                  position: 'relative',
                  zIndex: 1,
                  width: '100%',
                  aspectRatio: '1 / 1',
                  background: 'var(--brand-gradient)',
                  borderRadius: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFFFFF',
                  fontSize: '3.5rem',
                  fontWeight: 800,
                  letterSpacing: '-0.02em',
                  boxShadow: 'var(--shadow-card-hover)'
                }}
              >
                {aboutData.initials}
              </div>
            )}
          </div>

          {/* Bio Copy */}
          <div style={{ minWidth: 0 }}>
            <span className="section-label">{aboutData.label}</span>
            <h2 className="section-title">{aboutData.title}</h2>

            <p
              style={{
                fontSize: '1.025rem',
                color: 'var(--text-body)',
                lineHeight: 1.75,
                marginBottom: '1.5rem'
              }}
            >
              {aboutData.introPrefix}
              <strong style={{ color: 'var(--text-heading)', fontWeight: 700 }}>
                {aboutData.boldName}
              </strong>
              {aboutData.introSuffix}
            </p>

            <div
              style={{
                display: 'inline-block',
                padding: '0.625rem 1rem',
                backgroundColor: '#FFFFFF',
                border: '1px solid var(--sky-100)',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.875rem',
                fontWeight: 600,
                color: 'var(--text-heading)'
              }}
            >
              {aboutData.credentials}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .about-grid {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 3.25rem;
          align-items: center;
        }
        @media (max-width: 820px) {
          .about-grid {
            grid-template-columns: 1fr;
            gap: 2.25rem;
          }
        }
      `}</style>
    </section>
  );
}
