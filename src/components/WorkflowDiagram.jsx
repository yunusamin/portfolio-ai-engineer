import React, { useState } from 'react';
import { Camera, FileText, Table, AlertTriangle, Send, CheckCircle2 } from 'lucide-react';

export default function WorkflowDiagram() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      id: 'ingest',
      number: '01',
      title: 'Receipt Ingestion',
      subtitle: 'Webhook Trigger',
      icon: <Camera size={20} />,
      color: '#38bdf8',
      description: 'Incoming receipt images (JPEG, PNG, PDF) are captured through automated n8n webhook listeners from mobile uploads or email attachments.',
      output: 'Binary image buffer & metadata payload'
    },
    {
      id: 'extract',
      number: '02',
      title: 'Expense Extraction',
      subtitle: 'Document AI Parsing',
      icon: <FileText size={20} />,
      color: 'var(--accent-teal)',
      description: 'Parses optical text to extract structured JSON data: Vendor Name, Timestamp, Category, Subtotal, Tax, and Grand Total.',
      output: '{ vendor: "Apex Hardware", total: 420.50, category: "Operations" }'
    },
    {
      id: 'sync',
      number: '03',
      title: 'Spreadsheet Sync',
      subtitle: 'Financial Ledger',
      icon: <Table size={20} />,
      color: '#10b981',
      description: 'Appends extracted expense records directly into company accounting sheets, eliminating manual data entry errors and keeping logs real-time.',
      output: 'Row appended to Master_Expenses_2026'
    },
    {
      id: 'monitor',
      number: '04',
      title: 'Budget Monitor',
      subtitle: 'Threshold Logic Node',
      icon: <AlertTriangle size={20} />,
      color: '#f59e0b',
      description: 'Calculates month-to-date aggregate spending against predefined department budgets and flags variances exceeding safety limits.',
      output: 'Condition: CurrentSpend ($9,450) > Threshold ($8,000) => TRUE'
    },
    {
      id: 'alert',
      number: '05',
      title: 'Automated Alert',
      subtitle: 'Email Dispatcher',
      icon: <Send size={20} />,
      color: '#ec4899',
      description: 'Immediately triggers rich HTML alert emails to department leads with receipt snapshots, expense breakdown, and recommended action steps.',
      output: 'Dispatched alert email to Operations Lead'
    }
  ];

  return (
    <div
      style={{
        backgroundColor: 'rgba(11, 15, 18, 0.95)',
        border: '1px solid var(--border-medium)',
        borderRadius: 'var(--radius-lg)',
        padding: '2rem',
        marginTop: '2rem'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <span className="section-tag" style={{ marginBottom: '0.25rem' }}>Pipeline Architecture</span>
          <h4 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)' }}>
            Interactive n8n Pipeline Flow
          </h4>
        </div>
        <span className="badge-chip">
          <CheckCircle2 size={13} />
          Click a node to inspect payload
        </span>
      </div>

      {/* Horizontal Step Nodes */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '0.75rem',
          marginBottom: '1.75rem'
        }}
      >
        {steps.map((step, idx) => {
          const isSelected = activeStep === idx;
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => setActiveStep(idx)}
              style={{
                backgroundColor: isSelected ? 'rgba(45, 212, 191, 0.12)' : 'rgba(255, 255, 255, 0.02)',
                border: isSelected ? `1px solid ${step.color}` : '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '1rem',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'all var(--transition-fast)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem',
                color: 'inherit'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: step.color, fontWeight: 700 }}>
                  STEP {step.number}
                </span>
                <span style={{ color: step.color }}>{step.icon}</span>
              </div>
              <div style={{ fontSize: '0.925rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                {step.title}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                {step.subtitle}
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Step Inspector Box */}
      <div
        style={{
          padding: '1.5rem',
          backgroundColor: 'rgba(18, 24, 30, 0.85)',
          border: '1px solid var(--border-accent)',
          borderRadius: 'var(--radius-md)',
          display: 'grid',
          gridTemplateColumns: '1.2fr 1fr',
          gap: '1.5rem',
          alignItems: 'center'
        }}
        className="inspector-grid"
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.5rem' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: steps[activeStep].color, fontWeight: 700 }}>
              {steps[activeStep].number} // {steps[activeStep].title}
            </span>
          </div>
          <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
            {steps[activeStep].description}
          </p>
        </div>

        <div
          style={{
            padding: '1rem 1.25rem',
            backgroundColor: '#070a0c',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-sm)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.8rem'
          }}
        >
          <div style={{ color: 'var(--text-muted)', fontSize: '0.7rem', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
            Pipeline Output Artifact:
          </div>
          <div style={{ color: 'var(--accent-teal)', wordBreak: 'break-all' }}>
            {steps[activeStep].output}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .inspector-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}

