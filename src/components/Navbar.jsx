
import { useState } from 'react';

function Navbar() {

  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">

      <a href="#home" className="logo">
        APH<span>.</span>
      </a>

      <button
        className="menu-button"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? 'Close ✕' : 'Menu ☰'}
      </button>

      <div className={`nav-links ${isOpen ? 'active' : ''}`}>

        <a href="#home" onClick={() => setIsOpen(false)}>
          Home
        </a>

        <a href="#about" onClick={() => setIsOpen(false)}>
          About
        </a>

        <a href="#skills" onClick={() => setIsOpen(false)}>Skills
        </a>

        <a href="#projects" onClick={() => setIsOpen(false)}>
          Projects
        </a>

        <a href="#contact" onClick={() => setIsOpen(false)}>
          Contact
        </a>

      </div>

    </nav>
  );
}

export default Navbar;
