const skillCards = [
  {
    id: 1,
    caption: "Frontend & UI",
    tape: "tape-blue",
    tilt: "tilt-left",
    items: ["React", "Vite", "HTML5", "CSS3", "JavaScript"],
  },
  {
    id: 2,
    caption: "Backend & Data",
    tape: "tape-yellow",
    tilt: "tilt-right",
    items: ["Node.js", "Express.js", "Python", "SQL"],
  },
  {
    id: 3,
    caption: "Systems & Core",
    tape: "tape-green",
    tilt: "tilt-slight",
    items: ["C / C++", "Git & GitHub", "APIs"],
  },
  {
    id: 4,
    caption: "Certifications",
    tape: "tape-pink",
    tilt: "tilt-left",
    items: ["Cisco Essentials C++", "RedHat Developer"],
  },
];

function Skills() {
  return (
    <section id="skills" className="skills-section">
      <h2>Skills</h2>
      <div className="polaroid-grid">
        {skillCards.map((card) => (
          <article
            key={card.id}
            className={`polaroid-card ${card.tilt}`}
          >
            <span className={`tape-strip ${card.tape}`} aria-hidden="true" />
            <div className="polaroid-photo">
              <ul className="skill-list">
                {card.items.map((skill) => (
                  <li key={skill} className="skill-chip">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
            <p className="polaroid-caption">{card.caption}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Skills;