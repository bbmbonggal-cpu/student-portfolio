
import './App.css'

function App() {
  return (
    <div>
      {/* Navigation */}
      <nav className="navbar">
        <h2 className="logo">MyPortfolio.</h2>

        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Home */}
      <section id="home" className="hero">
        <div>
          <p className="greeting">HELLO, I'M</p>
          <h1>Your Name</h1>
          <h3>Student | Future Developer</h3>
          <p className="description">
            Welcome to my personal portfolio!
            I'm passionate about technology,
            programming, and creating websites.
          </p>
          <a href="#about" className="btn">Explore More</a>
        </div>
      </section>

      {/* About */}
      <section id="about" className="section">
        <h2>About Me</h2>
        <p>
          I am a student who enjoys learning programming
          and developing creative solutions using technology.
        </p>
      </section>

      {/* Skills */}
      <section id="skills" className="section">
        <h2>My Skills</h2>
        <div className="skills">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>React</span>
          <span>Java</span>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section">
        <h2>My Projects</h2>
        <div className="project-card">
          <h3>Student Management System</h3>
          <p>A simple system for managing student information.</p>
        </div>
        <div className="project-card">
          <h3>Personal Portfolio</h3>
          <p>My personal website built using React and CSS.</p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section">
        <h2>Contact Me</h2>
        <p>Email: yourname@email.com</p>
      </section>

      <footer>
        <p>© 2026 MyPortfolio. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
