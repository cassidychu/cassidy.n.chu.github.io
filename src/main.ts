import './style.css'

const logoUrl = `${import.meta.env.BASE_URL}cassidy-stamp-logo.png?v=3`

const projects = [
  {
    number: '01',
    title: 'Your project',
    description: 'A short description of what you built, your role, and the difference it made.',
    tags: ['TypeScript', 'React', 'API'],
    details: 'Add the problem, your approach, the result, and what you learned from this project.',
    github: 'https://github.com/cassidychu',
    accent: 'blue',
  },
  {
    number: '02',
    title: 'Another project',
    description: 'A short description of what you built, your role, and the difference it made.',
    tags: ['JavaScript', 'Node.js', 'Database'],
    details: 'Add the problem, your approach, the result, and what you learned from this project.',
    github: 'https://github.com/cassidychu',
    accent: 'pink',
  },
  {
    number: '03',
    title: 'Creative project',
    description: 'A short description of what you built, your role, and the difference it made.',
    tags: ['Design', 'Prototype', 'UX'],
    details: 'Add the problem, your approach, the result, and what you learned from this project.',
    github: 'https://github.com/cassidychu',
    accent: 'lime',
  },
] as const

const experiences = [
  {
    period: 'Present',
    role: 'Role or internship',
    place: 'Company or organization',
    description: 'Add the work you did, tools you used, and the impact of your contributions.',
  },
  {
    period: 'Past',
    role: 'Previous role',
    place: 'Company or organization',
    description: 'Add a memorable accomplishment, project, or responsibility from this experience.',
  },
] as const

