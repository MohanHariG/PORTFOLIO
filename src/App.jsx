import React, { useEffect, useState } from 'react';

const profile = {
  name: 'Mohan Hari G',
  email: 'gmohanhari4@gmail.com',
  github: 'https://github.com/MohanHariG',
  linkedin: 'https://www.linkedin.com/in/mohanharig/',
};

const projects = [
  {
    number: '01', title: 'MEAN CRUD — AWS & DevOps Deployment',
    description: 'Containerized a MEAN application with Docker and Docker Compose, deployed it on an Ubuntu EC2 instance, and configured Nginx as a reverse proxy. The workflow also uses Docker Hub and GitHub Actions.',
    stack: ['AWS EC2', 'Docker', 'Nginx', 'GitHub Actions'],
    href: 'https://github.com/MohanHariG/mean-crud-devops-task',
    symbol: '⌘',
  },
  {
    number: '02', title: 'Historic Temple Identification',
    description: 'An image-based application that identifies Indian temples and presents information about their history and architecture, combining a web interface with a machine-learning workflow.',
    stack: ['Python', 'Flask', 'Computer Vision', 'Machine Learning'],
    href: 'https://github.com/MohanHariG/Historic-Temple-Identification',
    symbol: '◈',
  },
  {
    number: '03', title: 'Sign Language System Controller',
    description: 'A computer-vision project that recognizes hand gestures from a camera feed and maps them to text or computer-control actions using a trained model.',
    stack: ['Python', 'OpenCV', 'KNN', 'Machine Learning'],
    href: 'https://github.com/MohanHariG/Sign-Language-System-Controller',
    symbol: '⌁',
  },
  {
    number: '04', title: 'F1 Lap Time Predictions',
    description: 'A machine-learning project using Formula 1 data from FastF1 and a Linear Regression model to estimate qualifying lap times.',
    stack: ['Python', 'FastF1', 'Pandas', 'Linear Regression'],
    href: 'https://github.com/MohanHariG/F1-Lap-Predictions-Japanese-GP-2025',
    symbol: '↗',
  },
];

const certifications = [
  { title: 'AWS Educate Getting Started with Compute', issuer: 'Amazon Web Services', date: 'Nov 2025', type: 'AWS Training Badge', code: '76b66ec9-1bbd-4db2-a6c7-f1e43a7eaa2a', accent: 'orange' },
  { title: 'AWS Educate Getting Started with Storage', issuer: 'Amazon Web Services', date: 'Oct 2025', type: 'AWS Training Badge', code: '215223e9-e8ec-46f1-ae95-7b969027b6ec', accent: 'orange' },
  { title: '5-Day AI Agents Intensive Course with Google', issuer: 'Kaggle', date: 'Dec 2025', type: 'Course Completion', accent: 'blue' },
  { title: 'Google AI Essentials', issuer: 'Coursera · Google', date: 'Sep 2025', type: 'Professional Certificate', code: 'X9OL8OFE2VYK', accent: 'blue' },
  { title: 'Python (Basic)', issuer: 'HackerRank', date: 'Oct 2024', type: 'Skills Certification', code: '9EE6E935D003', accent: 'green' },
  { title: 'SQL Bootcamp', issuer: 'LetsUpgrade', date: 'Aug 2024', type: 'Course Completion', code: 'LUESQLAUG124598', accent: 'blue' },
  { title: 'Data Science', issuer: 'Corizo Edutech', date: 'Oct 2024', type: 'Internship Training', code: 'Wipro Dice ID-CRZ79677', accent: 'green' },
  { title: 'Machine Learning', issuer: 'Internshala Trainings', date: 'Nov 2023', type: 'Training Completion', accent: 'green' },
  { title: 'English Certificate', issuer: 'EF SET', date: 'Dec 2025', type: 'Language Certificate', code: 'PP6hpm', accent: 'blue' },
];

