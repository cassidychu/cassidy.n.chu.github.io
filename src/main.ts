import './style.css'

const projects = [
  {
    number: '01',
    title: 'Project name',
    description: 'A focused project description goes here. Tell visitors what you built, why it mattered, and the impact.',
    tags: ['TypeScript', 'React', 'API'],
  },
  {
    number: '02',
    title: 'Project name',
    description: 'A focused project description goes here. Tell visitors what you built, why it mattered, and the impact.',
    tags: ['JavaScript', 'Node.js', 'Database'],
  },
  {
    number: '03',
    title: 'Project name',
    description: 'A focused project description goes here. Tell visitors what you built, why it mattered, and the impact.',
    tags: ['Design', 'Prototype', 'UX'],
  },
] as const

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <main>
    <nav class="nav" aria-label="Primary navigation">
      <a class="brand" href="#top" aria-label="Cassidy Chu, back to top">CC<span>.</span></a>
      <div class="nav-links">
        <a href="#work">Work</a>
        <a href="#about">About</a>
        <a class="nav-contact" href="mailto:hello@example.com">Let's talk</a>
      </div>
    </nav>

    <section class="hero" id="top">
      <p class="eyebrow"><span></span> Available for opportunities</p>
      <h1>Hi, I'm <em>Cassidy</em>.<br />I build thoughtful digital experiences.</h1>
      <div class="hero-footer">
        <p>Software engineer focused on creating useful, accessible, and memorable products.</p>
        <a class="circle-link" href="#work" aria-label="View selected work">
          <span>View work</span>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg>
        </a>
      </div>
    </section>

    <section class="work" id="work">
      <header class="section-header">
        <p>Selected work</p>
        <p>2024 — 2026</p>
      </header>
      <div class="project-list">
        ${projects.map((project) => `
          <article class="project">
            <div class="project-number">${project.number}</div>
            <div class="project-content">
              <h2>${project.title}</h2>
              <p>${project.description}</p>
              <ul aria-label="Technologies">
                ${project.tags.map((tag) => `<li>${tag}</li>`).join('')}
              </ul>
            </div>
            <div class="project-arrow" aria-hidden="true">↗</div>
          </article>
        `).join('')}
      </div>
    </section>

    <section class="about" id="about">
      <p class="section-label">About me</p>
      <div class="about-copy">
        <h2>Curious by nature.<br />Intentional by design.</h2>
        <p>I’m a software engineer who enjoys solving real problems through clean code and considerate design. This is a starting point — your story, skills, and experience can be added here.</p>
        <a href="mailto:hello@example.com">Say hello <span>↗</span></a>
      </div>
    </section>
  </main>

  <footer>
    <p>© ${new Date().getFullYear()} Cassidy Chu</p>
    <div>
      <a href="https://github.com/" target="_blank" rel="noreferrer">GitHub</a>
      <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn</a>
    </div>
  </footer>
`
