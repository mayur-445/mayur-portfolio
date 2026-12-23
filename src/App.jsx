import { useState, useRef, useEffect } from "react";
import "./App.css";

function App() {
  const [command, setCommand] = useState("");
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const terminalRef = useRef(null);


  const roles = [
  "Software Developer",
  "AI/ML Engineer",
  "Python Developer",
  "Cloud Enthusiast"
];

const [roleIndex, setRoleIndex] = useState(0);

useEffect(() => {
  const interval = setInterval(() => {
    setRoleIndex((prev) => (prev + 1) % roles.length);
  }, 2500);

  return () => clearInterval(interval);
}, []);

  const commands = {
    help: () => `Available commands:

  whoami       - About me
  about        - My introduction
  skills       - Technical skills
  projects     - My projects
  experience   - Work experience
  education    - Education details
  resume       - Resume information
  contact      - Contact information
  clear        - Clear terminal
  date         - Current date

Type any command to explore my portfolio.`,

    whoami: () =>
      "Mayur\nSoftware Developer | AI/ML Enthusiast\nBuilding intelligent and scalable applications.",

    about: () =>
      "I am a Computer Science and Engineering student at MVJ College of Engineering.\nInterested in Artificial Intelligence, Machine Learning, Cloud Computing and Software Development.\nI enjoy solving real-world problems through technology.",

    skills: () =>
      "PROGRAMMING\nPython | Java | JavaScript\n\nAI / ML\nMachine Learning | Deep Learning | PyTorch | NLP\n\nDEVELOPMENT\nReact | Node.js | Express.js | Flask | MongoDB\n\nCLOUD & TOOLS\nAWS | Docker | Git | GitHub",

    projects: () =>
  "01. Concrete Crack Detection\n    Computer vision based structural damage detection.\n\n02. Resume Skill Extractor\n    NLP-based resume analysis and job matching system.\n\n03. Drift Monitoring Pipeline\n    ML model drift and quality monitoring using AWS.\n\n",

    experience: () =>
      "Cybersecurity Intern - Adiroha Solutions\nDuration: 6 Months\n\nExperience with cybersecurity concepts and practical security workflows.",

    education: () =>
      "Bachelor of Engineering\nComputer Science and Engineering\nMVJ College of Engineering",

    resume: () => {
  const link = document.createElement("a");
  link.href = "/resume.pdf";
  link.download = "Mayur_M_U_Resume.pdf";
  link.click();

  return "Resume download started successfully! 📄";
},
    contact: () =>
      "Let's connect!\n\nLinkedIn: Add your LinkedIn URL\nGitHub: Add your GitHub URL\nEmail: Add your professional email",

    date: () => new Date().toDateString(),

    "sudo hire mayur": () =>
      "Permission granted! 🚀\n\nGreat decision!\nLet's build something amazing together."

    
  };

  const executeCommand = (e) => {
    e.preventDefault();

    const input = command.trim();
    if (!input) return;

    if (input.toLowerCase() === "clear") {
      setHistory([]);
      setCommand("");
      return;
    }

    const output = commands[input.toLowerCase()]
      ? commands[input.toLowerCase()]()
      : `Command not found: ${input}\nType 'help' to see available commands.`;

    setHistory((prev) => [
      ...prev,
      { input, output }
    ]);

    setCommand("");
    setHistoryIndex(-1);
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length > 0) {
        const index = historyIndex === -1
          ? history.length - 1
          : Math.max(0, historyIndex - 1);

        setHistoryIndex(index);
        setCommand(history[index].input);
      }
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex >= 0) {
        const index = historyIndex + 1;

        if (index >= history.length) {
          setHistoryIndex(-1);
          setCommand("");
        } else {
          setHistoryIndex(index);
          setCommand(history[index].input);
        }
      }
    }
  };

  useEffect(() => {
    terminalRef.current?.scrollTo({
      top: terminalRef.current.scrollHeight,
      behavior: "smooth"
    });
  }, [history]);


  const projectList = [
  {
    number: "01",
    name: "Drift & Quality Monitoring Pipeline",
    category: "MACHINE LEARNING / MLOPS",
    description:
      "An industry-oriented ML monitoring pipeline to detect data drift, monitor model performance and maintain prediction quality.",
    tech: ["Python", "AWS", "ML", "Monitoring"],
    status: "In Development"
  },
  {
    number: "02",
    name: "Automated CI/CD Pipeline for RAG Q&A Application",
    category: "DEVOPS / GENERATIVE AI",
    description:
      "A CI/CD project focused on automating the build, testing and deployment workflow of a Retrieval-Agumented Generation Q&A application.",
    tech: ["Python", "Docker", "GitHub Actions", "Terraform"," AWS","Linux"],
    status: "Project",
    github: "https://github.com/mayur-445/rag-cicd-pipeline"
  },
  {
    number: "03",
    name: "Concrete Crack Detection",
    category: "COMPUTER VISION",
    description:
      "A computer vision application designed to identify and classify cracks in concrete surfaces using image analysis.",
    tech: ["Python", "Deep Learning", "Computer Vision"],
    status: "Project"
  }
];

  return (
    <div className="portfolio">

      <header className="navbar">
        <div className="logo">
          <span>&lt;</span> MAYUR <span>/&gt;</span>
        </div>

        <div className="status">
          <span className="online-dot"></span>
          AVAILABLE FOR OPPORTUNITIES
        </div>
      </header>

      <main className="main">

        <section className="intro">
          <p className="welcome">WELCOME TO MY DIGITAL SPACE</p>

          <h1>
            Hi, I'm <span>Mayur.</span>
          </h1>

          <h2 className="animated-role">
            {roles[roleIndex]}
            <span className="typing-curosr">|</span>
          </h2>

          <p className="description">
            I build intelligent applications, explore emerging
            technologies and turn ideas into real-world solutions.
          </p>

          <div className="tags">
            <span>Python</span>
            <span>Machine Learning</span>
            <span>Cloud Computing</span>
            <span>Software Development</span>
          </div>

          <div className="hero-buttons">
  <a
    href="/resume.pdf"
    download="Mayur_M_U_Resume.pdf"
    className="resume-button"
  >
    ↓ Download Resume
  </a>

  <a
    href="https://github.com/mayur-445"
    target="_blank"
    rel="noreferrer"
    className="github-button"
  >
    GitHub ↗️
  </a>
</div>
        </section>

        <section className="terminal-window">

          <div className="terminal-header">
            <div className="window-buttons">
              <span className="red"></span>
              <span className="yellow"></span>
              <span className="green"></span>
            </div>

            <span className="terminal-title">
              mayur@portfolio: ~
            </span>

            <span className="terminal-label">
              TERMINAL
            </span>
          </div>

          <div className="terminal-body" ref={terminalRef}>

            <div className="boot-text">
              <p>Mayur Portfolio Terminal v1.0.0</p>
              <p>System initialized successfully.</p>
              <p>Welcome! Type <span>'help'</span> to explore.</p>
            </div>

            {history.map((item, index) => (
              <div className="command-output" key={index}>
                <div className="command-line">
                  <span className="prompt">
                    mayur@portfolio:~$
                  </span>
                  <span>{item.input}</span>
                </div>

                <pre>{item.output}</pre>
              </div>
            ))}

            <form onSubmit={executeCommand}>
              <span className="prompt">
                mayur@portfolio:~$
              </span>

              <input
                autoFocus
                value={command}
                onChange={(e) => setCommand(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type a command..."
                spellCheck="false"
                aria-label="Terminal command"
              />
            </form>

          </div>

          <div className="terminal-footer">
            <span>UTF-8</span>
            <span>PORTFOLIO TERMINAL</span>
            <span>ONLINE</span>
          </div>

        </section>


        <section className="projects-section">

  <div className="section-heading">
    <p className="welcome">WHAT I'VE BUILT</p>
    <h2>Featured <span>Projects.</span></h2>
    <p>Some of my technical experiments and engineering work.</p>
  </div>

  <div className="projects-grid">

    {projectList.map((project) => (
      <div className="project-card" key={project.number}>

        <div className="project-top">
          <span className="project-number">
            {project.number}
          </span>
          <span className="project-status">
            {project.status}
          </span>
        </div>

        <p className="project-category">
          {project.category}
        </p>

        <h3>{project.name}</h3>

        <p className="project-description">
          {project.description}
        </p>

        <div className="project-tech">
          {project.tech.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>

        <div className="project-link">
          <span>PROJECT SHOWCASE</span>

          {project.github && (<a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            style={{ color: "#39ef91", textDecoration: "none" }}
          >
            VIEW GITHUB 
          </a>
          )}
          <span>↗️</span>
        </div>

      </div>
    ))}

  </div>
</section>


<section className="about-section">

  <div className="section-heading">
    <p className="welcome">GET TO KNOW ME</p>
    <h2>About <span>Me.</span></h2>
  </div>

  <div className="about-card">
    <div className="about-symbol">&lt;/&gt;</div>

    <div>
      <h3>Engineer. Learner. Problem Solver.</h3>

      <p>
        I am a Computer Science and Engineering student
        passionate about Artificial Intelligence, Machine
        Learning, Software Development and Cloud Computing.

        I enjoy building practical applications, exploring
        emerging technologies and solving real-world problems
        through engineering.
      </p>
    </div>
  </div>

</section>

<section className="skills-section">

  <div className="section-heading">
    <p className="welcome">MY TECH STACK</p>
    <h2>Technical <span>Skills.</span></h2>
  </div>

  <div className="skills-grid">

    {[
      { title: "Programming", items: ["Python", "Java", "JavaScript"] },
      { title: "AI / ML", items: ["Machine Learning", "Deep Learning", "NLP"] },
      { title: "Development", items: ["React", "Node.js", "Flask", "MongoDB"] },
      { title: "Cloud & Tools", items: ["AWS", "Docker", "Git", "GitHub"] }
    ].map((group) => (
      <div className="skill-card" key={group.title}>
        <h3>{group.title}</h3>

        <div className="skill-items">
          {group.items.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </div>
    ))}

  </div>

</section>


<section className="experience-section">

  <div className="section-heading">
    <p className="welcome">MY JOURNEY</p>
    <h2>Experience <span>& Learning.</span></h2>
  </div>

  <div className="timeline">

    <div className="timeline-card">
      <span className="timeline-dot"></span>

      <p className="project-category">INTERNSHIP</p>

      <h3>Cybersecurity Intern</h3>

      <h4>Adiroha Solutions</h4>

      <p>
        Gained practical exposure to cybersecurity concepts,
        security workflows and technical problem-solving.
      </p>

      <span className="timeline-date">6 Months</span>
    </div>

    <div className="timeline-card">
      <span className="timeline-dot"></span>

      <p className="project-category">EDUCATION</p>

      <h3>Bachelor of Engineering</h3>

      <h4>Computer Science and Engineering</h4>

      <p>
        MVJ College of Engineering
      </p>

      <span className="timeline-date">
        Undergraduate
      </span>
    </div>

  </div>

</section>


<section className="contact-section">

  <div className="section-heading">
    <p className="welcome">LET'S CONNECT</p>
    <h2>Get In <span>Touch.</span></h2>
    <p>
      Have an opportunity or interesting project?
      Let's connect and build something amazing.
    </p>
  </div>

  <div className="contact-grid">

    <a
      href="https://github.com/mayur-445"
      target="_blank"
      rel="noreferrer"
      className="contact-card"
    >
      <div className="contact-icon">GH</div>
      <h3>GitHub</h3>
      <p>Explore my repositories and projects.</p>
      <span>VIEW PROFILE ↗️</span>
    </a>

    <a
      href="https://www.linkedin.com/in/mayur-m-u-b102a1398/"
      target="_blank"
      rel="noreferrer"
      className="contact-card"
    >
      <div className="contact-icon">IN</div>
      <h3>LinkedIn</h3>
      <p>Connect with me professionally.</p>
      <span>CONNECT ↗️</span>
    </a>

    <a
      href="mailto:mayumayur445@gmail.com"
      className="contact-card"
    >
      <div className="contact-icon">@</div>
      <h3>Email</h3>
      <p>Send me a message or opportunity.</p>
      <span>CONTACT ME ↗️</span>
    </a>

  </div>

</section>

        <p className="bottom-text">
          Designed & Built by Mayur | 2026
        </p>

      </main>
    </div>
  );
}

export default App;