
import './App.css';
import Navbar from './components/Navbar';
import About from './sections/About';
import Contact from './sections/Contact';
import Hero from './sections/Hero';
import Projects from './sections/Projects';
import Resume from './sections/Resume';
import Skills from './sections/Skills';

function App() {
  return (
    
    <>
    <Navbar/>
    <Hero />
    <About />
    <Skills/>
    <Projects/>
    <Contact/>
    <Resume/>
    </>
  );
}

export default App;
