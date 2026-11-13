import React, { useState } from 'react';
import { Mail, Linkedin, Twitter, Send, Copy, Check, MessageSquare, ArrowUpRight } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(personalInfo.socials.email);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate sending form message
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 900);
  };

  const contactLinks = [
    {
      label: 'Direct Email',
      value: personalInfo.socials.email,
      href: `mailto:${personalInfo.socials.email}`,
      icon: <Mail size={20} color="var(--accent-teal)" />,
      actionText: 'Compose Email'
    },
    {
      label: 'LinkedIn Profile',
      value: 'linkedin.com/in/yunus-amin',
      href: personalInfo.socials.linkedin,
      icon: <Linkedin size={20} color="#38bdf8" />,
      actionText: 'Connect on LinkedIn'
    },
    {
      label: 'Twitter / X',
      value: 'x.com/yunus_amin',
      href: personalInfo.socials.twitter,
      icon: <Twitter size={20} color="#ec4899" />,
      actionText: 'Follow on X'
    }
  ];

  return (
    <section id="contact" className="section">
      <div className="container">
        <span className="section-tag">06 // Connect</span>
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">
          Interested in multi-agent workflows, AI automation pipelines, or collaborative research? Let's build something remarkable together.
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.25fr',
            gap: '2.5rem',
            alignItems: 'start'
          }}
          className="contact-layout"
        >
          {/* Left Column: Direct Links & Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {contactLinks.map((item, idx) => (
              <div
                key={idx}
                className="glass-card"
                style={{
                  padding: '1.4rem 1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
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
                    {item.icon}
                  </div>
                  <div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                      {item.label}
                    </div>
                    <div style={{ fontSize: '0.975rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                      {item.value}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {item.label === 'Direct Email' && (
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      title="Copy email address"
                      style={{
                        padding: '8px',
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid var(--border-subtle)',
                        borderRadius: 'var(--radius-sm)',
                        color: copied ? '#10b981' : 'var(--text-secondary)',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      {copied ? <Check size={16} /> : <Copy size={16} />}
                    </button>
                  )}

                  <a
                    href={item.href}
                    target={item.label === 'Direct Email' ? undefined : '_blank'}
                    rel={item.label === 'Direct Email' ? undefined : 'noopener noreferrer'}
                    className="btn btn-secondary btn-sm"
                    style={{ padding: '0.5rem 0.75rem' }}
                  >
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            ))}

            {/* Quick Collaboration Notice */}
            <div
              style={{
                padding: '1.25rem 1.5rem',
                backgroundColor: 'rgba(45, 212, 191, 0.05)',
                border: '1px solid var(--border-accent)',
                borderRadius: 'var(--radius-md)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-teal)', marginBottom: '0.4rem', fontWeight: 600 }}>
                <MessageSquare size={16} />
                <span>Open for Inquiries & Roles</span>
              </div>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                Whether you're looking to automate enterprise processes, discuss intelligent agent architectures, or explore internship opportunities, feel free to reach out.
              </p>
            </div>
          </div>

          {/* Right Column: Professional Contact Form */}
          <div className="glass-card" style={{ padding: '2.25rem' }}>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
              Send a Message
            </h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1.75rem' }}>
              Fill out this form or dispatch an email directly to <span style={{ color: 'var(--accent-teal)' }}>{personalInfo.socials.email}</span>.
            </p>

            {submitted ? (
              <div
                style={{
                  padding: '2rem',
                  backgroundColor: 'rgba(16, 185, 129, 0.08)',
                  border: '1px solid rgba(16, 185, 129, 0.3)',
                  borderRadius: 'var(--radius-md)',
                  textAlign: 'center'
                }}
              >
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(16, 185, 129, 0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#10b981',
                    margin: '0 auto 1rem auto'
                  }}
                >
                  <Check size={24} />
                </div>
                <h4 style={{ fontSize: '1.15rem', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                  Thank You, {formData.name || 'Friend'}!
                </h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                  Your message has been recorded. I'll get back to you promptly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', subject: '', message: '' });
                  }}
                  className="btn btn-secondary btn-sm"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="form-row">
                  <div>
                    <label
                      style={{
                        display: 'block',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.75rem',
                        color: 'var(--text-secondary)',
                        marginBottom: '0.4rem',
                        textTransform: 'uppercase'
                      }}
                    >
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sarah Jenkins"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '0.75rem 1rem',
                        backgroundColor: 'rgba(11, 15, 18, 0.8)',
                        border: '1px solid var(--border-subtle)',
                        borderRadius: 'var(--radius-sm)',
                        color: 'var(--text-primary)',
                        fontFamily: 'inherit',
                        fontSize: '0.925rem'
                      }}
                    />
                  </div>

                  <div>
                    <label
                      style={{
                        display: 'block',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.75rem',
                        color: 'var(--text-secondary)',
                        marginBottom: '0.4rem',
                        textTransform: 'uppercase'
                      }}
                    >
                      Your Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '0.75rem 1rem',
                        backgroundColor: 'rgba(11, 15, 18, 0.8)',
                        border: '1px solid var(--border-subtle)',
                        borderRadius: 'var(--radius-sm)',
                        color: 'var(--text-primary)',
                        fontFamily: 'inherit',
                        fontSize: '0.925rem'
                      }}
                    />
                  </div>
                </div>

                <div>
                  <label
                    style={{
                      display: 'block',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      color: 'var(--text-secondary)',
                      marginBottom: '0.4rem',
                      textTransform: 'uppercase'
                    }}
                  >
                    Subject
                  </label>
                  <input
                    type="text"
                    placeholder="Project Inquiry / Agentic Workflow Discussion"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      backgroundColor: 'rgba(11, 15, 18, 0.8)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: 'var(--radius-sm)',
                      color: 'var(--text-primary)',
                      fontFamily: 'inherit',
                      fontSize: '0.925rem'
                    }}
                  />
                </div>

                <div>
                  <label
                    style={{
                      display: 'block',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      color: 'var(--text-secondary)',
                      marginBottom: '0.4rem',
                      textTransform: 'uppercase'
                    }}
                  >
                    Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell me about your goals, current bottlenecks, or how we can collaborate..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      backgroundColor: 'rgba(11, 15, 18, 0.8)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: 'var(--radius-sm)',
                      color: 'var(--text-primary)',
                      fontFamily: 'inherit',
                      fontSize: '0.925rem',
                      resize: 'vertical'
                    }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary"
                  style={{ width: '100%', marginTop: '0.5rem' }}
                >
                  {loading ? (
                    <span>Dispatching...</span>
                  ) : (
                    <>
                      <span>Send Inquiry</span>
                      <Send size={16} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .contact-layout {
            grid-template-columns: 1fr !important;
          }
          .form-row {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}

