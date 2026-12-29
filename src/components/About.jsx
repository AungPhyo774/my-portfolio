
import profileImage from '../assets/profile.jpg';

function About() {
  return (
    <section id="about" className="about-section">

      <div className="about-container">

        {/* Profile Image */}
        <div className="about-image-wrapper">

          <img
            src={profileImage}
            alt="Aung Phyo Hein"
            className="about-image"
          />

        </div>

        {/* About Content */}
        <div className="about-content">

          <p className="section-subtitle">
            GET TO KNOW ME
          </p>

          <h2>About Me</h2>

          <p>
            I am a Computer Science student passionate
            about Full-Stack Development and Cybersecurity.
          </p>

          <p>
            I enjoy building practical applications,
            solving technical problems, and continuously
            learning new technologies.
          </p>

          <p>
            Currently, I am improving my skills in React,
            Flutter, and Cybersecurity while working on
            personal projects.
          </p>

          <a href="#contact" className="btn-primary">
            Let's Connect
          </a>

        </div>

      </div>

    </section>
  );
}

export default About;