const skillGroups = [
  { title: 'Cloud & Infrastructure', icon: '☁', skills: ['AWS EC2', 'IAM', 'S3', 'VPC fundamentals', 'CloudWatch', 'NAT Gateway'] },
  { title: 'DevOps & Delivery', icon: '⟳', skills: ['Docker', 'Docker Compose', 'GitHub Actions', 'CI/CD fundamentals', 'Docker Hub', 'Nginx'] },
  { title: 'Systems & Networking', icon: '⌘', skills: ['Linux / Ubuntu', 'SSH', 'TCP/IP basics', 'DNS', 'Reverse Proxy'] },
  { title: 'Programming', icon: '</>', skills: ['Python', 'Bash basics', 'JavaScript', 'HTML', 'CSS'] },
  { title: 'Application & Data', icon: '▤', skills: ['Flask', 'React', 'MongoDB', 'MySQL', 'REST APIs'] },
  { title: 'AI & Machine Learning', icon: '✳', skills: ['OpenCV', 'Scikit-learn', 'TensorFlow', 'LLMs', 'Prompt Engineering'] },
];

function CloudBackdrop() {
  return <div className="cloud-backdrop" aria-hidden="true">
    <div className="aurora aurora-one" /><div className="aurora aurora-two" />
    <svg className="network-lines" viewBox="0 0 1200 760" preserveAspectRatio="xMidYMid slice">
      <defs><linearGradient id="lineGlow"><stop stopColor="#4ee5df" stopOpacity="0"/><stop offset=".5" stopColor="#4ee5df" stopOpacity=".5"/><stop offset="1" stopColor="#7baeff" stopOpacity="0"/></linearGradient></defs>
      <g fill="none" stroke="url(#lineGlow)" strokeWidth="1">
        <path d="M80 150 270 90 420 210 610 130 780 240 1010 120 1160 220"/>
        <path d="M40 410 230 300 430 420 620 330 820 450 1030 350 1190 470"/>
        <path d="M160 650 330 530 520 650 720 540 900 660 1100 550"/>
        <path d="M270 90 230 300 330 530M610 130 620 330 520 650M1010 120 1030 350 1100 550"/>
      </g>
      <g fill="#6de8df">
        {[ [80,150],[270,90],[420,210],[610,130],[780,240],[1010,120],[1160,220],[40,410],[230,300],[430,420],[620,330],[820,450],[1030,350],[1190,470],[160,650],[330,530],[520,650],[720,540],[900,660],[1100,550] ].map(([x,y],i)=><circle key={i} cx={x} cy={y} r={i%3===0?3:1.8} opacity=".62"/>)}
      </g>
    </svg>
    <div className="cloud-outline cloud-a">☁</div><div className="cloud-outline cloud-b">☁</div>
  </div>;
}

