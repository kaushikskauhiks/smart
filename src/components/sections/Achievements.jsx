import { useEffect, useState } from 'react';
import {
  Award,
  BadgeCheck,
  Compass,
  ExternalLink,
  Eye,
  HeartHandshake,
  Star,
  Trophy,
  X,
} from 'lucide-react';
import { achievementsData } from '../../data/portfolioData';
import RevealOnScroll from '../common/RevealOnScroll';
import SectionHeader from '../common/SectionHeader';

const iconMap = {
  Trophy,
  Award,
  Compass,
  Star,
  HeartHandshake,
};

export default function Achievements() {
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    if (!selectedCert) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCert]);

  return (
    <section id="achievements" className="section">
      <div className="container">
        <RevealOnScroll>
          <SectionHeader
            eyebrow="Milestones & Volunteering"
            title="Certificates, Volunteering"
            accentText="& Workshops"
            subtitle="Highlighting verified participation certificates, volunteering experience, and placeholder slots for upcoming hackathons and workshops."
          />
        </RevealOnScroll>

        <div className="achievements-grid">
          {achievementsData.map((item, idx) => {
            const Icon = iconMap[item.icon] || Award;
            const certUrl = item.fileUrl || item.imageUrl;

            return (
              <RevealOnScroll
                key={item.id}
                delay={idx * 70}
                variant={idx % 2 === 0 ? 'left' : 'right'}
              >
                <article className="glass-card glass-card-interactive achievement-card">
                  <div className="achievement-head">
                    <div className="icon-box" aria-hidden="true">
                      <Icon size={20} />
                    </div>
                    {item.isPlaceholder ? (
                      <span className="placeholder-chip">{item.date}</span>
                    ) : (
                      <span className="verified-chip">
                        <BadgeCheck size={14} />
                        <span>{item.date}</span>
                      </span>
                    )}
                  </div>

                  <div>
                    <span className="achievement-category">{item.category}</span>
                    <h3 className="achievement-title">{item.title}</h3>
                    <p className="achievement-issuer">{item.issuer}</p>
                  </div>

                  <p className="achievement-desc">{item.description}</p>

                  {certUrl && (
                    <div className="achievement-footer">
                      <button
                        type="button"
                        className="btn btn-ghost"
                        onClick={() => setSelectedCert({ ...item, certUrl })}
                      >
                        <Eye size={15} />
                        <span>View Certificate</span>
                      </button>

                      {(item.certificateNo || item.badgeTag) && (
                        <span className="cert-no-label">
                          {item.certificateNo ? `No. ${item.certificateNo}` : item.badgeTag}
                        </span>
                      )}
                    </div>
                  )}
                </article>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>

      {selectedCert && (
        <div
          className="cert-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedCert.title}
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="glass-card cert-modal-card"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="cert-modal-header">
              <div>
                <span className="achievement-category">{selectedCert.category}</span>
                <h3 className="achievement-title">{selectedCert.title}</h3>
                {(selectedCert.certificateNo || selectedCert.issuer) && (
                  <p className="achievement-issuer">
                    {selectedCert.certificateNo
                      ? `Certificate No.: ${selectedCert.certificateNo}`
                      : selectedCert.issuer}
                  </p>
                )}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <a
                  href={selectedCert.certUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost"
                >
                  <ExternalLink size={15} />
                  <span>Open File</span>
                </a>
                <button
                  type="button"
                  className="social-icon-btn"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close certificate preview"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="cert-modal-image-wrap">
              {selectedCert.fileType === 'pdf' ? (
                <iframe
                  src={`${selectedCert.certUrl}#view=FitH`}
                  title={`${selectedCert.title} certificate PDF`}
                  className="cert-modal-pdf"
                />
              ) : (
                <img
                  src={selectedCert.certUrl}
                  alt={`${selectedCert.title} certificate`}
                  className="cert-modal-img"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
