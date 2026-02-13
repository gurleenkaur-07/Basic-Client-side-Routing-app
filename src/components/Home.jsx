function Home() {
  return (
    <div className="page home-page">
      <h1>🏠 Welcome Home</h1>
      <p className="tagline">Your journey starts here</p>
      <div className="feature-cards">
        <div className="card">
          <span className="icon">⚡</span>
          <h3>Fast</h3>
          <p>Lightning quick navigation</p>
        </div>
        <div className="card">
          <span className="icon">🎯</span>
          <h3>Simple</h3>
          <p>Easy to use interface</p>
        </div>
        <div className="card">
          <span className="icon">💡</span>
          <h3>Modern</h3>
          <p>Built with React Router</p>
        </div>
      </div>
    </div>
  )
}

export default Home