const skills = [
  'JavaScript',
  'TypeScript',
  'React',
  'Node.js',
  'Python',
  'Java',
  'HTML & CSS',
  'Git',
  'Figma',
  'Firebase',
  'UI/UX',
  'Databases',
] as const

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <a class="skip-link" href="#main-content">Skip to content</a>
  <main id="main-content">
    <nav class="nav" aria-label="Primary navigation">
      <a class="brand" href="#top" aria-label="Cassidy Chu, back to top">
        <img src="${logoUrl}" alt="" />
      </a>
      <div class="nav-links">
        <a href="#experience">Experience</a>
        <a href="#education">Education</a>
        <a href="#projects">Projects</a>
        <a href="#skills">Skills</a>
        <a href="#about">About</a>
        <a href="https://cassidychu.github.io/Resume.pdf" target="_blank" rel="noreferrer">Resume</a>
        <a class="nav-contact" href="#contact">Let's chat</a>
      </div>
    </nav>

    <section class="hero mahjong-hero" id="top" aria-label="Cassidy Chu introduction">
      <button class="tile-pile" type="button" aria-label="Shuffle the mahjong tiles to reveal Cassidy's introduction">
        <span class="pile-shadow" aria-hidden="true"></span>
        <span class="tile-row tile-row-back" aria-hidden="true">
          <span class="mahjong-tile tile-dragons"><span class="tile-wheel">龜</span></span>
          <span class="mahjong-tile tile-dots"><span class="tile-dots-grid"><i></i><i></i><i></i><i></i><i></i></span></span>
          <span class="mahjong-tile tile-dots"><span class="tile-dots-grid four"><i></i><i></i><i></i><i></i></span></span>
          <span class="mahjong-tile tile-dots"><span class="tile-dots-grid six"><i></i><i></i><i></i><i></i><i></i><i></i></span></span>
          <span class="mahjong-tile tile-dragons"><span class="tile-wheel">春</span></span>
          <span class="mahjong-tile tile-wind"><span class="tile-wind-mark">西</span></span>
        </span>
        <span class="tile-row tile-row-middle" aria-hidden="true">
          <span class="mahjong-tile tile-bamboo"><span class="tile-bamboo-mark"><i></i><i></i><i></i><i></i></span></span>
          <span class="mahjong-tile tile-bamboo"><span class="tile-bamboo-mark tall"><i></i><i></i><i></i><i></i><i></i></span></span>
          <span class="mahjong-tile tile-wind"><span class="tile-wind-mark">東</span></span>
          <span class="mahjong-tile tile-wind"><span class="tile-wind-mark">南</span></span>
          <span class="mahjong-tile tile-dots"><span class="tile-dots-grid six"><i></i><i></i><i></i><i></i><i></i><i></i></span></span>
          <span class="mahjong-tile tile-dragons"><span class="tile-wheel">秋</span></span>
        </span>
        <span class="tile-row tile-row-front" aria-hidden="true">
          <span class="mahjong-tile tile-man"><span class="tile-man-mark"><b>一</b><strong>萬</strong></span></span>
          <span class="mahjong-tile tile-man"><span class="tile-man-mark"><b>二</b><strong>萬</strong></span></span>
          <span class="mahjong-tile tile-man"><span class="tile-man-mark"><b>三</b><strong>萬</strong></span></span>
          <span class="mahjong-tile tile-man"><span class="tile-man-mark"><b>四</b><strong>萬</strong></span></span>
          <span class="mahjong-tile tile-man"><span class="tile-man-mark"><b>五</b><strong>萬</strong></span></span>
          <span class="mahjong-tile tile-man"><span class="tile-man-mark"><b>六</b><strong>萬</strong></span></span>
        </span>
        <span class="tile-pile-note">Shuffle the tiles <span>↘</span></span>
      </button>

      <div class="hero-content" aria-hidden="true">
        <p class="eyebrow"><span></span> Available for opportunities</p>
        <div class="hero-heading">
          <h1>Hi, I'm <em>Cassidy</em>.<br />I build thoughtful digital experiences.</h1>
          <div class="pottery-doodle" aria-label="Whimsical pottery and artist doodles">
            <svg viewBox="0 0 330 280" role="img">
              <path class="doodle-line" d="M47 236c26-17 47-18 76-7 26 11 54 12 75 1 21-10 41-12 65-2"/>
              <path class="doodle-line" d="M132 88c-13 23-24 50-18 78 5 25 27 43 55 43 30 0 52-18 57-43 6-28-6-55-19-78"/>
              <ellipse class="doodle-fill" cx="169" cy="85" rx="38" ry="12"/>
              <ellipse class="doodle-line" cx="169" cy="85" rx="38" ry="12"/>
              <path class="doodle-line" d="M114 166c29 15 83 16 112 0M125 190c27 10 62 11 88 1"/>
              <path class="doodle-line" d="M207 104c15-16 27-26 42-27M243 77l10-5-1 11M125 119c-15-16-26-25-41-27M90 92l-10-5 1 12"/>
              <path class="doodle-fill" d="M58 177c13-15 31-15 44 0-13 15-31 15-44 0Z"/>
              <path class="doodle-line" d="M58 177c13-15 31-15 44 0-13 15-31 15-44 0Z"/>
              <path class="doodle-line" d="M80 161v-16M80 145l-8-6M80 145l8-6"/>
              <path class="doodle-accent" d="M250 132c16 5 25 17 23 31-2 12-13 20-25 18-14-2-22-13-20-26 2-13 10-20 22-23Z"/>
              <path class="doodle-line" d="M247 180c-4 20-1 38 8 53M255 180c7 19 8 35 5 48"/>
              <path class="doodle-line" d="M38 58c9-12 24-11 30 1 7 13-2 27-17 29-15 2-24-10-13-30Z"/>
              <path class="doodle-line" d="M46 58c5 5 10 5 15 0"/>
            </svg>
          </div>
        </div>
        <div class="profile-links" aria-label="Profile links">
          <a href="https://github.com/cassidychu" target="_blank" rel="noreferrer">GitHub <span>↗</span></a>
          <a href="https://www.linkedin.com/in/cassidy-chu-500b8a1b5" target="_blank" rel="noreferrer">LinkedIn <span>↗</span></a>
          <a href="https://cassidychu.github.io/Resume.pdf" target="_blank" rel="noreferrer">Resume <span>↓</span></a>
        </div>
        <div class="hero-summary" aria-label="At a glance">
          <div><strong>SJSU</strong><span>Bachelor of Science</span></div>
          <div><strong>Software</strong><span>Engineering &amp; UI/UX</span></div>
          <div><strong>Portfolio</strong><span>Experience, projects &amp; skills</span></div>
        </div>
        <div class="hero-footer">
          <p>Software engineer focused on creating useful, accessible, and memorable products.</p>
          <a class="circle-link" href="#experience" aria-label="View work experience">
            <span>View work</span>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg>
          </a>
        </div>
      </div>
    </section>

    <section class="experience section-block" id="experience">
      <header class="block-header">
        <p class="section-label">Experience</p>
        <p class="section-number">01 / 04</p>
      </header>
      <div class="timeline">
        ${experiences.map((item) => `
          <article class="timeline-item">
            <p class="timeline-period">${item.period}</p>
            <div>
              <h2>${item.role}</h2>
              <p class="timeline-place">${item.place}</p>
              <p>${item.description}</p>
            </div>
          </article>
        `).join('')}
      </div>
    </section>

    <section class="education section-block" id="education">
      <header class="block-header">
        <p class="section-label">Education</p>
        <p class="section-number">02 / 04</p>
      </header>
      <article class="education-card">
        <div class="education-mark" aria-hidden="true">
          <svg viewBox="0 0 180 150" role="img" aria-label="Graduation cap outline">
            <path d="M14 58 90 20l76 38-76 38Z"/>
            <path d="M42 72v36c28 23 68 23 96 0V72"/>
            <path d="M164 59v43"/>
            <path d="M164 102c0 12-10 19-18 19"/>
            <circle cx="164" cy="123" r="5"/>
            <path d="M90 20v76"/>
          </svg>
        </div>
        <div>
          <p class="timeline-period">Graduated December 2024</p>
          <h2>San Jose State University</h2>
          <p class="timeline-place">Bachelor of Science in Software Engineering</p>
        </div>
      </article>
    </section>

    <section class="work" id="projects">
      <header class="section-header">
        <p>Projects</p>
        <p>03 / 04</p>
      </header>
      <div class="project-grid">
        ${projects.map((project, index) => `
          <button class="polaroid polaroid-${project.accent}" type="button" data-project="${index}" aria-label="Learn more about ${project.title}">
            <span class="polaroid-photo" aria-hidden="true">
              <span class="photo-number">${project.number}</span>
              <span class="photo-art">
                <span class="art-sun"></span>
                <span class="art-hill art-hill-one"></span>
                <span class="art-hill art-hill-two"></span>
                <span class="art-spark art-spark-one">✦</span>
                <span class="art-spark art-spark-two">✦</span>
              </span>
              <span class="photo-arrow">↗</span>
            </span>
            <span class="polaroid-caption">
              <span class="project-title-row">
                <span class="project-title">${project.title}</span>
                <span class="project-count">${project.number}</span>
              </span>
              <span class="polaroid-description">${project.description}</span>
              <span class="project-pills" aria-label="Languages and tools">
                ${project.tags.map((tag) => `<span>${tag}</span>`).join('')}
              </span>
            </span>
          </button>
        `).join('')}
      </div>
    </section>

    <section class="skills section-block" id="skills">
      <header class="block-header">
        <p class="section-label">Skills</p>
        <p class="section-number">04 / 04</p>
      </header>
      <div class="skills-layout">
        <h2>Tools &amp;<br /><em>curiosities.</em></h2>
        <div class="skill-cloud">
          ${skills.map((skill, index) => `<span class="skill-${index % 4}">${skill}</span>`).join('')}
        </div>
      </div>
    </section>

    <section class="about-notes section-block" id="about">
      <header class="block-header">
        <p class="section-label">About me</p>
        <p class="section-number">A few more things</p>
      </header>
      <div class="pottery-studio" aria-label="Interactive pottery wheel and shelf">
        <div class="studio-wheel" aria-label="Pottery wheel">
          <span class="wheel-kneading" aria-hidden="true"></span>
          <span class="wheel-clay" aria-hidden="true"></span>
          <span class="wheel-hands" aria-hidden="true">
            <svg viewBox="0 0 220 130" role="img">
              <path d="M12 88c24-28 43-44 67-55 12-6 22 10 12 20l-25 30c-9 11-32 28-54 20Z" fill="#e9ae91"/>
              <path d="M208 88c-24-28-43-44-67-55-12-6-22 10-12 20l25 30c9 11 32 28 54 20Z" fill="#e9ae91"/>
              <path d="M65 65c12 5 22 14 31 24M155 65c-12 5-22 14-31 24" fill="none" stroke="#c98b70" stroke-width="4" stroke-linecap="round"/>
              <path d="M48 51c14 2 26 9 36 20M172 51c-14 2-26 9-36 20" fill="none" stroke="#f4cab5" stroke-width="5" stroke-linecap="round"/>
            </svg>
          </span>
          <span class="wheel-piece wheel-piece-vase" aria-hidden="true">
          </span>
        </div>
        <button class="make-pottery" type="button">
          Create a new piece <span aria-hidden="true">↻</span>
        </button>
        <div class="pottery-progress" aria-live="polite">
          <span id="pottery-count">0</span> / 5 pieces made
        </div>
        <div class="pottery-shelf" aria-label="Finished pottery and fun facts">
          <div class="shelf-board" aria-hidden="true"></div>
          <div class="shelf-piece" data-piece="0" aria-hidden="true"></div>
          <div class="shelf-piece" data-piece="1" aria-hidden="true"></div>
          <div class="shelf-piece" data-piece="2" aria-hidden="true"></div>
          <div class="shelf-piece" data-piece="3" aria-hidden="true"></div>
          <div class="shelf-piece" data-piece="4" aria-hidden="true"></div>
        </div>
        <p class="pottery-fact" id="pottery-fact">Five little pieces. Five things about Cassidy.</p>
      </div>
    </section>

    <section class="contact" id="contact">
      <div class="contact-heading">
        <p class="section-label">Get in touch</p>
        <h2>Let's make<br /><em>something good.</em></h2>
      </div>
      <form class="contact-form" id="contact-form">
        <label>
          <span>Your email</span>
          <input type="email" name="email" autocomplete="email" placeholder="you@example.com" required />
        </label>
        <label>
          <span>Topic</span>
          <input type="text" name="topic" placeholder="What would you like to talk about?" required />
        </label>
        <label>
          <span>Message</span>
          <textarea name="message" rows="5" placeholder="Tell me a little more..." required></textarea>
        </label>
        <button type="submit">Send email <span aria-hidden="true">↗</span></button>
      </form>
    </section>
  </main>

  <dialog class="project-dialog" id="project-dialog" aria-labelledby="project-dialog-title">
    <button class="dialog-close" type="button" aria-label="Close project details">×</button>
    <p class="dialog-number" id="project-dialog-number"></p>
    <h2 id="project-dialog-title"></h2>
    <p id="project-dialog-description"></p>
    <p id="project-dialog-details"></p>
    <div class="dialog-pills" id="project-dialog-pills"></div>
    <a class="dialog-github" id="project-dialog-github" href="https://github.com/cassidychu" target="_blank" rel="noreferrer">
      View on GitHub <span aria-hidden="true">↗</span>
    </a>
  </dialog>

  <footer>
    <p>© ${new Date().getFullYear()} Cassidy Chu</p>
    <div>
      <a href="https://github.com/" target="_blank" rel="noreferrer">GitHub</a>
      <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn</a>
    </div>
  </footer>
