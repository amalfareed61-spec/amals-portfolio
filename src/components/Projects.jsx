import { useState } from "react";

function Projects () {

  const [openId, setOpenId] = useState(1);

  return (
      <div id="projects" className="projects-section">
        <div className="project-menu">
          <h2>Featured Projects</h2>

          <div className="tabs-row">
            <button
              type="button"
              onClick={() => setOpenId(openId === 1 ? null : 1)}
              className={`folder-tab tab-blue ${openId === 1 ? "is-open" : ""}`}
              >
              🛠️ Project 1
            </button>
            <button
              type="button"
              onClick={() => setOpenId(openId === 2 ? null : 2)}
              className={`folder-tab tab-green ${openId === 2 ? "is-open" : ""}`}
              >
              🛠️ Project 2
            </button>
          </div>

          {openId === 1 && (
            <div className="folder-sheet folder-blue">
              <p className="folder-desc">
                Placeholder project summary—add what you built, how it works, and what you learned once ready.
              </p>
              <div className="folder-tags">
                <span className="tech-pill">React</span>
                <span className="tech-pill">CSS3</span>
                <span className="tech-pill">Placeholder</span>
              </div>
            </div>
          )}

          {openId === 2 && (
            <div className="folder-sheet folder-green">
              <p className="folder-desc">
                Placeholder project summary—add what you built, how it works, and what you learned once ready.
              </p>
              <div className="folder-tags">
                <span className="tech-pill">React</span>
                <span className="tech-pill">CSS3</span>
                <span className="tech-pill">Placeholder</span>
              </div>
            </div>
          )}

          {openId === 3 && (
            <div className="folder-sheet folder-yellow">
              <p className="folder-desc">
                Placeholder project summary—add what you built, how it works, and what you learned once ready.
              </p>
              <div className="folder-tags">
                <span className="tech-pill">React</span>
                <span className="tech-pill">CSS3</span>
                <span className="tech-pill">Placeholder</span>
              </div>
            </div>
          )}
        </div>
      </div>
  )
}

export default Projects;