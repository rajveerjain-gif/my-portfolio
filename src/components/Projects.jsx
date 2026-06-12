const Projects = () => {
  const projectList = [
    { title: "Java Bank System", desc: "Console based banking app" },
    { title: "C Data Structures", desc: "Linked list implementation" },
    { title: "Python Portfolio", desc: "Automated scripts" }
  ];

  return (
    <section id="projects" style={{ padding: '50px' }}>
      <h2 style={{ textAlign: 'center' }}>My Projects</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginTop: '30px' }}>
        {projectList.map((p, index) => (
          <div key={index} className="hover-effect" style={{ background: '#1e293b', padding: '20px', borderRadius: '10px' }}>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
export default Projects;