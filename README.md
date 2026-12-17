# Kaushik S — AIML Developer Portfolio

A modern, responsive personal portfolio built with **React.js**, **Vite**, **Lucide Icons**, and custom CSS featuring a dark black/navy theme, blue-purple gradient accents, glassmorphism cards, and an interactive neural network canvas background.

## Project Structure

```
portfolio/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── data/
    │   └── portfolioData.js      # Edit skills, projects, education, achievements, and contact placeholders here
    ├── styles/
    │   ├── variables.css         # Theme colors, gradients, typography, spacing
    │   ├── global.css            # Base styles, glass cards, buttons, reveal animations
    │   └── sections.css          # Section layouts and responsive breakpoints
    └── components/
        ├── common/               # NeuralBackground, ProjectVisual, RevealOnScroll, SectionHeader, Toast
        ├── layout/               # Navbar, Footer
        └── sections/             # Hero, About, Skills, Projects, Education, Achievements, Contact
```

## Updating Content

All editable content lives in `src/data/portfolioData.js`:
- **Skills**: Add or edit entries in `skillsData`.
- **Projects**: Add real repository URLs (`githubUrl`) or new cards in `projectsData`.
- **Education**: Replace `[Your College / University Name]` and `[Expected Graduation Year, e.g., 2030]` and set the `*Placeholder` flags to `false`.
- **Achievements**: Replace placeholder entries in `achievementsData` with hackathons, certifications, and workshops.
- **Contact**: Update `contactData` with your real email, LinkedIn, and GitHub URLs.

## Running Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```