function SectionTitle({ eyebrow, title, copy }) {
  return <div className="section-heading"><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>{copy && <p>{copy}</p>}</div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const filters = ['All', 'AWS', 'AI & Data', 'Programming'];
  const visibleCerts = certifications.filter(cert => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'AWS') return cert.issuer.includes('Amazon Web Services');
    if (activeFilter === 'AI & Data') return /AI|Data Science|Machine Learning/i.test(cert.title);
    return /Python|SQL|English/i.test(cert.title);
  });

  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    nodes.forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return <>
    <CloudBackdrop />
    <header className="site-header">
      <nav className="container nav-wrap">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">M<span>H</span></span><span>MOHAN HARI <b>/ CLOUD</b></span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>{menuOpen ? '×' : '☰'}</button>
        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {['About', 'Skills', 'Projects', 'Certifications', 'Journey'].map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Contact <span>↗</span></a>
        </div>
      </nav>
    </header>

    <main id="home">
      <section className="hero container">
        <div className="hero-content">
          <div className="availability"><i /> OPEN TO ENTRY-LEVEL CLOUD OPPORTUNITIES</div>
          <p className="hero-kicker">CLOUD ENGINEERING <span>•</span> AWS <span>•</span> DEVOPS</p>
          <h1>Building what's<br/>next in the <em>cloud.</em></h1>
          <p className="hero-lead">Hi, I'm <strong>Mohan Hari G</strong> — an aspiring Cloud Engineer who enjoys turning ideas into deployed, working applications.</p>
          <p className="hero-description">I’m developing hands-on skills in AWS, Linux, containerization and automation. I learn by building projects, troubleshooting deployments and understanding the infrastructure behind applications.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore projects <span>↗</span></a>
            <a className="button button-secondary" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn profile <span>↗</span></a>
          </div>
          <div className="hero-foot"><span>⌖ India</span><span className="foot-line" /><span>Information Science & Engineering</span></div>
        </div>
        <div className="hero-visual">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="cloud-core"><div className="cloud-symbol">☁</div><span>CLOUD / COMPUTE</span><strong>BUILD · DEPLOY · SCALE</strong></div>
          <div className="float-card float-aws"><b className="aws-icon">aws</b><span>AWS</span><small>Cloud platform</small></div>
          <div className="float-card float-docker"><b>▧</b><span>DOCKER</span><small>Containers</small></div>
          <div className="float-card float-linux"><b>⌘</b><span>LINUX</span><small>Infrastructure</small></div>
          <div className="visual-caption"><span className="pulse-dot" /> LEARNING THROUGH HANDS-ON BUILDS</div>
        </div>
      </section>

      <section className="stats-strip container reveal">
        <div><strong>4+</strong><span>Featured projects</span></div><div><strong>2</strong><span>AWS Educate badges</span></div><div><strong>9</strong><span>Credentials & courses</span></div><div><strong>2025</strong><span>Engineering graduate</span></div>
      </section>

      <section className="section container" id="about">
        <SectionTitle eyebrow="01 / ABOUT ME" title="Curious by nature. Practical by approach." copy="I’m interested in how cloud infrastructure, applications and automation work together."/>
        <div className="about-grid reveal">
          <div className="about-copy glass-card">
            <p className="lead-paragraph">I'm an Information Science and Engineering graduate focused on starting my career in cloud engineering.</p>
            <p>My practical experience includes deploying a containerized MEAN application on AWS EC2, working with Ubuntu, Docker and Nginx, and using GitHub Actions in a deployment workflow. Alongside cloud and DevOps, I have worked on Python, web development and machine-learning projects.</p>
            <p>I’m looking for an entry-level opportunity where I can contribute, learn from experienced engineers and grow into a dependable cloud professional.</p>
            <a className="text-link" href={profile.github} target="_blank" rel="noreferrer">Explore my GitHub <span>↗</span></a>
          </div>
          <div className="about-side">
            <div className="mini-card"><span className="mini-icon">⌂</span><div><b>Education</b><small>B.E. Information Science & Engineering</small><small>MVJ College of Engineering · VTU</small></div></div>
            <div className="mini-card"><span className="mini-icon">⌘</span><div><b>Professional experience</b><small>Associate Prompt Engineer</small><small>Spectrum Consultants · Client: NVIDIA</small></div></div>
            <div className="mini-card"><span className="mini-icon">◎</span><div><b>Career focus</b><small>AWS Cloud · Cloud Support · DevOps</small><small>Entry-level opportunities</small></div></div>
          </div>
        </div>
      </section>

      <section className="section container" id="skills">
        <SectionTitle eyebrow="02 / TECH STACK" title="Tools in my toolkit." copy="Technologies I've used in projects or am actively strengthening through hands-on practice."/>
        <div className="skills-grid reveal">
          {skillGroups.map(group => <article className="skill-card" key={group.title}><div className="skill-card-head"><span>{group.icon}</span><h3>{group.title}</h3></div><div className="skill-tags">{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div></article>)}
        </div>
      </section>

      <section className="section container" id="projects">
        <SectionTitle eyebrow="03 / SELECTED WORK" title="Projects, not just promises." copy="A selection of application, machine-learning and cloud deployment work. Each card links to its source repository."/>
        <div className="projects-grid reveal">
          {projects.map(project => <article className="project-card" key={project.number}>
            <div className="project-card-top"><span className="project-number">PROJECT / {project.number}</span><span className="project-symbol">{project.symbol}</span></div>
            <h3>{project.title}</h3><p>{project.description}</p>
            <div className="project-tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
            <a className="project-link" href={project.href} target="_blank" rel="noreferrer">VIEW SOURCE <span>↗</span></a>
          </article>)}
        </div>
      </section>

      <section className="section container" id="certifications">
        <SectionTitle eyebrow="04 / LEARNING & CREDENTIALS" title="Certifications & badges." copy="Credentials and training listed on my LinkedIn profile. AWS Educate items are training badges, not professional AWS certifications."/>
        <div className="cert-toolbar reveal">
          <div className="filter-row">{filters.map(filter => <button key={filter} className={activeFilter === filter ? 'filter active' : 'filter'} onClick={() => setActiveFilter(filter)}>{filter}</button>)}</div>
          <a className="text-link" href={profile.linkedin} target="_blank" rel="noreferrer">View LinkedIn credentials ↗</a>
        </div>
        <div className="cert-grid">
          {visibleCerts.map((cert, i) => <article className="cert-card reveal" key={cert.title}>
            <div className={`cert-emblem ${cert.accent}`}>{cert.issuer.includes('Amazon') ? 'aws' : cert.issuer.includes('Google') || cert.issuer.includes('Kaggle') || cert.issuer.includes('Coursera') ? 'G' : cert.issuer.includes('HackerRank') ? 'H' : '✳'}</div>
            <div className="cert-info"><span className="cert-type">{cert.type}</span><h3>{cert.title}</h3><p>{cert.issuer}</p><div className="cert-date">{cert.date}</div>{cert.code && <small className="credential-id">ID: {cert.code}</small>}</div>
            <span className="cert-index">{String(i + 1).padStart(2, '0')}</span>
          </article>)}
        </div>
        <p className="cert-note">Credential verification links were not exposed in the public LinkedIn preview, so the cards link to the profile rather than inventing individual verification URLs.</p>
      </section>

      <section className="section container" id="journey">
        <SectionTitle eyebrow="05 / EXPERIENCE & EDUCATION" title="The path so far." copy="My professional and academic foundation."/>
        <div className="journey-grid reveal">
          <article className="journey-card"><span className="journey-date">7 MONTHS</span><div className="journey-marker">01</div><div><h3>Associate Prompt Engineer</h3><p className="journey-org">Spectrum Consultants · Client: NVIDIA</p><p>Worked on an LLM-focused project, gaining practical experience with prompt workflows, structured instructions and AI-assisted tasks.</p></div></article>
          <article className="journey-card"><span className="journey-date">2021 — 2025</span><div className="journey-marker">02</div><div><h3>B.E. — Information Science & Engineering</h3><p className="journey-org">MVJ College of Engineering · VTU, Bengaluru</p><p>Built a foundation in programming, databases, software engineering and computing concepts.</p></div></article>
        </div>
        <div className="award-card reveal"><span className="award-icon">✦</span><div><span className="eyebrow">RECOGNITION · VERTECHX 12.0</span><h3>Second Prize — Auto-Py Quest</h3><p>National-level fest recognition for Python automation problem-solving.</p></div></div>
      </section>

      <section className="contact-section container" id="contact">
        <div className="contact-panel reveal"><div className="contact-orb">☁</div><div className="contact-content"><span className="eyebrow">06 / LET'S CONNECT</span><h2>Ready for the next<br/><em>cloud challenge.</em></h2><p>Interested in entry-level Cloud Engineer, AWS Cloud Support and DevOps opportunities. Let's connect.</p><div className="contact-actions"><a className="button button-primary" href={`mailto:${profile.email}`}>Send an email ↗</a><a className="button button-secondary" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a className="button button-secondary" href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a></div></div></div>
      </section>
    </main>
    <footer className="container footer"><span>© {new Date().getFullYear()} Mohan Hari G</span><span>Designed & built with React · Hosted on GitHub Pages</span><a href="#home">BACK TO TOP ↑</a></footer>
  </>;
}

export default App;