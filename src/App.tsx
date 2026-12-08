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
export default function App() {
  const pages = { '/': Home, '/about': AboutPage, '/projects': ProjectsPage, '/journal': JournalPage, '/contact': ContactPage,
    '/projects/lisaliso': LisaLisoPage, '/projects/sentriq': SentriqPage, '/projects/streetproof': StreetProofPage }
  return <><Navbar /><main><Routes>{Object.entries(pages).map(([p, P]) => <Route key={p} path={p} element={<P />} />)}</Routes></main><Footer /></>
}
