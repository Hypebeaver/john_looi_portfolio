import { useState } from 'react'
import './App.css'
import form from "../src/assets/form.png";

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />
      <About />
      <Portfolio />
      <Contact />
      <Footer />
    </>
  )
}

function Header() {
  return (
    <header>
      <a className="me" href="#aboutme">John Looi</a>
      <nav>
        <li>
          <a href="#aboutme">About</a>
        </li>
        <li>
          <a href="#projects">Projects</a>
        </li>
        <li>
          <a id='contactMe' href="#contactme">Contact me</a>
        </li>
      </nav>
    </header>
  );
}

function About() {
  return (  
    <section id="aboutme">
      <div className='aboutme'>      
        <p>Hi, welcome to my website!<br/>
          I'm a <span className="highlight">Software Engineer</span> passionate about crafting impactful solutions.<br/> 
        </p>
        <button><img src={form} alt="icon" className="btn-icon"/>Resume</button>
      </div>
    </section>
  );
}

function Portfolio() {
  return (
    <section id="projects">
      <div className='projects'>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contactme">
      <div className='contactMe'>
        <h2>Get In Touch</h2>
        <p>If you'd like to discuss a project or opportunity, feel free to reach out!</p>

        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" rows="5" required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
  );}

function Footer() {
  return (
    <footer>
      <p>© {new Date().getFullYear()} John Looi. All rights reserved.</p>
    </footer>
  );
}

export default App
