import React from 'react';
import { Mail } from 'lucide-react';

const Home = () => (
  <section id="home" className="section home-section">
    <div className="container">
      <div className="home-content">
        <p className="greeting fade-up delay-1">Hello, I am</p>
        <h1 className="hero-name fade-up delay-2">
          Kathirvel! <br />
          <span className="glow-text">Software Engineer.</span>
        </h1>
        <div className="hero-intro fade-up delay-3">
          <p>
            I have more than 1 year of experience in engineering. I specialize in
            building robust, scalable software architectures and intuitive applications.
          </p>
          <p className="highlight-text">
            Currently working extensively with{' '}
            <span className="accent-text">Java Spring Boot</span> to build modern
            backend services.
          </p>
        </div>
        <div className="cta-group fade-up delay-4">
          <a href="#contact" className="btn btn-primary">
            Contact Me <Mail size={18} />
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default Home;
