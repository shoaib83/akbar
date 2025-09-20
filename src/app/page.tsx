 "use client";
import { useState } from "react";

export default function Page() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  return (
    <div className={theme}>
      {/* HEADER */}
      <header className="header">
        <h1 className="title">Welcome to My Professional Portfolio</h1>
        <button
          className="theme-toggle"
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        >
          Switch to {theme === "light" ? "Dark" : "Light"} Theme
        </button>
      </header>

      {/* NAVIGATION */}
      <nav className="nav">
        <a href="#home" className="nav-link">Home</a>
        <a href="#about" className="nav-link">About</a>
        <a href="#projects" className="nav-link">Projects</a>
        <a href="#contact" className="nav-link">Contact</a>
      </nav>

      {/* MAIN CONTENT */}
      <main className="main">
        <section id="home" className="section">
          <h2>Home</h2>
          <p>
            This is the homepage of my professional portfolio. Scroll down to
            explore more sections. Everything is designed with two themes.
          </p>
        </section>

        <section id="about" className="section">
          <h2>About Me</h2>
          <p>
            I am a frontend developer and AI enthusiast. I specialize in
            building modern, scalable web applications using Next.js and
            TypeScript. My passion is creating user-friendly interfaces.
          </p>
        </section>

        <section id="projects" className="section">
          <h2>Projects</h2>
          <div className="project-grid">
            <div className="project-card">Project One</div>
            <div className="project-card">Project Two</div>
            <div className="project-card">Project Three</div>
            <div className="project-card">Project Four</div>
          </div>
        </section>

        <section id="contact" className="section">
          <h2>Contact Me</h2>
          <form className="contact-form">
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" rows={5}></textarea>
            <button type="submit">Send</button>
          </form>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2025 Shoaib Portfolio | All Rights Reserved</p>
      </footer>

      {/* INLINE CSS */}
      <style jsx>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .light {
          --bg: #ffffff;
          --text: #222;
          --primary: #0070f3;
        }

        .dark {
          --bg: #121212;
          --text: #f5f5f5;
          --primary: #bb86fc;
        }

        body,
        .light,
        .dark {
          font-family: Arial, sans-serif;
          background: var(--bg);
          color: var(--text);
          scroll-behavior: smooth;
        }

        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px;
          background: var(--primary);
          color: white;
        }

        .title {
          font-size: 1.8rem;
          font-weight: bold;
        }

        .theme-toggle {
          background: white;
          color: var(--primary);
          border: none;
          padding: 8px 16px;
          border-radius: 6px;
          cursor: pointer;
          font-weight: bold;
        }

        .nav {
          display: flex;
          justify-content: center;
          gap: 20px;
          background: #eee;
          padding: 10px;
        }

        .nav-link {
          text-decoration: none;
          font-weight: bold;
          color: var(--text);
        }

        .section {
          padding: 50px 20px;
          max-width: 800px;
          margin: auto;
        }

        .project-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 20px;
        }

        .project-card {
          background: var(--primary);
          color: white;
          padding: 30px;
          border-radius: 10px;
          text-align: center;
        }

        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .contact-form input,
        .contact-form textarea {
          padding: 12px;
          border: 1px solid #ccc;
          border-radius: 6px;
        }

        .contact-form button {
          background: var(--primary);
          color: white;
          padding: 12px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
        }

        .footer {
          text-align: center;
          padding: 20px;
          margin-top: 40px;
          background: #222;
          color: white;
        }
      `}</style>
    </div>
  );
}
