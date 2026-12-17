import { ArrowRight, Mail, MapPin, Sparkles, Terminal } from 'lucide-react';
import { personalInfo } from '../../data/portfolioData';

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="neural-canvas-wrap" aria-hidden="true">
        <div className="hero-orb hero-orb-blue" />
        <div className="hero-orb hero-orb-purple" />
      </div>

      <div className="container hero-grid">
        <div>
          <div className="hero-badge">
            <span className="pulse-dot" aria-hidden="true" />
            <span>{personalInfo.role}</span>
          </div>

          <h1 className="hero-title">
            Hi, I&apos;m <span className="gradient-text">{personalInfo.name}</span>
          </h1>

          <p className="hero-subtitle">{personalInfo.title}</p>

          <p className="hero-intro">{personalInfo.heroIntro}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              <span>Explore My Work</span>
              <ArrowRight size={18} />
            </a>
            <a href="#contact" className="btn btn-secondary">
              <Mail size={18} />
              <span>Contact Me</span>
            </a>
          </div>

          <div className="hero-meta-strip">
            <span className="hero-meta-item">
              <MapPin size={16} />
              <span>Based in {personalInfo.location}</span>
            </span>
            <span className="hero-meta-item">
              <Sparkles size={16} />
              <span>{personalInfo.availability}</span>
            </span>
          </div>
        </div>

        <aside className="glass-card hero-visual-card" aria-label="Developer Profile Summary">
          <div className="terminal-header">
            <div className="terminal-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <span className="terminal-tag">
              <Terminal size={13} style={{ display: 'inline', marginRight: 6, verticalAlign: '-2px' }} />
              aiml_profile.py
            </span>
          </div>

          <pre className="code-block">
            <code>
              <span className="code-accent">student</span> = {'{\n'}
              {'  '}<span className="code-key">&quot;name&quot;</span>: <span className="code-str">&quot;{personalInfo.name}&quot;</span>,{'\n'}
              {'  '}<span className="code-key">&quot;year&quot;</span>: <span className="code-str">&quot;First-Year AIML&quot;</span>,{'\n'}
              {'  '}<span className="code-key">&quot;location&quot;</span>: <span className="code-str">&quot;{personalInfo.location}&quot;</span>,{'\n'}
              {'  '}<span className="code-key">&quot;interests&quot;</span>: [<span className="code-str">&quot;AI&quot;</span>, <span className="code-str">&quot;ML&quot;</span>, <span className="code-str">&quot;Software&quot;</span>]{'\n'}
              {'}'}
            </code>
          </pre>

          <div className="hero-chip-grid">
            <div className="hero-mini-stat">
              <span>Primary Track</span>
              <strong>AI &amp; Machine Learning</strong>
            </div>
            <div className="hero-mini-stat">
              <span>Core Stack</span>
              <strong>Python · C · React</strong>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
