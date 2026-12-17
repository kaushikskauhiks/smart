import { Building2, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { educationData } from '../../data/portfolioData';
import RevealOnScroll from '../common/RevealOnScroll';
import SectionHeader from '../common/SectionHeader';

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <RevealOnScroll>
          <SectionHeader
            eyebrow="Education"
            title="Academic"
            accentText="Journey"
            subtitle="Building my undergraduate foundation in Artificial Intelligence and Machine Learning."
          />
        </RevealOnScroll>

        {educationData.map((edu) => (
          <RevealOnScroll key={edu.id}>
            <article className="glass-card glass-card-interactive education-card">
              <div className="education-icon-wrap" aria-hidden="true">
                <GraduationCap size={28} />
              </div>

              <div>
                <div className="education-top">
                  <h3 className="education-degree">{edu.degree}</h3>
                  <span className="education-pill">{edu.yearLabel}</span>
                </div>

                <div className="education-meta">
                  <span className="education-meta-item">
                    <Building2 size={16} style={{ color: 'var(--accent-cyan)' }} />
                    {edu.institutionPlaceholder ? (
                      <span className="placeholder-chip">{edu.institution}</span>
                    ) : (
                      <span>{edu.institution}</span>
                    )}
                  </span>

                  <span className="education-meta-item">
                    <Calendar size={16} style={{ color: 'var(--accent-purple)' }} />
                    {edu.graduationPlaceholder ? (
                      <span className="placeholder-chip">{edu.graduationYear}</span>
                    ) : (
                      <span>{edu.graduationYear}</span>
                    )}
                  </span>

                  <span className="education-meta-item">
                    <MapPin size={16} style={{ color: 'var(--accent-blue)' }} />
                    <span>{edu.location}</span>
                  </span>
                </div>

                <p className="education-desc">{edu.description}</p>

                <div className="education-focus-list">
                  {edu.focusAreas.map((area) => (
                    <span key={area} className="education-focus-item">
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}
