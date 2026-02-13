function About() {
  return (
    <div className="page about-page">
      <h1>📖 About Us</h1>
      <div className="about-content">
        <p className="intro">
          This is a <strong>Single Page Application</strong> demonstrating 
          client-side routing with React Router DOM.
        </p>
        <div className="tech-stack">
          <h3>Tech Stack</h3>
          <ul>
            <li>⚛️ React 19</li>
            <li>🛣️ React Router DOM</li>
            <li>⚡ Vite</li>
            <li>🎨 CSS3</li>
          </ul>
        </div>
        <p className="note">
          Notice how the page doesn't reload when you navigate!
        </p>
      </div>
    </div>
  )
}

export default About
