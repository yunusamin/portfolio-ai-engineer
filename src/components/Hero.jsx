import React from 'react';
import { ArrowRight, Mail, Sparkles, Terminal } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import AgentCanvas from './AgentCanvas';

export default function Hero() {
  return (
    <section id="hero" className="section" style={{ paddingTop: '4rem', paddingBottom: '4.5rem' }}>
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.1fr 1fr',
            gap: '3rem',
            alignItems: 'center'
          }}
          className="hero-grid"
        >
          {/* Left Column: Introductions & CTAs */}
          <div>
            {/* Live Status Badge */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 14px',
                backgroundColor: 'rgba(18, 24, 30, 0.85)',
                border: '1px solid var(--border-accent)',
                borderRadius: 'var(--radius-full)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem',
                color: 'var(--text-primary)',
                marginBottom: '1.75rem',
                boxShadow: '0 4px 14px rgba(0, 0, 0, 0.25)'
              }}
            >
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: '#10b981',
                  boxShadow: '0 0 10px #10b981'
                }}
              />
              <span style={{ color: 'var(--text-secondary)' }}>Status:</span>
              <span style={{ color: 'var(--accent-teal)', fontWeight: 600 }}>Active in Agentic AI</span>
            </div>

            {/* Name */}
            <h1
              style={{
                fontSize: 'clamp(2.75rem, 5.5vw, 4.25rem)',
                fontWeight: 800,
                color: 'var(--text-primary)',
                lineHeight: 1.1,
                letterSpacing: '-0.035em',
                marginBottom: '1rem'
              }}
            >
              Hi, I'm <span className="glow-text">{personalInfo.name}</span>
            </h1>

            {/* Professional Title */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                marginBottom: '1.5rem',
                flexWrap: 'wrap'
              }}
            >
              <span
                style={{
                  fontSize: 'clamp(1.15rem, 2.2vw, 1.45rem)',
                  fontWeight: 600,
                  color: 'var(--text-primary)',
                  letterSpacing: '-0.01em'
                }}
              >
                {personalInfo.title}
              </span>
            </div>

            {/* Short Introduction */}
            <p
              style={{
                fontSize: '1.1rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.7,
                maxWidth: '560px',
                marginBottom: '2.5rem'
              }}
            >
              {personalInfo.about[0]}
            </p>

            {/* CTA Buttons: "Explore My Work" and "Contact Me" */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                flexWrap: 'wrap',
                marginBottom: '3rem'
              }}
            >
              <a href="#projects" className="btn btn-primary">
                <span>Explore My Work</span>
                <ArrowRight size={17} />
              </a>

              <a href="#contact" className="btn btn-secondary">
                <Mail size={17} />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Technical Sub-badges */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1.5rem',
                paddingTop: '1.5rem',
                borderTop: '1px solid var(--border-subtle)',
                flexWrap: 'wrap'
              }}
            >
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                  Degree
                </div>
                <div style={{ fontSize: '0.925rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                  BSCS (3rd Sem)
                </div>
              </div>
              <div style={{ width: '1px', height: '28px', background: 'var(--border-subtle)' }} />
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                  Specialization
                </div>
                <div style={{ fontSize: '0.925rem', fontWeight: 600, color: 'var(--accent-teal)' }}>
                  Multi-Agent & Workflow Automation
                </div>
              </div>
              <div style={{ width: '1px', height: '28px', background: 'var(--border-subtle)' }} />
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                  Certification
                </div>
                <div style={{ fontSize: '0.925rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                  Agentic AI @ SMIT
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: AI / Multi-Agent Visual Element */}
          <div
            className="glass-card"
            style={{
              padding: '1.25rem',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.45), 0 0 35px rgba(45, 212, 191, 0.08)'
            }}
          >
            {/* Visual Header Bar of Canvas Window */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingBottom: '12px',
                marginBottom: '10px',
                borderBottom: '1px solid var(--border-subtle)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: 'var(--text-muted)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444' }} />
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#f59e0b' }} />
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#10b981' }} />
                <span style={{ marginLeft: '8px', color: 'var(--text-secondary)' }}>agent_mesh_topology.graph</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--accent-teal)' }}>
                <Sparkles size={13} />
                <span>Autonomous Mesh</span>
              </div>
            </div>

            {/* Interactive Canvas Canvas */}
            <div style={{ width: '100%', height: '390px' }}>
              <AgentCanvas />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
        }
      `}</style>
    </section>
  );
}

