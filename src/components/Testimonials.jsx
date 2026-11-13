import React from 'react';
import { Quote, Mail, Building2, CheckCircle2 } from 'lucide-react';
import { clientTestimonials } from '../data/portfolioData';

export default function Testimonials() {
  const item = clientTestimonials[0];

  return (
    <section id="testimonials" className="section">
      <div className="container">
        <span className="section-tag">05 // Endorsement</span>
        <h2 className="section-title">Client Testimonial</h2>
        <p className="section-subtitle">
          Direct feedback on production workflow automation and operational reliability.
        </p>

        <div style={{ maxWidth: '820px', margin: '0 auto' }}>
          <div
            className="glass-card"
            style={{
              padding: 'clamp(2rem, 4vw, 3.25rem)',
              position: 'relative',
              border: '1px solid var(--border-accent)',
              boxShadow: '0 20px 45px rgba(0, 0, 0, 0.45), 0 0 25px rgba(45, 212, 191, 0.05)'
            }}
          >
            {/* Ambient Quote Icon */}
            <div
              style={{
                position: 'absolute',
                top: '2rem',
                right: '2.5rem',
                opacity: 0.15,
                color: 'var(--accent-teal)',
                pointerEvents: 'none'
              }}
            >
              <Quote size={80} />
            </div>

            {/* Testimonial Quote */}
            <p
              style={{
                fontSize: 'clamp(1.15rem, 2.2vw, 1.4rem)',
                fontWeight: 500,
                color: 'var(--text-primary)',
                lineHeight: 1.6,
                fontStyle: 'italic',
                marginBottom: '2.25rem',
                position: 'relative',
                zIndex: 1
              }}
            >
              "{item.quote}"
            </p>

            {/* Client Profile Footer */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1.25rem',
                paddingTop: '1.75rem',
                borderTop: '1px solid var(--border-subtle)',
                position: 'relative',
                zIndex: 1
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                {/* Client Avatar Monogram */}
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(45, 212, 191, 0.12)',
                    border: '1px solid var(--border-accent)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--accent-teal)',
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 700,
                    fontSize: '1rem'
                  }}
                >
                  SJ
                </div>

                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                      {item.client}
                    </span>
                    <CheckCircle2 size={16} color="var(--accent-teal)" title="Verified Client" />
                  </div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    {item.position}
                  </div>
                </div>
              </div>

              {/* Verified Client Email Link */}
              <a
                href={`mailto:${item.email}`}
                className="btn btn-secondary btn-sm"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.8rem'
                }}
              >
                <Mail size={14} color="var(--accent-teal)" />
                <span>{item.email}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

