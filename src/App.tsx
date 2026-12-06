import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './sections/projects';
import About from './sections/About';
import Skills from './sections/Skills';
import Journal from './sections/journals';
import Contact from './sections/Contacts';
import Footer from './components/Hero';
function App() {
  return (
    <main className="min-h-screen bg-[#0B0D12]">
      <Navbar />
      <Hero />
      <Projects />
      <About/>
      <Skills/>
      <Journal/>
      <Contact/>
      <Footer/>
    </main>
  );
}

export default App;