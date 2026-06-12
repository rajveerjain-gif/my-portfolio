const Hero = () => (
  <section id="home" style={{ textAlign: 'center', padding: '100px 20px' }}>
    <h1 style={{ fontSize: '3rem' }}>Hello, I'm <span style={{ color: '#6366f1' }}>Rajveer Jain</span></h1>
    <p style={{ fontSize: '1.2rem', opacity: '0.8' }}>B.Tech CSE Student | Developer</p>
    
    {/* This link will jump to the contact section */}
    <a href="#contact" style={{ textDecoration: 'none' }}>
      <button className="btn" style={{ marginTop: '20px' }}>Contact Me</button>
    </a>
  </section>
);
export default Hero;