
import { useEffect } from 'react';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import ProjectCard from './components/ProjectCard';
import './App.css';

function App() {

  useEffect(() => {
    document.title = "Aung Phyo Hein | Portfolio";
  }, []);

  return (
    <div>
      <Navbar />
      <Hero />
      
      <section id="projects">
        <h2>My Projects</h2>

        <ProjectCard
          name="Campus Hub"
          description="University Document Management System"
          technology="PHP, MySQL, JavaScript"
          github="https://github.com/AungPhyo774"
        />

        <ProjectCard
          name="Farm2Mart"
          description="Farmer to Market Mobile Application"
          technology="Flutter, Dart, Supabase"
          github="https://github.com/AungPhyo774"
        />

      </section>
      <Footer />
    </div>
  );
}

export default App;