`

const mahjongHero = document.querySelector<HTMLElement>('.mahjong-hero')!
const tilePile = document.querySelector<HTMLButtonElement>('.tile-pile')!
const heroContent = document.querySelector<HTMLElement>('.hero-content')!

const revealMahjongHero = () => {
  mahjongHero.classList.add('is-shuffled')
  heroContent.setAttribute('aria-hidden', 'false')
  tilePile.setAttribute('aria-expanded', 'true')
  window.setTimeout(() => tilePile.setAttribute('aria-hidden', 'true'), 950)
}

tilePile.setAttribute('aria-expanded', 'false')
tilePile.addEventListener('click', revealMahjongHero)

heroContent.setAttribute('aria-hidden', 'false')

const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.nav-links a[href^="#"]'))
const observedSections = ['experience', 'education', 'projects', 'skills', 'about', 'contact']
  .map((id) => document.querySelector<HTMLElement>(`#${id}`))
  .filter((section): section is HTMLElement => Boolean(section))

const navObserver = new IntersectionObserver((entries) => {
  const visible = entries
    .filter((entry) => entry.isIntersecting)
    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
  if (!visible) return
  navLinks.forEach((link) => {
    link.classList.toggle('is-active', link.getAttribute('href') === `#${visible.target.id}`)
  })
}, { rootMargin: '-20% 0px -55% 0px', threshold: [0.05, 0.25, 0.5] })

