import './Hero.css'

function Hero() {
  return (
    <>
    <section className="hero">
      <div className="hero-content fade-in">
        <h1>Welcome to Dagwood's</h1>
        <p>Experience the art of gourmet sandwich making</p>
        <a href="#menu" className="btn btn-primary">View Our Menu</a>
        <a href="#contact" className="btn btn-secondary">Contact Us</a>
      </div>
    </section>
    </>
  )
}

export default Hero