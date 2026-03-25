import React from 'react';
import './styles.css';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Experience from './components/Experience';
import Education from './components/Education';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Home />
        <About />
        <Experience />
        <Education />
        <Projects />
        <Contact />
      </main>
      <footer>
        <p>&copy; {new Date().getFullYear()} Kathirvel. All Rights Reserved.</p>
        <p>Built with React + Vite</p>
      </footer>
    </div>
  );
}

export default App;
