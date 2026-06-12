const Contact = () => {
  return (
    <section id="contact" style={{ padding: '50px', background: '#0f172a' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>Contact Me</h2>
      
      <div style={{ 
        maxWidth: '500px', 
        margin: 'auto', 
        background: '#1e293b', 
        padding: '30px', 
        borderRadius: '10px' 
      }}>
        <div style={{ marginBottom: '20px', textAlign: 'center' }}>
          <p><strong>Phone:</strong> <a href="tel:9246257859" style={{ color: '#6366f1', textDecoration: 'none' }}>9246257859</a></p>
          <p><strong>Email:</strong> <a href="mailto:rajveerjain@gmail.com" style={{ color: '#6366f1', textDecoration: 'none' }}>rajveerjain@gmail.com</a></p>
        </div>
        
        <form style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <input type="text" placeholder="Your Name" style={{ padding: '12px', borderRadius: '5px', border: 'none' }} />
          <input type="email" placeholder="Your Email" style={{ padding: '12px', borderRadius: '5px', border: 'none' }} />
          <textarea placeholder="Your Message" style={{ padding: '12px', height: '100px', borderRadius: '5px', border: 'none' }}></textarea>
          <button type="button" className="btn">Send Message</button>
        </form>
      </div>
    </section>
  );
};

export default Contact;