observedSections.forEach((section) => navObserver.observe(section))

const dialog = document.querySelector<HTMLDialogElement>('#project-dialog')!
const dialogNumber = document.querySelector<HTMLParagraphElement>('#project-dialog-number')!
const dialogTitle = document.querySelector<HTMLHeadingElement>('#project-dialog-title')!
const dialogDescription = document.querySelector<HTMLParagraphElement>('#project-dialog-description')!
const dialogDetails = document.querySelector<HTMLParagraphElement>('#project-dialog-details')!
const dialogPills = document.querySelector<HTMLDivElement>('#project-dialog-pills')!
const dialogGithub = document.querySelector<HTMLAnchorElement>('#project-dialog-github')!

document.querySelectorAll<HTMLButtonElement>('.polaroid').forEach((card) => {
  card.addEventListener('click', () => {
    const project = projects[Number(card.dataset.project)]
    dialogNumber.textContent = `Project ${project.number}`
    dialogTitle.textContent = project.title
    dialogDescription.textContent = project.description
    dialogDetails.textContent = project.details
    dialogPills.innerHTML = project.tags.map((tag) => `<span>${tag}</span>`).join('')
    dialogGithub.href = project.github
    dialog.showModal()
  })
})

dialog.querySelector<HTMLButtonElement>('.dialog-close')!.addEventListener('click', () => dialog.close())
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close()
})

