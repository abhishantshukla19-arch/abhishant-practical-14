import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./App.css";

function Home() {
  return (
    <section className="home">
      <div className="home-content">
        <p className="intro">WELCOME TO MY PORTFOLIO</p>
        <h1>Hello, I'm <span>Abhishant Shukla</span></h1>
        <h2>MCA Student | IT Graduate</h2>
        <p>
          I am passionate about technology, programming and web development.
          I enjoy learning new skills and creating innovative projects.
        </p>

        <div className="home-buttons">
          <Link to="/projects" className="btn">View My Projects</Link>
          <Link to="/contact" className="btn btn-outline">Contact Me</Link>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about">
      <div className="about-content">
        <h1>About Me</h1>

        <p>
          Hello! I am Abhishant Shukla, a B.Sc. IT graduate and currently
          pursuing Master of Computer Applications (MCA).
        </p>

        <p>
          I have an interest in web development, software technology and
          programming. I am continuously improving my technical skills and
          exploring new technologies to build creative and useful applications.
        </p>

        <h2>My Skills</h2>

        <div className="skills">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>ReactJS</span>
          <span>Java</span>
          <span>SQL</span>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="projects">
      <div className="projects-content">
        <h1>My Projects</h1>
        <p className="project-intro">
          Here are some projects that showcase my learning and technical skills.
        </p>

        <div className="project-container">
          <div className="project-card">
            <h2>E-Commerce Website</h2>
            <p>
              A user-friendly e-commerce website interface designed for
              browsing products, viewing product details and exploring
              an online shopping experience.
            </p>
            <span>HTML | CSS | JavaScript</span>
          </div>

          <div className="project-card">
            <h2>Personal Portfolio Website</h2>
            <p>
              A responsive portfolio website created to showcase my
              education, technical skills, projects and contact information.
            </p>
            <span>ReactJS | CSS</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact">
      <div className="contact-content">
        <h1>Contact Me</h1>
        <p>
          Feel free to contact me for collaboration, opportunities or
          any queries. I'd be happy to connect!
        </p>

        <div className="contact-details">
          <div className="contact-card">
            <h2>Email</h2>
            <p>abhishantshukla@17gmail.com</p>
          </div>

          <div className="contact-card">
            <h2>Education</h2>
            <p>Master of Computer Applications (MCA)</p>
          </div>

          <div className="contact-card">
            <h2>Location</h2>
            <p>India</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function App() {
  return (
    <BrowserRouter>
    <nav className="navbar">
  <h2>Abhishant</h2>

  <div className="nav-links">
    <Link to="/">Home</Link>
    <Link to="/about">About</Link>
    <Link to="/projects">Projects</Link>
    <Link to="/contact">Contact</Link>
  </div>
  </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <footer className="footer">
  <p>© 2026 Abhishant Shukla | Personal Portfolio</p>
  <p>Designed with ReactJS</p>
</footer>
    </BrowserRouter>
  );
}

export default App;