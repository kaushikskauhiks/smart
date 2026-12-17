import { useState } from 'react';
import {
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { contactData } from '../../data/portfolioData';
import RevealOnScroll from '../common/RevealOnScroll';
import SectionHeader from '../common/SectionHeader';

const initialForm = {
  name: '',
  email: '',
  message: '',
};

export default function Contact({ onPlaceholderAction }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmittedData({
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    });
    setForm(initialForm);
    setErrors({});
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactData.email.rawValue);
      onPlaceholderAction(
        `Copied "${contactData.email.rawValue}" to clipboard. Replace it with your real email in src/data/portfolioData.js.`,
      );
    } catch {
      onPlaceholderAction(
        'Update contactData.email in src/data/portfolioData.js with your real email address.',
      );
    }
  };

  const handleSocialClick = (item) => {
    if (!item.href) {
      onPlaceholderAction(
        `${item.label} profile link is a placeholder. Update contactData.${item.label.toLowerCase()} in src/data/portfolioData.js.`,
      );
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <RevealOnScroll>
          <SectionHeader
            eyebrow="Get In Touch"
            title="Let's Connect"
            accentText="& Collaborate"
            subtitle="Have an idea, project, or learning opportunity to share? Reach out through the form or connect via the profile links below."
          />
        </RevealOnScroll>

        <div className="contact-grid">
          <RevealOnScroll variant="left">
            <div className="contact-info-stack">
              {/* Email Placeholder Card */}
              <div className="glass-card glass-card-interactive contact-link-card">
                <div className="contact-link-left">
                  <div className="icon-box" aria-hidden="true">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="contact-label">{contactData.email.label}</p>
                    <p className="contact-value">{contactData.email.displayValue}</p>
                  </div>
                </div>

                {contactData.email.href ? (
                  <a
                    href={contactData.email.href}
                    className="btn btn-ghost"
                    aria-label="Send email"
                  >
                    <ExternalLink size={15} />
                    <span>Email</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={handleCopyEmail}
                    aria-label="Copy placeholder email"
                  >
                    <Copy size={15} />
                    <span>Copy</span>
                  </button>
                )}
              </div>

              {/* LinkedIn Placeholder Card */}
              <div className="glass-card glass-card-interactive contact-link-card">
                <div className="contact-link-left">
                  <div className="icon-box" aria-hidden="true">
                    <Linkedin size={20} />
                  </div>
                  <div>
                    <p className="contact-label">{contactData.linkedin.label}</p>
                    <p className="contact-value">{contactData.linkedin.displayValue}</p>
                  </div>
                </div>

                {contactData.linkedin.href ? (
                  <a
                    href={contactData.linkedin.href}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-ghost"
                  >
                    <ExternalLink size={15} />
                    <span>Visit</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => handleSocialClick(contactData.linkedin)}
                  >
                    <ExternalLink size={15} />
                    <span>Setup</span>
                  </button>
                )}
              </div>

              {/* GitHub Placeholder Card */}
              <div className="glass-card glass-card-interactive contact-link-card">
                <div className="contact-link-left">
                  <div className="icon-box" aria-hidden="true">
                    <Github size={20} />
                  </div>
                  <div>
                    <p className="contact-label">{contactData.github.label}</p>
                    <p className="contact-value">{contactData.github.displayValue}</p>
                  </div>
                </div>

                {contactData.github.href ? (
                  <a
                    href={contactData.github.href}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-ghost"
                  >
                    <ExternalLink size={15} />
                    <span>Visit</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => handleSocialClick(contactData.github)}
                  >
                    <ExternalLink size={15} />
                    <span>Setup</span>
                  </button>
                )}
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={100} variant="right">
            <div className="glass-card contact-form-card">
              {submittedData ? (
                <div className="form-success-box" role="status">
                  <div className="form-success-title">
                    <CheckCircle2 size={20} />
                    <span>Message Ready &amp; Validated!</span>
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                    Thank you, <strong>{submittedData.name}</strong>! Your message from{' '}
                    <code>{submittedData.email}</code> has been validated and captured locally.
                  </p>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.86rem' }}>
                    To deliver emails live in production, connect this form handler to Formspree,
                    EmailJS, or a backend API endpoint.
                  </p>
                  <div>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setSubmittedData(null)}
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form className="form-grid" onSubmit={handleSubmit} noValidate>
                  <div className="form-group">
                    <label htmlFor="contact-name" className="form-label">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className={`form-input ${errors.name ? 'has-error' : ''}`}
                      aria-invalid={Boolean(errors.name)}
                    />
                    {errors.name && <span className="form-error">{errors.name}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-email" className="form-label">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className={`form-input ${errors.email ? 'has-error' : ''}`}
                      aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email && <span className="form-error">{errors.email}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-message" className="form-label">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Write your message, question, or collaboration idea..."
                      className={`form-textarea ${errors.message ? 'has-error' : ''}`}
                      aria-invalid={Boolean(errors.message)}
                    />
                    {errors.message && <span className="form-error">{errors.message}</span>}
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
                    <Send size={17} />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
