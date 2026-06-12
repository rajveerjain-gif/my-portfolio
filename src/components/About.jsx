const About = () => {
  const skills = ["Java", "Data Structures", "Python", "C", "Front-End Development"];

  return (
    <section style={{ padding: '40px', maxWidth: '800px', margin: 'auto' }}>
      <h2 style={{ fontSize: '2rem', marginBottom: '20px' }}>About Me</h2>
      <p>
        Hi, I'm <strong>Rajveer Jain</strong>, a 19-year-old B.Tech CSE student at KL University. 
        I am passionate about building efficient software and solving complex problems.
      </p>

      <h3 style={{ marginTop: '30px' }}>Education</h3>
      <ul>
        <li><strong>College:</strong> KL University, Aziz Nagar (B.Tech CSE, 1st Year)</li>
        <li><strong>Intermediate:</strong> Narayana Junior College, Sri Nagar Colony, Punjagutta</li>
        <li><strong>School:</strong> Slate The School, Ameerpet</li>
      </ul>

      <h3 style={{ marginTop: '30px' }}>Technical Skills</h3>
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        {skills.map((skill) => (
          <span key={skill} className="hover-effect" style={{ 
            padding: '10px 20px', border: '1px solid #6366f1', borderRadius: '5px' 
          }}>
            {skill}
          </span>
        ))}
      </div>

      <h3 style={{ marginTop: '30px' }}>Hobbies</h3>
      <p>When I'm not coding, you'll find me playing sports or lost in a good book.</p>
    </section>
  );
};

export default About;