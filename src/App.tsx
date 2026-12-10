import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import AboutPage from './pages/AboutPage'
import ProjectsPage from './pages/ProjectsPage'
import JournalPage from './pages/JournalPage'
import ContactPage from './pages/ContactPage'
import LisaLisoPage from './pages/projects/LisaLisoPage'
import SentriqPage from './pages/projects/SentriqPage'
import StreetProofPage from './pages/projects/StreetProofPage'
import StudentFileManagerPage from './pages/projects/StudentFileManagerPage'
import LibrarySystemPage from './pages/projects/LibrarySystemPage.tsx'


const pages = {
  '/': Home,
  '/about': AboutPage,
  '/projects': ProjectsPage,
  '/journal': JournalPage,
  '/contact': ContactPage,
  '/projects/lisaliso': LisaLisoPage,
  '/projects/sentriq': SentriqPage,
  '/projects/streetproof': StreetProofPage,
  '/projects/studentfilemanager': StudentFileManagerPage,
  '/projects/librarysystem': LibrarySystemPage,
  
}

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          {Object.entries(pages).map(([path, Page]) => (
            <Route key={path} path={path} element={<Page />} />
          ))}
        </Routes>
      </main>
      <Footer />
    </>
  )
}