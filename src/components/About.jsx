import AboutImage from "../assets/AboutImage.png";

function About () {
    return (
        <section id="about" className="about-section">
        <div className="about-visual">
            <div className="about-polaroid">
            <img
                src={AboutImage}
                alt="Illustrated avatar of Amal coding on a laptop"
                className="about-img"
            />
            </div>
        </div>

        <div className="about-content">
            <h1 className="about-title">About Me</h1>
            <p className="about-paragraph">
            Hi! I'm Amal and I'm an aspiring Full-Stack Software Engineer. By day
            I'm a student at the University of Nairobi but by night I build fun
            projects. I code vibrant and cool projects with different
            technologies, like React.js and CSS websites (like this one!), simple
            Python ML projects and bring to life random and unexpected ideas using APIs.
            </p>
            <p className="about-paragraph">
            I also love literature, Marvel films and I'm a huge
            Potterhead.
            </p>

            <a href="#projects" className="next-page-btn">
            Click Me ⬇
            </a>
        </div>
        </section>
    )
}

export default About;