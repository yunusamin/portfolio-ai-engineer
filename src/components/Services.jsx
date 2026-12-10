import React from 'react';
import { Workflow, Bot, FileSpreadsheet } from 'lucide-react';
import { servicesData } from '../data/portfolioData';

export default function Services() {
  const getIcon = (id) => {
    switch (id) {
      case 'workflow-automation':
        return <Workflow size={26} color="var(--primary)" aria-hidden="true" />;
      case 'ai-agents':
        return <Bot size={26} color="var(--primary)" aria-hidden="true" />;
      case 'document-extraction':
        return <FileSpreadsheet size={26} color="var(--primary)" aria-hidden="true" />;
      default:
        return <Workflow size={26} color="var(--primary)" aria-hidden="true" />;
    }
  };

  return (
    <section id="services" className="section">
      <div className="container">
        <span className="section-label">{servicesData.label}</span>
        <h2 className="section-title">{servicesData.title}</h2>
        <p className="section-subtitle">{servicesData.subtitle}</p>

        <div className="services-grid">
          {servicesData.items.map((service) => (
            <div
              key={service.id}
              className="card service-card"
              style={{
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              {/* 3px brand-gradient top border */}
              <div
                aria-hidden="true"
                style={{
                  height: '3px',
                  width: '100%',
                  background: 'var(--brand-gradient)'
                }}
              />

              <div
                style={{
                  padding: '1.75rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '1.25rem',
                  flex: 1
                }}
              >
                <div>
                  <div
                    style={{
                      width: '56px',
                      height: '56px',
                      borderRadius: 'var(--radius-sm)',
                      backgroundColor: 'var(--sky-100)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '1.25rem'
                    }}
                  >
                    {getIcon(service.id)}
                  </div>

                  <h3
                    style={{
                      fontSize: '1.15rem',
                      fontWeight: 700,
                      color: 'var(--text-heading)',
                      marginBottom: '0.625rem',
                      lineHeight: 1.35
                    }}
                  >
                    {service.title}
                  </h3>

                  <p
                    style={{
                      fontSize: '0.95rem',
                      color: 'var(--text-body)',
                      lineHeight: 1.65,
                      margin: 0
                    }}
                  >
                    {service.description}
                  </p>
                </div>

                <div
                  style={{
                    paddingTop: '1rem',
                    borderTop: '1px solid var(--sky-100)',
                    fontSize: '0.875rem',
                    lineHeight: 1.55
                  }}
                >
                  <span style={{ color: 'var(--primary)', fontWeight: 600 }}>
                    {service.outcomeLabel}
                  </span>{' '}
                  <span style={{ color: 'var(--text-body)' }}>
                    {service.outcomeText}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }
        .service-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-card-hover);
        }
        @media (max-width: 900px) {
          .services-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
