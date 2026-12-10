import React from 'react';
import { Check } from 'lucide-react';
import { trustData } from '../data/portfolioData';

export default function TrustBlock() {
  return (
    <section id="trust" className="section section-alt">
      <div className="container">
        <h2 className="section-title" style={{ marginBottom: '2rem' }}>
          {trustData.title}
        </h2>

        <ul className="trust-grid">
          {trustData.items.map((item) => (
            <li
              key={item}
              className="card"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.875rem',
                padding: '1.125rem 1.25rem',
                listStyle: 'none'
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: 'var(--sky-100)',
                  color: 'var(--primary)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}
              >
                <Check size={16} strokeWidth={2.5} />
              </span>
              <span
                style={{
                  fontSize: '0.975rem',
                  fontWeight: 500,
                  color: 'var(--text-heading)',
                  lineHeight: 1.5
                }}
              >
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <style>{`
        .trust-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
          padding: 0;
          margin: 0;
        }
        @media (max-width: 768px) {
          .trust-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
