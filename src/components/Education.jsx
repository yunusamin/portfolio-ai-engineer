import React from 'react';
import { GraduationCap, Award, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { educationList } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <span className="section-tag">02 // Trajectory</span>
        <h2 className="section-title">Education & Training</h2>
        <p className="section-subtitle">
          Academic foundation and hands-on professional certification in autonomous agent architectures.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
          {educationList.map((item, index) => {
            const isDegree = index === 0;

            return (
              <div
                key={index}
                className="glass-card"
                style={{
                  padding: '2.25rem',
                  display: 'flex',
                  flexDirection: 'column',
                  position: 'relative',
                  borderTop: isDegree ? '2px solid var(--accent-teal)' : '2px solid var(--accent-cyan)'
                }}
              >
                {/* Header Icon & Status Badge */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                  <div
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: isDegree ? 'rgba(45, 212, 191, 0.1)' : 'rgba(56, 189, 248, 0.1)',
                      border: `1px solid ${isDegree ? 'var(--border-accent)' : 'rgba(56, 189, 248, 0.3)'}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: isDegree ? 'var(--accent-teal)' : 'var(--accent-cyan)'
                    }}
                  >
                    {isDegree ? <GraduationCap size={24} /> : <Award size={24} />}
                  </div>

                  <span className="badge-chip">
                    <span
                      style={{
                        width: '6px',
                        height: '6px',
                        borderRadius: '50%',
                        backgroundColor: '#10b981'
                      }}
                    />
                    {item.statusBadge}
                  </span>
                </div>

                {/* Degree / Course Title */}
                <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                  {item.degree}
                </h3>

                {/* Institution */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '0.95rem',
                    fontWeight: 500,
                    color: 'var(--text-secondary)',
                    marginBottom: '1rem'
                  }}
                >
                  <MapPin size={16} color="var(--accent-teal)" />
                  <span>{item.institution}</span>
                </div>

                {/* Duration */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.8rem',
                    color: 'var(--text-muted)',
                    marginBottom: '1.25rem'
                  }}
                >
                  <Calendar size={14} />
                  <span>{item.duration}</span>
                </div>

                {/* Description */}
                <p style={{ fontSize: '0.925rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginTop: 'auto' }}>
                  {item.details}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

