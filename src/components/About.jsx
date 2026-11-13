import React from 'react';
import { Bot, Workflow, Cpu, Layers } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function About() {
  const interestCards = [
    {
      icon: <Bot size={22} color="var(--accent-teal)" />,
      title: "Agentic AI",
      desc: "Architecting autonomous reasoning loops, tool calling, and cognitive reflection mechanisms."
    },
    {
      icon: <Workflow size={22} color="#38bdf8" />,
      title: "AI Automation",
      desc: "Transforming manual business processes into automated, self-healing event-driven pipelines."
    },
    {
      icon: <Cpu size={22} color="#a855f7" />,
      title: "Intelligent Agents",
      desc: "Deploying specialized agents with distinct domain capabilities, roles, and communication protocols."
    },
    {
      icon: <Layers size={22} color="#f59e0b" />,
      title: "Workflow Engineering",
      desc: "Building production-grade integrations, spreadsheet syncs, webhook routers, and alerting nodes."
    }
  ];

  return (
    <section id="about" className="section">
      <div className="container">
        <span className="section-tag">01 // Profile</span>
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">
          Bridging foundational computer science with cutting-edge autonomous intelligence and production automation.
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.2fr 1fr',
            gap: '2.5rem',
            alignItems: 'start'
          }}
          className="about-grid"
        >
          {/* Main Narrative */}
          <div className="glass-card" style={{ padding: '2.25rem' }}>
            <p style={{ fontSize: '1.05rem', color: 'var(--text-primary)', lineHeight: 1.8, marginBottom: '1.25rem' }}>
              {personalInfo.about[0]}
            </p>
            <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '2rem' }}>
              {personalInfo.about[1]}
            </p>

            {/* Core Mission Banner */}
            <div
              style={{
                padding: '1.25rem 1.5rem',
                backgroundColor: 'rgba(45, 212, 191, 0.05)',
                borderLeft: '3px solid var(--accent-teal)',
                borderRadius: '0 var(--radius-md) var(--radius-md) 0'
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.725rem',
                  textTransform: 'uppercase',
                  color: 'var(--accent-teal)',
                  letterSpacing: '0.06em',
                  marginBottom: '0.35rem'
                }}
              >
                Core Engineering Philosophy
              </div>
              <p
                style={{
                  fontSize: '1rem',
                  fontWeight: 600,
                  color: 'var(--text-primary)',
                  lineHeight: 1.5,
                  margin: 0
                }}
              >
                "Building clean, scalable, and efficient AI-powered solutions that solve real-world automation challenges."
              </p>
            </div>
          </div>

          {/* 4 Focus Pillars */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
            {interestCards.map((card, idx) => (
              <div
                key={idx}
                className="glass-card"
                style={{
                  padding: '1.25rem 1.5rem',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '1rem'
                }}
              >
                <div
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  {card.icon}
                </div>
                <div>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
                    {card.title}
                  </h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.5, margin: 0 }}>
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .about-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}

