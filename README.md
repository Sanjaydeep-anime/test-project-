# defthsan — Personal Developer Portfolio

A responsive, space-inspired portfolio for San, a software engineering student and aspiring software developer. Built with React, Vite, Tailwind CSS 4, Framer Motion, React Router, Lucide React, and locally bundled Space Grotesk, Inter, and JetBrains Mono fonts. The supplied logo and astronaut illustration are stored in `src/assets/`.

## Run locally

Install Node.js, then run these commands from the project folder:

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite. Check the code or create a production build with:

```powershell
npm run lint
npm run build
```

## Project structure

- `src/components/` contains the reusable navigation, page sections, cards, and shared UI.
- `src/pages/` contains the home page, project-detail route, and custom 404 page.
- `src/data/` holds editable portfolio content, including skills, education, projects, experience, contact details, and learning goals.
- `src/assets/` contains the supplied brand artwork.

## Motion and interactions

- The hero particle canvas responds gently to pointer movement and pauses when the hero is off-screen.
- Section reveals, route transitions, astronaut parallax, skill-icon motion, magnetic calls to action, and project-card tilt use Framer Motion.
- The custom cursor is limited to fine pointers and is disabled for reduced-motion preferences.
- The hero terminal accepts `help`, `about`, `skills`, `projects`, `contact`, and `clear`. It displays portfolio information only; it does not execute shell commands.
- Existing layout, logo artwork, palette, and typography are retained. Motion effects honor `prefers-reduced-motion`.

## Personalize the content

- Update the biography, email, and profile URLs in `src/data/contact.js`.
- Add institution names and verified study details in `src/data/education.js`.
- Edit technology groups and learning status in `src/data/skills.js`.
- Update project status, features, screenshots, repository URLs, and demos in `src/data/projects.js`. Project artwork is explicitly a placeholder until real screenshots are added.
- Add verified work history or personal projects in `src/data/experience.js`.
- Adjust learning goals and milestones in `src/data/roadmap.js`.
- Update page metadata in `index.html` and tune the theme in `src/index.css`.

Coffee e-commerce is marked planned; task management is marked an idea. No employment history, client work, testimonials, institutions, or achievements have been invented.

The contact form performs browser validation, but no backend or email service is configured. It does not send or store submissions; connect a service before using it to receive messages.
