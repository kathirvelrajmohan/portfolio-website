import React from 'react';
import { GraduationCap, BookOpen, Clock } from 'lucide-react';

const educationData = [
  {
    id: 1,
    degree: 'B.E. in Computer Science and Engineering',
    school: 'IFET College of Engineering, Villupuram, Tamil Nadu',
    period: 'Sep 2021 – Apr 2024',
    cgpa: '8.4/10',
    coursework: [
      'Object Oriented Programming', 'Database Management Systems',
      'Discrete Mathematics', 'Data Structures and Algorithms',
      'Operating Systems', 'Computer Networks', 'Machine Learning',
      'Data Warehousing and Data Mining', 'Design Structures', 'Compiler Design',
    ],
  },
  {
    id: 2,
    degree: 'Diploma in Electrical and Electronics Engineering',
    school: 'Seshasayee Institute of Technology',
    period: 'July 2018 – Jun 2021',
    cgpa: '8.2/10',
    coursework: ['C++ Programming', 'Programmable Logic Controller', 'Logic Gates'],
  },
];

const Education = () => (
  <section id="education" className="section education-section">
    <div className="container">
      <h2 className="section-title">Education Journey</h2>

      {/* Transition Story */}
      <div className="transition-story">
        <h3 className="story-title">My Transition to Computer Science</h3>
        <div className="story-blocks">
          <p>I initially joined Electrical and Electronics Engineering without a clear passion.</p>
          <p>During my diploma, I was introduced to <span className="accent-text">C++</span> through an embedded subject.</p>
          <p>That sparked my interest in programming and computer science.</p>
          <p>This led me to pursue a degree in <strong>Computer Science Engineering</strong>.</p>
        </div>
      </div>

      {/* Timeline */}
      <div className="timeline">
        {educationData.map(edu => (
          <div key={edu.id} className="timeline-item">
            <div className="timeline-dot">
              <GraduationCap size={16} />
            </div>
            <div className="timeline-content">
              <div className="timeline-header">
                <h3>{edu.degree}</h3>
                <div className="edu-period">
                  <Clock size={14} />
                  <span>{edu.period}</span>
                </div>
              </div>
              <h4 className="edu-school">{edu.school}</h4>
              <p className="edu-cgpa">CGPA: <span className="accent-text">{edu.cgpa}</span></p>
              <div>
                <div className="coursework-header">
                  <BookOpen size={15} />
                  <span>Relevant Coursework:</span>
                </div>
                <div className="tags">
                  {edu.coursework.map(c => <span key={c} className="tag">{c}</span>)}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Education;
