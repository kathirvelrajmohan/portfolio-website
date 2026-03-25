import React from 'react';
import { Code2, Server, Database, Box } from 'lucide-react';

const skills = [
  {
    category: 'Programming',
    icon: Code2,
    items: ['Java', 'Python', 'JavaScript', 'C/C++'],
  },
  {
    category: 'Frameworks',
    icon: Box,
    items: ['Spring Boot', 'Django', 'Flask', 'Mendix', 'React'],
  },
  {
    category: 'Databases',
    icon: Database,
    items: ['MySQL', 'PostgreSQL', 'SQLite', 'MongoDB'],
  },
  {
    category: 'Core Concepts',
    icon: Server,
    items: ['REST APIs', 'OOP', 'Data Structures', 'Algorithms'],
  },
];

const About = () => (
  <section id="about" className="section about-section">
    <div className="container">
      <h2 className="section-title">About Me</h2>
      <div className="about-grid">
        {/* Summary */}
        <div className="about-content">
          <h3 className="subsection-title">Professional Summary</h3>
          <p>
            I am a dedicated Software Engineer with over 1 year of professional experience designing,
            building, and optimizing robust backend systems. With a strong foundation in{' '}
            <span className="accent-text">Java Spring Boot</span> and{' '}
            <span className="accent-text">Mendix</span>, I pride myself on crafting clean,
            maintainable, and highly efficient code.
          </p>
          <p>
            Beyond the backend, I have a deep appreciation for the full software development lifecycle
            and enjoy solving complex problems across the stack. My continuous drive to learn ensures
            I adapt rapidly to modern methodologies and tools.
          </p>
          <p>
            In my current role, I focus heavily on performance optimization, automated business processes, 
            and data-intensive workflows. I am passionate about writing clean, modular architecture, adhering to best 
            practices, and collaborating with cross-functional teams to deliver scalable solutions that 
            drive real business value.
          </p>
        </div>

        {/* Skills */}
        <div>
          <h3 className="subsection-title">Technical Skills</h3>
          <div className="skills-grid">
            {skills.map(({ category, icon: Icon, items }) => (
              <div key={category} className="skill-card">
                <div className="skill-header">
                  <Icon size={20} className="skill-icon" />
                  <h4>{category}</h4>
                </div>
                <ul className="skill-list">
                  {items.map(item => <li key={item}>{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default About;
