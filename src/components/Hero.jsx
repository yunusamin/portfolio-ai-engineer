import React from 'react';
import { ArrowRight } from 'lucide-react';
import { heroData } from '../data/portfolioData';
import { theme } from '../theme';
import AgentCanvas from './AgentCanvas';

export default function Hero() {
  const highlightPhrase = 'AI agents and automations';
  const [beforeHighlight, afterHighlight] = heroData.h1.split(highlightPhrase);

  return (
    <section
      id="hero"
      className="section"
      style={{
        background: theme.gradients.heroBg,
        overflow: 'hidden'
      }}
    >
      <div className="container">
        <div className="hero-grid">
          {/* Left Column: Eyebrow, Headline, Subtext & CTAs */}
          <div style={{ minWidth: 0 }}>
            <span className="section-label">{heroData.eyebrow}</span>
            <h1 className="hero-h1">
              {beforeHighlight}
              <span className="gradient-text">{highlightPhrase}</span>
              {afterHighlight}
            </h1>

            <p
              style={{
                fontSize: '1.0625rem',
                color: 'var(--text-body)',
                lineHeight: 1.7,
                maxWidth: '540px',
                marginBottom: '2rem'
              }}
            >
              {heroData.subtext}
            </p>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.875rem',
                flexWrap: 'wrap'
              }}
            >
              <a href={heroData.primaryCta.href} className="btn btn-primary">
                <span>{heroData.primaryCta.label}</span>
                <ArrowRight size={17} aria-hidden="true" />
              </a>

              <a href={heroData.secondaryCta.href} className="btn btn-secondary">
                <span>{heroData.secondaryCta.label}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Graph Card with Soft Blurred Blue Glow */}
          <div style={{ position: 'relative', minWidth: 0 }}>
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: '-16px',
                background: 'radial-gradient(circle at 50% 50%, rgba(37, 99, 235, 0.18), rgba(79, 70, 229, 0.08) 55%, transparent 75%)',
                filter: 'blur(32px)',
                zIndex: 0,
                pointerEvents: 'none'
              }}
            />

            <div
              className="card"
              style={{
                position: 'relative',
                zIndex: 1,
                padding: '1.25rem',
                overflow: 'hidden',
                backgroundColor: '#FFFFFF',
                border: '1px solid var(--sky-100)',
                boxShadow: theme.shadows.graphCard
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingBottom: '0.75rem',
                  marginBottom: '0.75rem',
                  borderBottom: '1px solid var(--sky-100)',
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  color: 'var(--text-heading)'
                }}
              >
                <span>{heroData.visualTitle}</span>
                <span
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    color: 'var(--primary)'
                  }}
                >
                  n8n + Python
                </span>
              </div>

              <div style={{ width: '100%', height: '360px' }}>
                <AgentCanvas />
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hero-grid {
          display: grid;
          grid-template-columns: 1.15fr 1fr;
          gap: 3rem;
          align-items: center;
        }
        @media (max-width: 900px) {
          .hero-grid {
            grid-template-columns: 1fr;
            gap: 2.25rem;
          }
        }
      `}</style>
    </section>
  );
}
