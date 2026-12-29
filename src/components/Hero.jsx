
import profileImage from '../assets/profile.jpg';

function Hero() {
  return (
    <section id="home" className="hero-section">

      <div className="hero-container">

        {/* Left Side */}
        <div className="hero-content">

          <p className="hero-greeting">
            HELLO, I'M
          </p>

          <h1>
            Aung Phyo Hein
          </h1>

          <h2>
            Full-Stack Developer
            <span> & </span>
            Cybersecurity Enthusiast
          </h2>

          <p className="hero-description">
            Computer Science student passionate about
            building modern applications, developing
            mobile solutions, and exploring cybersecurity.
          </p>

          <div className="hero-buttons">

            <a href="#projects" className="btn-primary">
              View My Projects
            </a>

            <a href="#" className="btn-secondary">
              Download CV
            </a>

          </div>

        </div>

        {/* Right Side */}
        <div className="hero-image-wrapper">

          <div className="hero-image-glow"></div>

          <img
            src={profileImage}
            alt="Aung Phyo Hein - Profile"
            className="hero-image"
          />

        </div>

      </div>

    </section>
  );
}

export default Hero;
