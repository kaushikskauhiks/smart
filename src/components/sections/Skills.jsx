import { useState } from 'react';
import {
  Braces,
  Code2,
  Cpu,
  FileCode2,
  Lightbulb,
  Network,
  Palette,
  Terminal,
} from 'lucide-react';
import { skillsData } from '../../data/portfolioData';
import RevealOnScroll from '../common/RevealOnScroll';
import SectionHeader from '../common/SectionHeader';

const iconMap = {
  Terminal,
  Code2,
  FileCode2,
  Palette,
  Braces,
  Cpu,
  Network,
  Lightbulb,
};

const CATEGORIES = ['All', 'Languages', 'Web', 'AI & Core'];

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const visibleSkills =
    selectedCategory === 'All'
      ? skillsData
      : skillsData.filter((skill) => skill.category === selectedCategory);

  return (
    <section id="skills" className="section">
      <div className="container">
        <RevealOnScroll>
          <SectionHeader
            eyebrow="Skills & Foundations"
            title="Tools & Concepts"
            accentText="I'm Building With"
            subtitle="An honest snapshot of my current technical toolkit as a first-year AIML student — updated continuously as I learn and ship projects."
          />
        </RevealOnScroll>

        <div className="skills-toolbar">
          <div className="filter-pills" role="tablist" aria-label="Filter skills by category">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={`filter-pill ${selectedCategory === category ? 'is-active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <span className="skills-legend">Progress bars reflect active learning stages</span>
        </div>

        <div className="skills-grid">
          {visibleSkills.map((skill, idx) => {
            const Icon = iconMap[skill.icon] || Code2;
            return (
              <RevealOnScroll key={skill.id} delay={(idx % 4) * 60} variant="scale">
                <article className="glass-card glass-card-interactive skill-card">
                  <div className="skill-card-top">
                    <div className="icon-box" aria-hidden="true">
                      <Icon size={20} />
                    </div>
                    <span className="skill-stage-badge">{skill.stage}</span>
                  </div>

                  <div>
                    <h3 className="skill-name">{skill.name}</h3>
                  </div>

                  <p className="skill-summary">{skill.summary}</p>

                  <div
                    className="skill-dots"
                    aria-label={`Current familiarity ${skill.levelDots} out of 5`}
                  >
                    {[1, 2, 3, 4, 5].map((dot) => (
                      <span
                        key={dot}
                        className={`skill-dot ${dot <= skill.levelDots ? 'is-filled' : ''}`}
                      />
                    ))}
                  </div>
                </article>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
