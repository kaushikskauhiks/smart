import { Github, Linkedin, Mail } from 'lucide-react';
import { contactData, personalInfo } from '../../data/portfolioData';

export default function Footer({ onPlaceholderAction }) {
  const currentYear = new Date().getFullYear();

  const handleSocialClick = (event, item) => {
    if (!item.href) {
      event.preventDefault();
      onPlaceholderAction(
        `${item.label} link is currently a placeholder. Update contactData.${item.label.toLowerCase()} in src/data/portfolioData.js.`,
      );
    }
  };

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <p className="footer-credit">Designed &amp; Built by {personalInfo.name}</p>
          <p className="footer-copy">
            &copy; {currentYear} {personalInfo.name}. All rights reserved.
          </p>
        </div>

        <div className="footer-socials" aria-label="Social Links">
          <a
            href={contactData.github.href || '#contact'}
            target={contactData.github.href ? '_blank' : undefined}
            rel={contactData.github.href ? 'noreferrer' : undefined}
            className="social-icon-btn"
            aria-label="GitHub profile"
            onClick={(e) => handleSocialClick(e, contactData.github)}
          >
            <Github size={18} />
          </a>
          <a
            href={contactData.linkedin.href || '#contact'}
            target={contactData.linkedin.href ? '_blank' : undefined}
            rel={contactData.linkedin.href ? 'noreferrer' : undefined}
            className="social-icon-btn"
            aria-label="LinkedIn profile"
            onClick={(e) => handleSocialClick(e, contactData.linkedin)}
          >
            <Linkedin size={18} />
          </a>
          <a
            href={contactData.email.href || '#contact'}
            className="social-icon-btn"
            aria-label="Email contact"
            onClick={(e) => handleSocialClick(e, contactData.email)}
          >
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
