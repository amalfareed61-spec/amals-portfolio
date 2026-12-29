import './styles/App.css'
import Navbar from './components/Navbar';
import "./styles/Nav.css" ;
import Home from './components/Home';
import "./styles/Home.css"
import About from './components/About';
import "./styles/About.css"
import Projects from './components/Projects'
import "./styles/Projects.css"
import Skills from './components/Skills';
import "./styles/Skills.css";
import Footer from './components/Footer';
import "./styles/Footer.css";

function App() {

  return (
    <>
      <Navbar />
      <Home />
      <About />
      <Projects />
      <Skills />
      <Footer />
    </>
  )
}

export default App;