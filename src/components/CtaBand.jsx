import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ctaBandData } from '../data/portfolioData';

export default function CtaBand() {
  return (
    <section
      style={{
        background: 'var(--cta-gradient)',
        color: '#FFFFFF',
        paddingTop: '4.5rem',
        paddingBottom: '4.5rem'
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: '1.75rem'
        }}
      >
        <h2
          style={{
            fontSize: 'clamp(1.625rem, 3vw, 2.25rem)',
            fontWeight: 700,
            color: '#ffffff',
            lineHeight: 1.25,
            letterSpacing: '-0.02em',
            maxWidth: '720px',
            margin: 0
          }}
        >
          {ctaBandData.headline}
        </h2>

        <a href={ctaBandData.buttonHref} className="btn btn-white">
          <span>{ctaBandData.buttonLabel}</span>
          <ArrowRight size={17} />
        </a>
      </div>
    </section>
  );
}
