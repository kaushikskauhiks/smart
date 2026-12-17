import { Brain, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { aboutData } from '../../data/portfolioData';
import RevealOnScroll from '../common/RevealOnScroll';
import SectionHeader from '../common/SectionHeader';

const iconMap = {
  Brain,
  GraduationCap,
  MapPin,
  Sparkles,
};

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <RevealOnScroll>
          <SectionHeader
            eyebrow="About Me"
            title="Curiosity Meets"
            accentText="Engineering"
            subtitle="Getting started on a long-term journey in Artificial Intelligence, Machine Learning, and full-stack software."
          />
        </RevealOnScroll>

        <div className="about-grid">
          <RevealOnScroll variant="left">
            <article className="glass-card about-main-card">
              <p className="about-lead">{aboutData.bio}</p>

              <div className="about-subnote">
                Currently focused on strengthening core computer science fundamentals, writing clean code in C and Python, and building practical projects step by step.
              </div>
            </article>
          </RevealOnScroll>

          <div className="about-highlights">
            {aboutData.highlights.map((item, idx) => {
              const Icon = iconMap[item.icon] || Sparkles;
              return (
                <RevealOnScroll key={item.label} delay={idx * 70} variant="scale">
                  <div className="glass-card glass-card-interactive highlight-card">
                    <div className="icon-box" aria-hidden="true">
                      <Icon size={20} />
                    </div>
                    <div>
                      <p className="highlight-label">{item.label}</p>
                      <p className="highlight-value">{item.value}</p>
                    </div>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
