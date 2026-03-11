import { useEffect } from "react";
import "./portfolio.css";
import { initPortfolio } from "./portfolio.js";

export default function App() {
  useEffect(() => {
    initPortfolio();
  }, []);

  return (
    <>
      {/* Fixed tech background canvas */}
      <canvas id="bg-canvas"></canvas>

      <header id="header">
        <a href="#main" className="logo">LA<span>MA</span></a>
        <nav id="nav">
          <a href="#main">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#tools">Tools</a>
          <a href="#projects">Projects</a>
          <a href="#certificates">Certificates</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="hamburger" id="hamburger">
          <span></span><span></span><span></span>
        </div>
      </header>

      {/* ══ HERO ══ */}
      <section id="main" className="dark-section">
        <div className="hero-content">
          <div className="hero-tag" data-anim="fade-up">
            <span className="dot"></span> Available for opportunities
          </div>
          <h1 data-anim="fade-up" data-delay="80">
            <span className="hi">Hi, I'm</span>
            <span className="name">Lama</span>
            <span className="role" id="typewriter"></span>
            <span className="cursor"></span>
          </h1>
          <p className="hero-desc" data-anim="fade-up" data-delay="160">
            I design and build reliable software solutions with a focus on clean code, usability, and continuous learning.
          </p>
          <div className="hero-actions" data-anim="fade-up" data-delay="240">
            <a href="#projects" className="btn btn-primary">
              <i className="fa-solid fa-eye"></i> View My Work
            </a>
            <a href="your-cv.pdf" download="Lama_Suliman_CV.pdf" className="btn btn-download">
              <i className="fa-solid fa-download"></i> Download CV
            </a>
            <a href="#contact" className="btn btn-outline">
              <i className="fa-solid fa-paper-plane"></i> Contact Me
            </a>
          </div>
          <div className="hero-socials" data-anim="fade-up" data-delay="320">
            <a href="https://github.com/lamasuli" target="_blank" rel="noreferrer">
              <i className="fa-brands fa-github"></i>
            </a>
            <a href="https://www.linkedin.com/in/lama-al-shehri-25b3b43a6" target="_blank" rel="noreferrer">
              <i className="fa-brands fa-linkedin"></i>
            </a>
          </div>
        </div>
      </section>

      {/* ══ ABOUT ══ */}
      <section id="about" className="mid-section">
        <span className="section-eyebrow" data-anim="fade-up">Who I Am</span>
        <h2 className="section-title" data-anim="fade-up" data-delay="80">About <span>Me</span></h2>
        <div className="about-grid">
          <div className="about-text">
            <p data-anim="fade-right" data-delay="0">
              <strong>I'm a Software Engineering student</strong> with a strong interest in building practical, well-structured, and user-focused applications.
            </p>
            <p data-anim="fade-right" data-delay="80">
              My experience includes web and mobile development, UI/UX design, and data visualization. I enjoy transforming ideas into real products while following modern development practices.
            </p>
            <p data-anim="fade-right" data-delay="160">
              I'm continuously improving my skills, exploring new technologies, and working on projects that strengthen both my technical and problem-solving abilities.
            </p>
            <div className="about-stats">
              <div className="stat-box" data-anim="scale-up" data-delay="0">
                <div className="stat-val">4.5/5</div><div className="stat-lbl">GPA</div>
              </div>
              <div className="stat-box" data-anim="scale-up" data-delay="80">
                <div className="stat-val">2027</div><div className="stat-lbl">Graduation</div>
              </div>
              <div className="stat-box" data-anim="scale-up" data-delay="160">
                <div className="stat-val">4+</div><div className="stat-lbl">Projects</div>
              </div>
              <div className="stat-box" data-anim="scale-up" data-delay="240">
                <div className="stat-val">3</div><div className="stat-lbl">Certificates</div>
              </div>
            </div>
          </div>
          <div>
            <div className="about-card" data-anim="fade-left" data-delay="0">
              <h3>📋 Details</h3>
              <div className="detail-row">
                <span className="detail-label">Major</span>
                <span className="detail-value">Software Engineering</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">GPA</span>
                <span className="detail-value">4.5 / 5.0</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Graduation</span>
                <span className="detail-value">2027</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Location</span>
                <span className="detail-value">Jeddah, Saudi Arabia</span>
              </div>
            </div>
            <div className="courses-wrap" data-anim="fade-left" data-delay="120" style={{ marginTop: 20 }}>
              <h3>University Courses</h3>
              <div className="tags">
                {['Data Structures','Algorithms','Operating Systems','Computer Networks','Databases','OOP','Web Development','Software Engineering','Software Architecture','Software Design','Project Management','Discrete Math','Digital Logic','HCI'].map(c => (
                  <span key={c} className="tag">{c}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ SKILLS ══ */}
      <section id="skills" className="dark-section">
        <span className="section-eyebrow" data-anim="fade-up">What I Know</span>
        <h2 className="section-title" data-anim="fade-up" data-delay="80">Technical <span>Skills</span></h2>
        <p className="section-sub" data-anim="fade-up" data-delay="160"></p>
        <div className="skills-grid">
          <div className="skill-card" data-anim="scale-center" data-delay="0">
            <div className="skill-icon"><i className="fa-solid fa-code"></i></div>
            <h3>Programming Languages</h3>
            <div className="badges">
              {['Java','Python','C','SQL','Dart'].map(b => <span key={b} className="badge">{b}</span>)}
            </div>
          </div>
          <div className="skill-card" data-anim="scale-center" data-delay="100">
            <div className="skill-icon"><i className="fa-solid fa-window-restore"></i></div>
            <h3>Web Development</h3>
            <div className="badges">
              {['HTML','CSS','JavaScript','React'].map(b => <span key={b} className="badge">{b}</span>)}
            </div>
          </div>
          <div className="skill-card" data-anim="scale-center" data-delay="200">
            <div className="skill-icon"><i className="fa-solid fa-mobile-screen"></i></div>
            <h3>Mobile & UI/UX</h3>
            <div className="badges">
              {['Flutter','Figma','UI/UX Design'].map(b => <span key={b} className="badge">{b}</span>)}
            </div>
          </div>
        </div>
      </section>

      {/* ══ TOOLS ══ */}
      <section id="tools" className="mid-section">
        <span className="section-eyebrow" data-anim="fade-up">My Stack</span>
        <h2 className="section-title" data-anim="fade-up" data-delay="80">Tools & <span>Technologies</span></h2>
        <p className="section-sub" data-anim="fade-up" data-delay="140">Tools I use to design, develop, automate, and analyze solutions.</p>
        <div className="tool-tabs" data-anim="fade-up" data-delay="200">
          <button className="tool-tab active" data-cat="all">All</button>
          <button className="tool-tab" data-cat="design">Design</button>
          <button className="tool-tab" data-cat="dev">Development</button>
          <button className="tool-tab" data-cat="data">Data</button>
          <button className="tool-tab" data-cat="collab">Collaboration</button>
        </div>
        <div className="tool-stage" id="tool-stage">
          <div className="tool-group" data-group="design">
            <div className="tool-cat-label">Design</div>
            <div className="tool-strip">
              <div className="tool-pill" data-cat="design">
                <i className="fa-brands fa-figma pill-icon"></i>
                <div className="pill-text"><span className="pill-name">Figma</span><span className="pill-cat">UI / UX Design</span></div>
              </div>
              <div className="tool-pill" data-cat="design">
                <i className="fa-solid fa-diagram-project pill-icon"></i>
                <div className="pill-text"><span className="pill-name">Lucidchart</span><span className="pill-cat">System Diagrams</span></div>
              </div>
            </div>
          </div>
          <div className="tool-group" data-group="dev">
            <div className="tool-cat-label">Development</div>
            <div className="tool-strip">
              {[
                { icon: 'fa-brands fa-android', name: 'Android Studio', cat: 'Mobile Dev' },
                { icon: 'fa-brands fa-python', name: 'Python', cat: 'Scripting' },
                { icon: 'fa-brands fa-js', name: 'JavaScript', cat: 'Frontend' },
                { icon: 'fa-brands fa-react', name: 'React', cat: 'Web Apps' },
                { icon: 'fa-solid fa-database', name: 'Firebase', cat: 'Backend / DB' },
                { icon: 'fa-brands fa-node-js', name: 'Node.js', cat: 'Server Side' },
              ].map(t => (
                <div key={t.name} className="tool-pill" data-cat="dev">
                  <i className={`${t.icon} pill-icon`}></i>
                  <div className="pill-text"><span className="pill-name">{t.name}</span><span className="pill-cat">{t.cat}</span></div>
                </div>
              ))}
            </div>
          </div>
          <div className="tool-group" data-group="data">
            <div className="tool-cat-label">Data</div>
            <div className="tool-strip">
              <div className="tool-pill" data-cat="data">
                <i className="fa-solid fa-file-excel pill-icon"></i>
                <div className="pill-text"><span className="pill-name">Excel</span><span className="pill-cat">Data Analysis</span></div>
              </div>
              <div className="tool-pill" data-cat="data">
                <i className="fa-solid fa-chart-bar pill-icon"></i>
                <div className="pill-text"><span className="pill-name">Power BI</span><span className="pill-cat">Dashboards</span></div>
              </div>
            </div>
          </div>
          <div className="tool-group" data-group="collab">
            <div className="tool-cat-label">Collaboration</div>
            <div className="tool-strip">
              <div className="tool-pill" data-cat="collab">
                <i className="fa-brands fa-slack pill-icon"></i>
                <div className="pill-text"><span className="pill-name">Slack</span><span className="pill-cat">Team Communication</span></div>
              </div>
              <div className="tool-pill" data-cat="collab">
                <i className="fa-brands fa-github pill-icon"></i>
                <div className="pill-text"><span className="pill-name">GitHub</span><span className="pill-cat">Version Control</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ PROJECTS ══ */}
      <section id="projects" className="dark-section">
        <span className="section-eyebrow" data-anim="fade-up">What I Built</span>
        <h2 className="section-title" data-anim="fade-up" data-delay="80">Featured <span>Projects</span></h2>
        <p className="section-sub" data-anim="fade-up" data-delay="160"></p>
        <div className="projects-grid">

          <div className="project-item" data-anim="scale-center" data-delay="0">
            <div className="project-thumb placeholder">
              <i className="fa-solid fa-mobile-screen"></i>
              <span className="project-tag">UI/UX · Figma</span>
            </div>
            <div className="project-body">
              <h3>Fit-B</h3>
              <p>AI-Powered nutrition and fitness app using Figma. Personalized meal plans, workout tracking, and AI-based recommendations.</p>
            </div>
            <div className="project-footer">
              <div className="project-techs">
                <span className="tech-pill">Figma</span>
                <span className="tech-pill">AI</span>
              </div>
              <a href="https://www.figma.com/proto/tRYklMxN6NkzpXnaWZzCTl/Fit-B?node-id=52-60&t=7ajxI7HDNGx7r9CG-1&starting-point-node-id=52%3A60" target="_blank" rel="noreferrer" className="project-link">
                View <i className="fa-solid fa-arrow-up-right-from-square"></i>
              </a>
            </div>
          </div>

          <div className="project-item" data-anim="scale-center" data-delay="100">
            <div className="project-thumb placeholder">
              <i className="fa-solid fa-chart-pie"></i>
              <span className="project-tag">Data · Excel</span>
            </div>
            <div className="project-body">
              <h3>Excel HR Dashboard</h3>
              <p>Interactive HR dashboard for employee data visualization, performance tracking, and retention metrics.</p>
            </div>
            <div className="project-footer">
              <div className="project-techs">
                <span className="tech-pill">Excel</span>
                <span className="tech-pill">Analytics</span>
              </div>
              <span className="project-link-ghost">Coming soon</span>
            </div>
          </div>

          <div className="project-item" data-anim="scale-center" data-delay="200">
            <div className="project-thumb placeholder">
              <i className="fa-solid fa-laptop-code"></i>
              <span className="project-tag">Mobile · Flutter</span>
            </div>
            <div className="project-body">
              <h3>YourDesk</h3>
              <p>Cross-platform mobile productivity app built with Flutter and Dart. Real-time backend powered by Firebase, team collaboration via Slack.</p>
            </div>
            <div className="project-footer">
              <div className="project-techs">
                <span className="tech-pill">Flutter</span>
                <span className="tech-pill">Firebase</span>
                <span className="tech-pill">Dart</span>
              </div>
              <span className="project-link-ghost">Private repo</span>
            </div>
          </div>

          <div className="project-item" data-anim="scale-center" data-delay="300">
            <div className="project-thumb placeholder">
              <i className="fa-solid fa-chart-line"></i>
              <span className="project-tag">BI · Power BI</span>
            </div>
            <div className="project-body">
              <h3>Power BI Dashboard</h3>
              <p>Business performance dashboard with real-time sales, regional comparison, product profitability, and KPI indicators.</p>
            </div>
            <div className="project-footer">
              <div className="project-techs">
                <span className="tech-pill">Power BI</span>
                <span className="tech-pill">DAX</span>
              </div>
              <span className="project-link-ghost">Private</span>
            </div>
          </div>

        </div>
      </section>

      {/* ══ CERTIFICATES ══ */}
      <section id="certificates" className="mid-section">
        <span className="section-eyebrow" data-anim="fade-up">Credentials</span>
        <h2 className="section-title" data-anim="fade-up" data-delay="80">Certificates & <span>Achievements</span></h2>
        <p className="section-sub" data-anim="fade-up" data-delay="160"></p>
        <div className="certs-grid">
          {[
            {
              title: 'Data Analysis by Power BI',
              issuer: 'Issued by Mnar / EDRAAK',
              date: '2025',
              desc: 'Hands-on experience in analyzing data, building interactive dashboards, and generating business insights using Power BI.',
              link: 'https://1drv.ms/b/c/74b7e2ad0347f7e3/IQB8dEd7EQ-NQ6BBBA8cT91KAXQf6mrrUbWrKANioHii1FY?e=6gOihD',
              delay: 0,
            },
            {
              title: 'Advanced Excel',
              issuer: 'Issued by Mnar / EDRAAK',
              date: '2025',
              desc: 'Data analysis, pivot tables, formulas, charts, conditional formatting, and automation techniques for data-driven decision-making.',
              link: 'https://1drv.ms/b/c/74b7e2ad0347f7e3/IQBLYcILBcDyQr4V3acpfnsmAQkrlwmN4I8NfkP5Fvm4FvQ?e=X3d1Od',
              delay: 100,
            },
            {
              title: 'Agile Project Management',
              issuer: 'Issued by EDRAAK',
              date: '2025',
              desc: 'Agile principles, Scrum framework, and product backlog management to enhance team performance and drive organizational success.',
              link: 'https://1drv.ms/b/c/74b7e2ad0347f7e3/IQA5Bw11bb5UQa8AMoOn-pMUAbvjzEZ3g9NrLN_JZChqefA?e=VdsuBB',
              delay: 200,
            },
          ].map(cert => (
            <div key={cert.title} className="cert-card" data-anim="fade-up" data-delay={cert.delay}>
              <div className="cert-banner">
                <i className="fa-solid fa-award cert-award"></i>
              </div>
              <div className="cert-body">
                <h3>{cert.title}</h3>
                <p className="cert-issuer">{cert.issuer}</p>
                <p className="cert-date">{cert.date}</p>
                <p className="cert-desc">{cert.desc}</p>
                <a href={cert.link} target="_blank" rel="noreferrer" className="cert-link">
                  View Certificate <i className="fa-solid fa-arrow-right"></i>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══ CONTACT ══ */}
      <section id="contact" className="dark-section">
        <span className="section-eyebrow" data-anim="fade-up">Get In Touch</span>
        <h2 className="section-title" data-anim="fade-up" data-delay="80">Let's <span>Connect</span></h2>
        <p className="section-sub" data-anim="fade-up" data-delay="160"></p>
        <div className="contact-grid">
          <div className="contact-card" data-anim="scale-center" data-delay="0">
            <div className="contact-icon"><i className="fa-solid fa-envelope"></i></div>
            <h3>Email</h3>
            <p><a href="mailto:lamasuli@example.com">lamasuli@example.com</a></p>
          </div>
          <div className="contact-card" data-anim="scale-center" data-delay="100">
            <div className="contact-icon"><i className="fa-solid fa-phone"></i></div>
            <h3>Phone</h3>
            <p>+966 594477201</p>
          </div>
          <div className="contact-card" data-anim="scale-center" data-delay="200">
            <div className="contact-icon"><i className="fa-solid fa-location-dot"></i></div>
            <h3>Location</h3>
            <p>Jeddah, Saudi Arabia</p>
          </div>
        </div>
      </section>

      <footer>
        <p className="footer-text">© 2026 Lama Suliman · Built with passion and code ❤️</p>
        <div className="footer-socials">
          <a href="https://github.com/lamasuli" target="_blank" rel="noreferrer">
            <i className="fa-brands fa-github"></i>
          </a>
          <a href="https://www.linkedin.com/in/lama-al-shehri-25b3b43a6" target="_blank" rel="noreferrer">
            <i className="fa-brands fa-linkedin"></i>
          </a>
        </div>
      </footer>
    </>
  );
}
