export default function SectionHeader({ eyebrow, title, accentText, subtitle }) {
  return (
    <header className="section-header">
      {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
      <h2 className="section-title">
        {title}{' '}
        {accentText && <span className="gradient-text">{accentText}</span>}
      </h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </header>
  );
}
