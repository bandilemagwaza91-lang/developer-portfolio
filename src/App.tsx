
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';


import Home from './pages/Home';
import AboutPage from './pages/AboutPage';
import ProjectsPage from './pages/projectsPage';
import JournalPage from './pages/JournalPage';
import ContactPage from './pages/ContactPage';

import LisaLisoPage from './pages/projects/LisaLisoPage';
import SentriqPage from './pages/projects/SentriqPage';
import StreetProofPage from './pages/projects/StreetProofPage';

function App() {
  return (
    <BrowserRouter>
      <main className="min-h-screen bg-[#0B0D12]">
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/journal" element={<JournalPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Project case studies */}
          <Route path="/projects/lisa-liso" element={<LisaLisoPage />} />
          <Route path="/projects/sentriq" element={<SentriqPage />} />
          <Route path="/projects/streetproof" element={<StreetProofPage />} />
        </Routes>

        <Footer />
      </main>
    </BrowserRouter>
  );
}

export default App;
