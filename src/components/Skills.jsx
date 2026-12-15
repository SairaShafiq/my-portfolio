const skills = [
    { icon: "H5", name: "HTML5", note: "Semantic structure" },
  { icon: "C3", name: "CSS3", note: "Modern styling" },
  { icon: "JS", name: "JavaScript", note: "ES6+" },
  { icon: "R", name: "React", note: "Hooks & components" },
  { icon: "N", name: "Node.js", note: "Server runtime" },
  { icon: "EX", name: "Express", note: "REST APIs" },
  { icon: "DB", name: "MongoDB", note: "NoSQL database" },
  { icon: "GIT", name: "Git & GitHub", note: "Version control" },
  
  
];

function Skills() {
  return (
    <section className="section" id="skills">
      <div className="section-head reveal">
        <div className="divider">Skills</div>
        <h2>What I <span className="accent">Work With</span></h2>
      </div>

      <div className="skills-grid reveal">
        {skills.map((s) => (
          <div className="skill-card" key={s.name}>
            <div className="skill-icon">{s.icon}</div>
            <h4>{s.name}</h4>
            <span>{s.note}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;