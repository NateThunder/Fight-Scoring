import './Welcome.css'

function Welcome() {
  return (
    <section id="home" className="welcome-section">
      <p className="welcome-title">Welcome to Fight Scoring</p>
      <p className="welcome-body">
        We leverage blockchain as a consensus system so every fight outcome is transparent, tamper-resistant,
        and trusted by everyone involved.
      </p>
      <p className="welcome-body">
        Judges, fans, and fighters submit their scores on-chain, creating an auditable decision trail that
        removes bias and keeps the sport honest.
      </p>
    </section>
  )
}

export default Welcome
