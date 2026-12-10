import React from 'react';
import { ExternalLink } from 'lucide-react';
import { featuredWorkData } from '../data/portfolioData';
import { theme, isPlaceholder } from '../theme';
import WorkflowDiagram from './WorkflowDiagram';

export default function Projects() {
  const { caseStudy, loomOrScreenshotUrl } = featuredWorkData;
  const hasWalkthrough = loomOrScreenshotUrl && !isPlaceholder(loomOrScreenshotUrl);

  return (
    <section id="work" className="section section-sky">
      <div className="container">
        <span className="section-label">{featuredWorkData.label}</span>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            flexWrap: 'wrap',
            marginBottom: '0.875rem'
          }}
        >
          <h2 className="section-title" style={{ marginBottom: 0 }}>
            {featuredWorkData.title}
          </h2>
          <span
            style={{
              display: 'inline-block',
              fontSize: '0.78rem',
              fontWeight: 600,
              color: 'var(--primary-hover)',
              backgroundColor: '#FFFFFF',
              border: '1px solid var(--sky-100)',
              padding: '0.25rem 0.75rem',
              borderRadius: 'var(--radius-full)'
            }}
          >
            {featuredWorkData.badge}
          </span>
        </div>

        <p className="section-subtitle">{featuredWorkData.subtitle}</p>

        <div className="card" style={{ padding: '2rem', backgroundColor: '#FFFFFF', border: '1px solid var(--sky-100)' }}>
          {/* Problem / Solution / Result */}
          <div className="psr-grid" style={{ marginBottom: '2rem' }}>
            <div className="psr-box">
              <div className="psr-label" style={{ color: theme.colors.amber }}>Problem</div>
              <p className="psr-text">{caseStudy.problem}</p>
            </div>
            <div className="psr-box">
              <div className="psr-label" style={{ color: theme.colors.primary }}>Solution</div>
              <p className="psr-text">{caseStudy.solution}</p>
            </div>
            <div className="psr-box">
              <div className="psr-label" style={{ color: theme.colors.teal }}>Result</div>
              <p className="psr-text">{caseStudy.result}</p>
            </div>
          </div>

          {/* Walkthrough / Screenshot Slot (only rendered when a real URL is provided) */}
          {hasWalkthrough && (
            <div
              style={{
                padding: '1.25rem 1.5rem',
                backgroundColor: 'var(--sky-50)',
                border: '1px solid var(--sky-100)',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem',
                marginBottom: '2rem'
              }}
            >
              <div>
                <div style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-heading)' }}>
                  Workflow Walkthrough / Screenshot
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-body)' }}>
                  {loomOrScreenshotUrl}
                </div>
              </div>
              <a
                href={loomOrScreenshotUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <span>View Walkthrough</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>
          )}

          {/* 5-Step Clickable Pipeline + Payload Preview */}
          <WorkflowDiagram />
        </div>
      </div>

      <style>{`
        .psr-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.25rem;
        }
        .psr-box {
          padding: 1.25rem;
          background-color: #FFFFFF;
          border: 1px solid var(--sky-100);
          border-radius: var(--radius-sm);
        }
        .psr-label {
          font-size: 0.78rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.04em;
          margin-bottom: 0.45rem;
        }
        .psr-text {
          font-size: 0.925rem;
          color: var(--text-body);
          line-height: 1.6;
          margin: 0;
        }
        @media (max-width: 860px) {
          .psr-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
