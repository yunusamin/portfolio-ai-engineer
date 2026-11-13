import React from 'react';
import { Code2, Bot, Terminal, Cpu, Network, Zap } from 'lucide-react';
import { technicalSkills } from '../data/portfolioData';

export default function Skills() {
  // Mapping specific icons strictly to the allowed skills
  const getSkillIcon = (name) => {
    switch (name) {
      case 'Python':
        return <Terminal size={22} color="#38bdf8" />;
      case 'C++':
        return <Code2 size={22} color="#818cf8" />;
      case 'Agentic AI':
        return <Bot size={22} color="var(--accent-teal)" />;
      case 'Multi-Agent Systems':
        return <Network size={22} color="#ec4899" />;
      case 'n8n Workflow Automation':
        return <Zap size={22} color="#f59e0b" />;
      default:
        return <Cpu size={22} color="var(--accent-teal)" />;
    }
  };

  return (
    <section id="skills" className="section">
      <div className="container">
        <span className="section-tag">03 // Capabilities</span>
        <h2 className="section-title">Technical Skills</h2>
        <p className="section-subtitle">
          Core programming and intelligent automation proficiencies.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
          {technicalSkills.map((categoryGroup, idx) => (
            <div
              key={idx}
              className="glass-card"
              style={{
                padding: '2.25rem',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              {/* Category Header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '0.75rem' }}>
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--accent-teal)'
                  }}
                >
                  {idx === 0 ? <Code2 size={20} /> : <Bot size={20} />}
                </div>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  {categoryGroup.category}
                </h3>
              </div>

              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1.75rem' }}>
                {categoryGroup.description}
              </p>

              {/* Skills List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
                {categoryGroup.skills.map((skill, sIdx) => (
                  <div
                    key={sIdx}
                    style={{
                      padding: '1.1rem 1.25rem',
                      backgroundColor: 'rgba(11, 15, 18, 0.65)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: 'var(--radius-md)',
                      transition: 'border-color var(--transition-fast), transform var(--transition-fast)'
                    }}
                    className="skill-card-item"
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '0.4rem' }}>
                      <div
                        style={{
                          width: '34px',
                          height: '34px',
                          borderRadius: 'var(--radius-sm)',
                          backgroundColor: 'rgba(255, 255, 255, 0.03)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        {getSkillIcon(skill.name)}
                      </div>
                      <span style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                        {skill.name}
                      </span>
                    </div>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5, margin: 0, paddingLeft: '46px' }}>
                      {skill.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .skill-card-item:hover {
          border-color: var(--border-accent) !important;
          transform: translateX(4px);
        }
      `}</style>
    </section>
  );
}