const potteryPieces = [
  { name: 'vase', color: 'terra', fact: 'I make pottery for fun. Clay, messy hands, and a little happy experimentation.' },
  { name: 'mug', color: 'sage', fact: 'I love the outdoors — camping, hiking, snowboarding, and long weekend escapes.' },
  { name: 'bowl', color: 'sand', fact: 'I enjoy making things by hand: painting, baking, and playful creative projects.' },
  { name: 'plate', color: 'blue', fact: 'Fishing, games, and neighborhood walks are a few of my favorite little joys.' },
  { name: 'vase', color: 'rose', fact: 'I approach life and work as a curious, thoughtful, and team-minded person.' },
] as const

let potteryIndex = 0
const potteryStudio = document.querySelector<HTMLElement>('.pottery-studio')!
const potteryButton = document.querySelector<HTMLButtonElement>('.make-pottery')!
const potteryCount = document.querySelector<HTMLSpanElement>('#pottery-count')!
const potteryFact = document.querySelector<HTMLParagraphElement>('#pottery-fact')!
const shelfPieces = document.querySelectorAll<HTMLElement>('.shelf-piece')
const wheelPiece = document.querySelector<HTMLElement>('.wheel-piece')!

const potterySvg = (name: 'vase' | 'mug' | 'bowl' | 'plate', color: string) => {
  const palette: Record<string, { light: string; mid: string; dark: string }> = {
    terra: { light: '#e6b19a', mid: '#c58e7e', dark: '#9d6d61' },
    sage: { light: '#cbd5c1', mid: '#94a88f', dark: '#6f866c' },
    sand: { light: '#f1ddb8', mid: '#d9bc91', dark: '#b58e63' },
    blue: { light: '#cfe0df', mid: '#96b8b7', dark: '#668a89' },
    rose: { light: '#edcbc4', mid: '#d69e95', dark: '#b27870' },
  }
  const glaze = palette[color]
  if (name === 'mug') {
    return `<svg viewBox="0 0 180 170" role="img" aria-label="Handmade ceramic mug">
      <defs><linearGradient id="glazeMug" x1="0" x2="1"><stop stop-color="${glaze.light}"/><stop offset=".5" stop-color="${glaze.mid}"/><stop offset="1" stop-color="${glaze.dark}"/></linearGradient></defs>
      <ellipse cx="82" cy="145" rx="62" ry="10" fill="#6d5a45" opacity=".18"/>
      <path d="M35 46h94l-8 86c-2 18-76 18-78 0Z" fill="url(#glazeMug)" stroke="#4a4a3d" stroke-width="4"/>
      <ellipse cx="82" cy="46" rx="47" ry="11" fill="#dfe4d3" stroke="#4a4a3d" stroke-width="4"/>
      <ellipse cx="82" cy="46" rx="38" ry="7" fill="#5f6d61"/>
      <path d="M128 67c35-3 36 54 2 62" fill="none" stroke="#4a4a3d" stroke-width="10"/>
      <path d="M128 76c22-1 23 35 5 42" fill="none" stroke="#c8d1bd" stroke-width="5"/>
      <path d="M48 64c13 48 7 60 12 70M109 63c-9 47-5 61-10 71" fill="none" stroke="#edf0df" stroke-width="3" opacity=".65"/>
    </svg>`
  }
  if (name === 'bowl') {
    return `<svg viewBox="0 0 180 170" role="img" aria-label="Handmade ceramic bowl">
      <defs><radialGradient id="glazeBowl"><stop stop-color="${glaze.light}"/><stop offset=".65" stop-color="${glaze.mid}"/><stop offset="1" stop-color="${glaze.dark}"/></radialGradient></defs>
      <ellipse cx="90" cy="148" rx="68" ry="10" fill="#6d5a45" opacity=".18"/>
      <path d="M24 58c8 62 27 84 66 84s58-22 66-84Z" fill="url(#glazeBowl)" stroke="#5a4b3a" stroke-width="4"/>
      <ellipse cx="90" cy="58" rx="66" ry="18" fill="#7a6047" stroke="#5a4b3a" stroke-width="4"/>
      <ellipse cx="90" cy="58" rx="52" ry="11" fill="#c5a77c"/>
      <path d="M43 92c25 28 69 28 94 0" fill="none" stroke="#eed7ac" stroke-width="5" opacity=".8"/>
    </svg>`
  }
  if (name === 'plate') {
    return `<svg viewBox="0 0 180 170" role="img" aria-label="Handmade ceramic plate">
      <defs><radialGradient id="glazePlate"><stop stop-color="${glaze.light}"/><stop offset=".7" stop-color="${glaze.mid}"/><stop offset="1" stop-color="${glaze.dark}"/></radialGradient></defs>
      <ellipse cx="90" cy="145" rx="67" ry="9" fill="#6d5a45" opacity=".16"/>
      <ellipse cx="90" cy="88" rx="78" ry="49" fill="url(#glazePlate)" stroke="#5a4b3a" stroke-width="4"/>
      <ellipse cx="90" cy="88" rx="55" ry="31" fill="#fff9eb" stroke="#b89d78" stroke-width="3"/>
      <ellipse cx="90" cy="88" rx="38" ry="18" fill="#d9aa83" opacity=".55"/>
      <circle cx="61" cy="74" r="4" fill="#718d7b"/><circle cx="119" cy="94" r="5" fill="#718d7b"/><circle cx="91" cy="104" r="3" fill="#718d7b"/>
    </svg>`
  }
  return `<svg viewBox="0 0 180 170" role="img" aria-label="Handmade ceramic vase">
    <defs><linearGradient id="glazeVase" x1=".2" x2=".8"><stop stop-color="${glaze.light}"/><stop offset=".45" stop-color="${glaze.mid}"/><stop offset="1" stop-color="${glaze.dark}"/></linearGradient></defs>
    <ellipse cx="90" cy="150" rx="58" ry="9" fill="#6d5a45" opacity=".16"/>
    <path d="M68 18h44l-5 27c18 14 29 32 25 58-5 35-24 49-42 49S53 137 48 103c-4-26 7-44 25-58Z" fill="url(#glazeVase)" stroke="#5a4b3a" stroke-width="4"/>
    <ellipse cx="90" cy="18" rx="22" ry="7" fill="#7d5d50" stroke="#5a4b3a" stroke-width="4"/>
    <ellipse cx="90" cy="18" rx="14" ry="4" fill="#4e4038"/>
    <path d="M62 89c18 20 38 21 56 0M55 121c23 19 47 18 70-2" fill="none" stroke="#edc4b5" stroke-width="4" opacity=".78"/>
  </svg>`
}

