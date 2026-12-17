/**
 * Stylized SVG visual placeholders for project cards so previews look sharp
 * and crisp without relying on external stock images.
 */
export default function ProjectVisual({ type }) {
  if (type === 'bus-tracker') {
    return (
      <svg
        viewBox="0 0 400 200"
        className="project-visual-svg"
        role="img"
        aria-label="Smart Bus Tracking System route map preview"
      >
        <defs>
          <linearGradient id="routeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
          <radialGradient id="gpsGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle map grid */}
        <g stroke="rgba(148, 163, 184, 0.12)" strokeWidth="1">
          <line x1="0" y1="40" x2="400" y2="40" />
          <line x1="0" y1="100" x2="400" y2="100" />
          <line x1="0" y1="160" x2="400" y2="160" />
          <line x1="80" y1="0" x2="80" y2="200" />
          <line x1="200" y1="0" x2="200" y2="200" />
          <line x1="320" y1="0" x2="320" y2="200" />
        </g>

        {/* Route path */}
        <path
          d="M 48 148 C 110 145, 130 68, 204 78 C 272 88, 290 132, 352 54"
          fill="none"
          stroke="url(#routeGrad)"
          strokeWidth="3.5"
          strokeDasharray="7 5"
          strokeLinecap="round"
        />

        {/* Stops */}
        <circle cx="48" cy="148" r="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
        <circle cx="204" cy="78" r="24" fill="url(#gpsGlow)" />
        <circle cx="204" cy="78" r="7" fill="#38bdf8" />
        <circle cx="352" cy="54" r="6" fill="#0f172a" stroke="#8b5cf6" strokeWidth="3" />

        {/* Telemetry badge */}
        <rect
          x="22"
          y="18"
          width="148"
          height="28"
          rx="8"
          fill="rgba(5, 8, 17, 0.8)"
          stroke="rgba(56, 189, 248, 0.35)"
        />
        <circle cx="36" cy="32" r="4" fill="#34d399" />
        <text x="48" y="36" fill="#cbd5e1" fontSize="11" fontFamily="monospace">
          GPS SIM · LIVE ROUTE
        </text>
      </svg>
    );
  }

  if (type === 'ai-neural') {
    return (
      <svg
        viewBox="0 0 400 200"
        className="project-visual-svg"
        role="img"
        aria-label="Artificial Intelligence and Machine Learning neural network preview"
      >
        <defs>
          <linearGradient id="synapse" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#a855f7" stopOpacity="0.65" />
          </linearGradient>
        </defs>

        {/* Connections */}
        <g stroke="url(#synapse)" strokeWidth="1.4" opacity="0.55">
          {[50, 100, 150].map((y1) =>
            [45, 100, 155].map((y2) => (
              <line key={`a-${y1}-${y2}`} x1="100" y1={y1} x2="200" y2={y2} />
            )),
          )}
          {[45, 100, 155].map((y1) =>
            [70, 130].map((y2) => (
              <line key={`b-${y1}-${y2}`} x1="200" y1={y1} x2="300" y2={y2} />
            )),
          )}
        </g>

        {/* Nodes */}
        {[50, 100, 150].map((y) => (
          <circle key={`in-${y}`} cx="100" cy={y} r="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
        ))}
        {[45, 100, 155].map((y) => (
          <circle key={`hid-${y}`} cx="200" cy={y} r="9" fill="#0f172a" stroke="#6366f1" strokeWidth="2.5" />
        ))}
        {[70, 130].map((y) => (
          <circle key={`out-${y}`} cx="300" cy={y} r="8" fill="#0f172a" stroke="#a855f7" strokeWidth="2.5" />
        ))}

        <rect
          x="22"
          y="18"
          width="136"
          height="28"
          rx="8"
          fill="rgba(5, 8, 17, 0.8)"
          stroke="rgba(139, 92, 246, 0.35)"
        />
        <text x="35" y="36" fill="#cbd5e1" fontSize="11" fontFamily="monospace">
          NEURAL · LAB SPACE
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 400 200"
      className="project-visual-svg"
      role="img"
      aria-label="Web Development workspace preview"
    >
      <defs>
        <linearGradient id="uiBar" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>

      {/* Mock Browser Window */}
      <rect
        x="48"
        y="30"
        width="304"
        height="142"
        rx="12"
        fill="rgba(15, 23, 42, 0.82)"
        stroke="rgba(148, 163, 184, 0.25)"
      />
      <line x1="48" y1="56" x2="352" y2="56" stroke="rgba(148, 163, 184, 0.16)" />
      <circle cx="66" cy="43" r="3.5" fill="#f87171" />
      <circle cx="78" cy="43" r="3.5" fill="#fbbf24" />
      <circle cx="90" cy="43" r="3.5" fill="#34d399" />

      {/* UI Blocks */}
      <rect x="68" y="72" width="120" height="12" rx="6" fill="url(#uiBar)" />
      <rect x="68" y="94" width="176" height="8" rx="4" fill="rgba(148, 163, 184, 0.25)" />
      <rect x="68" y="110" width="144" height="8" rx="4" fill="rgba(148, 163, 184, 0.18)" />
      <rect x="68" y="132" width="84" height="22" rx="11" fill="rgba(59, 130, 246, 0.28)" stroke="#3b82f6" />
      <rect
        x="264"
        y="72"
        width="68"
        height="82"
        rx="10"
        fill="rgba(99, 102, 241, 0.14)"
        stroke="rgba(139, 92, 246, 0.35)"
      />
    </svg>
  );
}
