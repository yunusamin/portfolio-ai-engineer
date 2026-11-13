import React from 'react';
import { CheckCircle2, Zap, ArrowUpRight, ShieldCheck, FileSpreadsheet, Bell, Receipt, Cpu } from 'lucide-react';
import { featuredProjects } from '../data/portfolioData';
import WorkflowDiagram from './WorkflowDiagram';

export default function Projects() {
  const project = featuredProjects[0];

  return (
    <section id="projects" className="section">
      <div className="container">
        <span className="section-tag">04 // Showcase</span>
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-subtitle">
          Real-world automation architectures designed for high operational reliability and business impact.
        </p>

        {/* Featured Project Showcase Card */}
        <div
          className="glass-card"
          style={{
            padding: '2.5rem',
            border: '1px solid var(--border-accent)',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.4), 0 0 30px rgba(45, 212, 191, 0.05)'
          }}
        >
          {/* Top Tag & Badges */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1rem',
              marginBottom: '1.5rem'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  backgroundColor: 'rgba(245, 158, 11, 0.12)',
                  border: '1px solid rgba(245, 158, 11, 0.35)',
                  color: '#f59e0b',
                  padding: '4px 12px',
                  borderRadius: 'var(--radius-full)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  fontWeight: 600
                }}
              >
                <Zap size={14} />
                {project.technology}
              </span>
              <span className="badge-chip">{project.badge}</span>
            </div>

            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Verified In Production
            </span>
          </div>

          {/* Title */}
          <h3
            style={{
              fontSize: 'clamp(1.6rem, 3vw, 2.25rem)',
              fontWeight: 800,
              color: 'var(--text-primary)',
              lineHeight: 1.25,
              marginBottom: '1.25rem'
            }}
          >
            {project.title}
          </h3>

          {/* Description */}
          <p
            style={{
              fontSize: '1.1rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.7,
              marginBottom: '1.75rem',
              maxWidth: '880px'
            }}
          >
            {project.description}
          </p>

          {/* Business Impact Box */}
          <div
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.02)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-md)',
              padding: '1.25rem 1.5rem',
              marginBottom: '2.25rem'
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                textTransform: 'uppercase',
                color: 'var(--accent-teal)',
                letterSpacing: '0.06em',
                marginBottom: '0.35rem'
              }}
            >
              Enterprise Value & Impact
            </div>
            <p style={{ fontSize: '0.975rem', color: 'var(--text-primary)', margin: 0, lineHeight: 1.6 }}>
              {project.businessImpact}
            </p>
          </div>

          {/* Key Features Grid */}
          <div style={{ marginBottom: '2.5rem' }}>
            <h4
              style={{
                fontSize: '1rem',
                fontFamily: 'var(--font-mono)',
                color: 'var(--text-primary)',
                marginBottom: '1.25rem',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}
            >
              Key Engineering Capabilities
            </h4>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '1rem'
              }}
            >
              {project.features.map((feature, fIdx) => (
                <div
                  key={fIdx}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '10px',
                    padding: '0.9rem 1.1rem',
                    backgroundColor: 'rgba(11, 15, 18, 0.6)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-md)'
                  }}
                >
                  <CheckCircle2 size={18} color="var(--accent-teal)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span style={{ fontSize: '0.925rem', color: 'var(--text-primary)', lineHeight: 1.5 }}>
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Architecture Flow Diagram */}
          <WorkflowDiagram />
        </div>
      </div>
    </section>
  );
}

