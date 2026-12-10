import React, { useState } from 'react';
import { Mail, Linkedin, Send, Copy, Check, ArrowUpRight, Calendar, AlertCircle } from 'lucide-react';
import { siteConfig, contactData } from '../data/portfolioData';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [errorMsg, setErrorMsg] = useState('');

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(siteConfig.socials.email);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch (err) {
      console.error(err);
    }
  };

  const validate = () => {
    if (!formData.name.trim()) {
      return 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      return 'Please enter a valid email address.';
    }
    if (!formData.message.trim()) {
      return 'Please describe what you want to automate.';
    }
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setStatus('error');
      setErrorMsg(validationError);
      return;
    }

    const endpoint = contactData.formspreeEndpoint;
    if (!endpoint || endpoint === '[FORMSPREE_ENDPOINT]') {
      setStatus('error');
      setErrorMsg('Form endpoint is not configured yet. Please email directly or book a call.');
      return;
    }

    setStatus('loading');
    setErrorMsg('');

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim()
        })
      });

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
      setErrorMsg('Something went wrong sending your message. Please try again or email directly.');
    }
  };

  const contactLinks = [
    {
      label: 'Direct Email',
      value: siteConfig.socials.email,
      href: `mailto:${siteConfig.socials.email}`,
      icon: <Mail size={19} color="var(--primary)" aria-hidden="true" />
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/yunus-amin',
      href: siteConfig.socials.linkedin,
      icon: <Linkedin size={19} color="var(--primary)" aria-hidden="true" />
    }
  ];

  const inputStyle = {
    width: '100%',
    padding: '0.725rem 0.9rem',
    backgroundColor: '#ffffff',
    border: '1px solid var(--border-color)',
    borderRadius: 'var(--radius-sm)',
    color: 'var(--text-heading)',
    fontFamily: 'inherit',
    fontSize: '0.925rem'
  };

  const labelStyle = {
    display: 'block',
    fontSize: '0.825rem',
    fontWeight: 600,
    color: 'var(--text-heading)',
    marginBottom: '0.35rem'
  };

  return (
    <section id="contact" className="section section-sky">
      <div className="container">
        <span className="section-label">{contactData.label}</span>
        <h2 className="section-title">{contactData.title}</h2>
        <p className="section-subtitle">{contactData.subtitle}</p>

        <div className="contact-layout">
          {/* Left Column: Direct Email, LinkedIn, Book a Call */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {contactLinks.map((item) => (
              <div
                key={item.label}
                className="card"
                style={{
                  padding: '1.15rem 1.25rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem', minWidth: 0 }}>
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: 'var(--radius-sm)',
                      backgroundColor: 'var(--sky-50)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}
                  >
                    {item.icon}
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                      {item.label}
                    </div>
                    <div
                      style={{
                        fontSize: '0.925rem',
                        fontWeight: 600,
                        color: 'var(--text-heading)',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      {item.value}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
                  {item.label === 'Direct Email' && (
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      title="Copy email address"
                      aria-label="Copy email address"
                      style={{
                        padding: '8px',
                        backgroundColor: '#ffffff',
                        border: '1px solid var(--border-color)',
                        borderRadius: 'var(--radius-sm)',
                        color: copied ? 'var(--primary)' : 'var(--text-body)',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'border-color var(--transition), color var(--transition)'
                      }}
                    >
                      {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                    </button>
                  )}

                  <a
                    href={item.href}
                    target={item.label === 'Direct Email' ? undefined : '_blank'}
                    rel={item.label === 'Direct Email' ? undefined : 'noopener noreferrer'}
                    className="btn btn-secondary btn-sm"
                    style={{ padding: '0.5rem 0.65rem' }}
                    aria-label={`Open ${item.label}`}
                  >
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}

            <div className="card" style={{ padding: '1.25rem 1.35rem' }}>
              <div style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-heading)', marginBottom: '0.35rem' }}>
                {contactData.availabilityTitle}
              </div>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-body)', lineHeight: 1.6, marginBottom: '1rem' }}>
                {contactData.availabilityText}
              </p>
              <a href={siteConfig.calLink} className="btn btn-primary" style={{ width: '100%' }}>
                <Calendar size={16} aria-hidden="true" />
                <span>Book a Call</span>
              </a>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="card" style={{ padding: '2rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-heading)', marginBottom: '0.35rem' }}>
              {contactData.formTitle}
            </h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
              Or email directly at{' '}
              <a href={`mailto:${siteConfig.socials.email}`} style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: 500 }}>
                {siteConfig.socials.email}
              </a>
            </p>

            {status === 'success' ? (
              <div
                role="status"
                style={{
                  padding: '2rem',
                  backgroundColor: 'var(--sky-50)',
                  border: '1px solid var(--sky-100)',
                  borderRadius: 'var(--radius-sm)',
                  textAlign: 'center'
                }}
              >
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '50%',
                    backgroundColor: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--primary)',
                    margin: '0 auto 0.875rem auto'
                  }}
                >
                  <Check size={22} aria-hidden="true" />
                </div>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-heading)', marginBottom: '0.4rem' }}>
                  {contactData.successMessage}
                </h4>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="btn btn-secondary btn-sm"
                  style={{ marginTop: '0.75rem' }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
                {status === 'error' && errorMsg && (
                  <div
                    role="alert"
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.5rem',
                      padding: '0.75rem 1rem',
                      backgroundColor: '#fef2f2',
                      border: '1px solid #fecaca',
                      borderRadius: 'var(--radius-sm)',
                      color: '#b91c1c',
                      fontSize: '0.875rem'
                    }}
                  >
                    <AlertCircle size={17} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="form-row">
                  <div>
                    <label htmlFor="contact-name" style={labelStyle}>
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      style={inputStyle}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" style={labelStyle}>
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" style={labelStyle}>
                    What do you want to automate? *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={4}
                    placeholder="Describe the manual workflow, tools involved, and what you want automated..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    style={{ ...inputStyle, resize: 'vertical' }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="btn btn-primary"
                  style={{ width: '100%', marginTop: '0.25rem' }}
                >
                  {status === 'loading' ? (
                    <span>Sending...</span>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send size={16} aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .contact-layout {
          display: grid;
          grid-template-columns: 1fr 1.25fr;
          gap: 2rem;
          align-items: start;
        }
        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }
        @media (max-width: 860px) {
          .contact-layout {
            grid-template-columns: 1fr;
          }
          .form-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
