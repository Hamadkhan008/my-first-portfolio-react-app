import React from 'react';
import './index.css';

function Header({ links }) {
  return (
    <header className="navbar">
      <h1>My Portfolio</h1>
      <nav>
        <ul>
          {links.map((link, index) => (
            <li key={index}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

function About({ name, description }) {
  return (
    <section id="about">
      <h2>About Me</h2>
      <p><strong>{name}</strong> - {description}</p>
    </section>
  );
}

function Skills({ skills }) {
  return (
    <section id="skills">
      <h2>Skills</h2>
      <ul>
        {skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </section>
  );
}

function Projects({ projects }) {
  return (
    <section id="projects">
      <h2>Projects</h2>
      {projects.map((project, index) => (
        <div key={index} className="project-card">
          <h3>{project.name}</h3>
          <p>{project.description}</p>
        </div>
      ))}
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <p>&copy; {new Date().getFullYear()} My Portfolio. All rights reserved.</p>
    </footer>
  );
}

function App() {
  const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#projects', label: 'Projects' },
    { href: '#footer', label: 'Contact' },
  ];

  const skills = ['React', 'JavaScript', 'CSS', 'HTML', 'Git'];
  const projects = [
    { name: 'Portfolio Website', description: 'A personal portfolio made with React.' },
    { name: 'ToDo App', description: 'A simple task management app.' },
  ];

  return (
    <div className="app">
      <Header links={navLinks} />
      <About name="Ahmad" description="Frontend developer passionate about building beautiful UIs." />
      <Skills skills={skills} />
      <Projects projects={projects} />
      <div id="footer">
        <Footer />
      </div>
    </div>
  );
}

export default App;