potteryButton.addEventListener('click', () => {
  if (potteryIndex >= potteryPieces.length) return

  const pieceIndex = potteryIndex
  potteryStudio.classList.remove('is-making')
  void potteryStudio.offsetWidth
  potteryStudio.classList.add('is-making')
  potteryStudio.dataset.piece = potteryPieces[pieceIndex].name
  wheelPiece.innerHTML = potterySvg(potteryPieces[pieceIndex].name, potteryPieces[pieceIndex].color)

  window.setTimeout(() => {
    const shelfPiece = shelfPieces[pieceIndex]
    shelfPiece.className = `shelf-piece is-made piece-${potteryPieces[pieceIndex].name}`
    shelfPiece.innerHTML = `
      ${potterySvg(potteryPieces[pieceIndex].name, potteryPieces[pieceIndex].color)}
      <button class="shelf-fact-toggle" type="button" aria-expanded="false">
        <span>Piece ${pieceIndex + 1}</span>
        <span aria-hidden="true">＋</span>
      </button>
      <span class="shelf-fact-text">${potteryPieces[pieceIndex].fact}</span>
    `
    shelfPiece.setAttribute('aria-hidden', 'false')
    shelfPiece.querySelector<HTMLButtonElement>('.shelf-fact-toggle')!.addEventListener('click', (event) => {
      event.stopPropagation()
      const button = event.currentTarget as HTMLButtonElement
      const isOpen = button.getAttribute('aria-expanded') === 'true'
      button.setAttribute('aria-expanded', String(!isOpen))
      shelfPiece.classList.toggle('fact-open', !isOpen)
      potteryFact.textContent = isOpen
        ? 'Five little pieces. Five things about Cassidy.'
        : potteryPieces[pieceIndex].fact
    })
    potteryCount.textContent = String(potteryIndex + 1)
    potteryFact.textContent = potteryPieces[potteryIndex].fact
    potteryStudio.classList.remove('is-making')

    if (potteryIndex === potteryPieces.length - 1) {
      potteryButton.disabled = true
      potteryButton.innerHTML = 'Shelf complete <span aria-hidden="true">✓</span>'
    }

    potteryIndex += 1
  }, 1050)
})

document.querySelector<HTMLFormElement>('#contact-form')!.addEventListener('submit', (event) => {
  event.preventDefault()
  const form = event.currentTarget as HTMLFormElement
  const formData = new FormData(form)
  const email = String(formData.get('email') ?? '')
  const topic = String(formData.get('topic') ?? '')
  const message = String(formData.get('message') ?? '')
  const body = `From: ${email}\n\n${message}`
  const mailto = `mailto:cassidy.n.chu@gmail.com?subject=${encodeURIComponent(topic)}&body=${encodeURIComponent(body)}`
  window.location.href = mailto
})
