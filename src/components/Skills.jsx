import React from 'react';
import { skillsData } from '../data/portfolioData';

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <span className="section-label">{skillsData.label}</span>
        <h2 className="section-title">{skillsData.title}</h2>
        <p className="section-subtitle">{skillsData.subtitle}</p>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.75rem'
          }}
        >
          {skillsData.items.map((skill) => (
            <span
              key={skill}
              className="skill-chip"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: '0.5rem 1rem',
                backgroundColor: 'var(--sky-50)',
                border: '1px solid var(--sky-100)',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.925rem',
                fontWeight: 500,
                color: 'var(--primary-hover)',
                transition: 'background-color var(--transition), border-color var(--transition)'
              }}
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      <style>{`
        .skill-chip:hover {
          background-color: var(--sky-100) !important;
        }
      `}</style>
    </section>
  );
}
