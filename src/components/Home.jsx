import {useState} from "react";

function Home () {

    const [currentPage, setCurrentPage] = useState("#home");
    return (
        <div id="home" className="hero-section">
            <div className="hero-stage">
                <h1 className="Name-tag">Amal</h1>
                <p className="info-tag1">"BSc. Computer Science"</p>
                <p className="info-tag1">"Full-Stack Builder"</p>
                <p className="info-tag1">"Nairobi/Mombasa, KE"</p>
                <p className="info-tag1">"Always Learning"</p>
            </div>
            <a href="#about" className="next-page-btn">Click Me ⬇</a>
        </div>
    )
}

export default Home;