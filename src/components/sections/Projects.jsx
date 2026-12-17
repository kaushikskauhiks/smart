import { ArrowUpRight, FolderGit2, Github, Globe } from 'lucide-react';
import { projectsData } from '../../data/portfolioData';
import ProjectVisual from '../common/ProjectVisual';
import RevealOnScroll from '../common/RevealOnScroll';
import SectionHeader from '../common/SectionHeader';

export default function Projects({ onPlaceholderAction }) {
  const handleGithubClick = (project) => {
    if (!project.githubUrl) {
      onPlaceholderAction(
        `GitHub repository link for "${project.title}" is not added yet. Set githubUrl in src/data/portfolioData.js once published.`,
      );
    }
  };

  return (
    <section id="projects" className="section">
      <div className="container">
        <RevealOnScroll>
          <SectionHeader
            eyebrow="Portfolio Projects"
            title="Featured Work &"
            accentText="Upcoming Builds"
            subtitle="Highlighting hands-on prototypes alongside dedicated slots for upcoming AI/ML and web development projects."
          />
        </RevealOnScroll>

        <div className="projects-grid">
          {projectsData.map((project, idx) => (
            <RevealOnScroll key={project.id} delay={idx * 90} variant="scale">
              <article className="glass-card glass-card-interactive project-card">
                <div className="project-visual">
                  <span className="project-status-pill">{project.status}</span>
                  <ProjectVisual type={project.visualType} />
                </div>

                <div className="project-body">
                  <span className="project-category">{project.category}</span>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>

                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag} className="project-tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="project-actions" style={{ flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-ghost"
                        >
                          <Globe size={16} />
                          <span>Live Demo</span>
                          <ArrowUpRight size={15} />
                        </a>
                      )}

                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-ghost"
                        >
                          <Github size={16} />
                          <span>View on GitHub</span>
                          <ArrowUpRight size={15} />
                        </a>
                      ) : (
                        !project.demoUrl && (
                          <button
                            type="button"
                            className="btn btn-ghost"
                            onClick={() => handleGithubClick(project)}
                          >
                            <Github size={16} />
                            <span>
                              {project.isFutureSlot ? 'GitHub Repo (Future)' : 'GitHub Link Soon'}
                            </span>
                          </button>
                        )
                      )}
                    </div>

                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        fontSize: '0.8rem',
                        color: 'var(--text-dim)',
                        fontFamily: 'var(--font-mono)',
                      }}
                    >
                      <FolderGit2 size={15} />
                      {project.isFutureSlot ? 'Slot Ready' : 'Live Project'}
                    </span>
                  </div>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
