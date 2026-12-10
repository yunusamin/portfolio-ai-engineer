import React, { useState } from 'react';
import { Camera, FileText, Table, AlertTriangle, Send } from 'lucide-react';
import { featuredWorkData } from '../data/portfolioData';

export default function WorkflowDiagram() {
  const [activeStep, setActiveStep] = useState(0);
  const { steps, pipelineTitle, pipelineHint } = featuredWorkData;

  const getStepIcon = (id) => {
    switch (id) {
      case 'ingest':
        return <Camera size={18} aria-hidden="true" />;
      case 'extract':
        return <FileText size={18} aria-hidden="true" />;
      case 'sync':
        return <Table size={18} aria-hidden="true" />;
      case 'monitor':
        return <AlertTriangle size={18} aria-hidden="true" />;
      case 'alert':
        return <Send size={18} aria-hidden="true" />;
      default:
        return <FileText size={18} aria-hidden="true" />;
    }
  };

  const current = steps[activeStep];

  return (
    <div
      style={{
        backgroundColor: 'var(--bg-alt)',
        border: '1px solid var(--sky-100)',
        borderRadius: 'var(--radius-md)',
        padding: '1.5rem'
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.75rem',
          marginBottom: '1.25rem'
        }}
      >
        <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-heading)' }}>
          {pipelineTitle}
        </h3>
        <span style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>
          {pipelineHint}
        </span>
      </div>

      {/* Clickable 5-step list */}
      <div className="pipeline-steps-grid" style={{ marginBottom: '1.25rem' }}>
        {steps.map((step, idx) => {
          const isSelected = activeStep === idx;
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => setActiveStep(idx)}
              style={{
                background: isSelected ? 'var(--brand-gradient)' : '#FFFFFF',
                border: isSelected ? '1px solid transparent' : '1px solid var(--sky-100)',
                borderRadius: 'var(--radius-sm)',
                padding: '0.9rem',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'border-color var(--transition), background var(--transition), transform var(--transition)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.35rem',
                color: isSelected ? '#FFFFFF' : 'inherit'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  color: isSelected ? '#FFFFFF' : 'var(--primary)'
                }}
              >
                <span style={{ fontSize: '0.75rem', fontWeight: 700 }}>
                  Step {step.number}
                </span>
                {getStepIcon(step.id)}
              </div>
              <div
                style={{
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  color: isSelected ? '#FFFFFF' : 'var(--text-heading)'
                }}
              >
                {step.title}
              </div>
              <div
                style={{
                  fontSize: '0.78rem',
                  color: isSelected ? 'rgba(255, 255, 255, 0.85)' : 'var(--text-muted)'
                }}
              >
                {step.subtitle}
              </div>
            </button>
          );
        })}
      </div>

      {/* Payload Preview Panel */}
      <div className="inspector-grid">
        <div>
          <div
            style={{
              fontSize: '0.8rem',
              fontWeight: 700,
              color: 'var(--teal)',
              marginBottom: '0.35rem'
            }}
          >
            Step {current.number} — {current.title}
          </div>
          <p style={{ fontSize: '0.925rem', color: '#E2E8F0', lineHeight: 1.6, margin: 0 }}>
            {current.description}
          </p>
        </div>

        <div
          style={{
            padding: '1rem 1.125rem',
            backgroundColor: 'rgba(255, 255, 255, 0.06)',
            border: '1px solid rgba(219, 234, 254, 0.16)',
            borderRadius: 'var(--radius-sm)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.825rem'
          }}
        >
          <div
            style={{
              fontSize: '0.7rem',
              fontWeight: 600,
              color: '#94A3B8',
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
              marginBottom: '0.35rem'
            }}
          >
            Payload Preview
          </div>
          <div
            style={{
              color: 'var(--teal)',
              fontWeight: 500,
              wordBreak: 'break-word'
            }}
          >
            {current.output}
          </div>
        </div>
      </div>

      <style>{`
        .pipeline-steps-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 0.75rem;
        }
        .inspector-grid {
          padding: 1.25rem;
          background-color: var(--navy);
          border-radius: var(--radius-sm);
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 1.25rem;
          align-items: center;
        }
        @media (max-width: 960px) {
          .pipeline-steps-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 768px) {
          .inspector-grid {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 480px) {
          .pipeline-steps-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
