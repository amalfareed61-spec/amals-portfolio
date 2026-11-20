import { useState } from "react";

function Navbar() {

    const [activeTab, setActiveTab] = useState('#home');
    return (
    <div>
        <nav className = 'notebook-nav'>
            <div className="nav-brand">
                <a href="#home" onClick={() => setActiveTab("#home")}>
                    A.A 
                </a>
            </div>
            <div className="navbar-links">
                <a 
                    href="#home" 
                    onClick={() => setActiveTab('#home')}
                    className={activeTab === '#home' ? 'active' : ""}>
                        ★ Home
                </a>
                <a 
                    href="#about" 
                    onClick={() => setActiveTab('#about')}
                    className={activeTab === '#about' ? 'active' : ""}>
                        About
                </a>
                <a 
                    href="#projects" 
                    onClick={() => setActiveTab('#projects')}
                    className={activeTab === '#projects' ? 'active' : ""}>
                        Projects
                </a>
                <a 
                    href="#skills" 
                    onClick={() => setActiveTab('#skills')}
                    className={activeTab === '#skills' ? 'active' : ""}>
                        Skills
                </a>
            </div>
            <div className="external-links">
                <a 
                    href="https://github.com/amalfareed61-spec"
                    target="_blank" 
                    rel="noopener noreferrer">
                        GitHub ↗
                </a>
                <a 
                    href="https://www.linkedin.com/in/amal-ahmed-486245382/"
                    target="_blank" 
                    rel="noopener noreferrer">
                        LinkedIn ↗
                </a>
            </div>
        </nav>
    </div>
    );
};

export default Navbar;