import React from 'react';
import { ExternalLink, GitBranch, Folder } from 'lucide-react';

const projects = [
  {
    title: 'Multi-role Task Management Application',
    status: 'Ongoing',
    description:
      'Developing a task management system with support for multiple user roles and role-based access control. Backend is built with Spring Boot, Spring Security, Java Mail Sender, Spring Data JPA, and PostgreSQL. The frontend, developed using React, provides a clean and responsive UI.',
    tech: ['Spring Boot', 'Spring Security', 'Spring Data JPA', 'PostgreSQL', 'React'],
    github: '#',
    demo: '',
  },
  {
    title: 'College Grievance Management System',
    status: '2023',
    description:
      'Developed a web-based platform using Django to manage and resolve student complaints. Implemented secure login, PostgreSQL for data storage, and HTML/CSS/JavaScript for the frontend interface.',
    tech: ['Django', 'PostgreSQL', 'HTML', 'CSS', 'JavaScript'],
    github: '#',
    demo: '',
  },
  {
    title: 'E-commerce Application',
    status: '2025',
    description:
      'Developed a backend-focused E-commerce application using Spring Boot with a layered architecture (Controller, Service, Repository) to ensure clean separation of concerns. Implemented RESTful APIs for product and order management, integrated PostgreSQL using Spring Data JPA, and enabled secure authentication with Spring Security.',
    tech: ['Spring Boot', 'Spring Data JPA', 'Spring Security', 'PostgreSQL', 'React'],
    github: '#',
    demo: '',
  },
];

const Projects = () => (
  <section id="projects" className="section projects-section">
    <div className="container">
      <h2 className="section-title">Featured Projects</h2>
      <div className="projects-grid">
        {projects.map(project => (
          <div key={project.title} className="project-card">
            <div className="project-top">
              <Folder size={40} className="folder-icon" />
              <div className="project-links">
                {project.github && (
                  <a href={project.github} className="icon-link" aria-label="GitHub">
                    <GitBranch size={20} />
                  </a>
                )}
                {project.demo && (
                  <a href={project.demo} className="icon-link" aria-label="Live Demo">
                    <ExternalLink size={20} />
                  </a>
                )}
              </div>
            </div>
            <div className="project-status-badge">{project.status}</div>
            <h3 className="project-title">{project.title}</h3>
            <p className="project-description">{project.description}</p>
            <div className="project-tech">
              {project.tech.map(t => <span key={t}>{t}</span>)}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
