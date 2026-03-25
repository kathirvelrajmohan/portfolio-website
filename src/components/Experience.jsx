import React from 'react';
import { Briefcase, Calendar, ChevronRight } from 'lucide-react';

const experiences = [
  {
    company: 'Optimum Solutions',
    location: 'Chennai',
    role: 'Associate Consultant',
    period: 'Oct 2024 – Present',
    highlights: [
      'Improved application performance by 35% by developing optimized Java Action Calls and applying Data Structures and Algorithms (efficient data retrieval, caching, and optimized logic), reducing processing time and enhancing system responsiveness.',
      'Designed and integrated REST-based backend services using Java to support Mendix applications, improving process automation by 40%.',
      'Implemented new business features and batch processes in Mendix with advanced error-handling mechanisms, and worked with PostgreSQL within the Mendix environment by writing and optimizing SQL queries for data validation, reporting, and backend operations.',
      'Processed large and complex datasets using Databricks, executing high-performance queries and data workflows, resulting in 25% improvement in data processing speed and better analytical support.',
      'Enhanced system stability and data accuracy by troubleshooting backend and database performance bottlenecks across Java, Mendix, and PostgreSQL layers, improving overall operational efficiency by 20%.',
      'Followed layered architecture and implemented modular service components to improve maintainability and scalability.',
    ],
  },
];

const Experience = () => (
  <section id="experience" className="section experience-section">
    <div className="container">
      <h2 className="section-title">Experience</h2>
      <div className="exp-timeline">
        {experiences.map(exp => (
          <div key={exp.company} className="exp-card">
            <div className="exp-header">
              <div className="exp-left">
                <div className="exp-icon-wrap">
                  <Briefcase size={20} />
                </div>
                <div>
                  <h3 className="exp-role">{exp.role}</h3>
                  <p className="exp-company">
                    {exp.company}
                    <span className="exp-location"> · {exp.location}</span>
                  </p>
                </div>
              </div>
              <div className="exp-period">
                <Calendar size={15} />
                <span>{exp.period}</span>
              </div>
            </div>
            <ul className="exp-highlights">
              {exp.highlights.map((point, i) => (
                <li key={i}>
                  <ChevronRight size={16} className="exp-bullet" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
