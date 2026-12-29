
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectCard from './components/ProjectCard';
import Footer from './components/Footer';

import projects from './data/projects';
import Contact from './components/Contact';
import About from './components/About';
import Skills from './components/Skills'

import './App.css';

function App() {

 useEffect(() => {
    document.title = "Aung Phyo Hein | Portfolio";
  }, []);

  return (
    <div>
      <Navbar />

      <div id="home">
        <Hero />
      </div>

      <About />
      
      <Skills />

      <section id="projects">
        <h2>My Projects</h2>

        {projects.length > 0 ? (
          <div className="projects-grid">
              {projects.map((project) => (  
                <ProjectCard
                  key={project.id}
                  name={project.name}
                  description={project.description}
                  technology={project.technology}
                  status={project.status}
                  github={project.github}
                  image={project.image}
                />
              ))}
          </div>
        ) : (
          <p>No projects available yet.</p>
        )}
      </section>

      <Contact />
      <Footer />
    </div>
  );
}

export default App;
