import Navbar from "./components/Navbar"
import Hero from "./Hero"
import { Routes, Route } from "react-router-dom"
import ProjectsPage from "./pages/ProjectsPage"
import SkillsPage from "./pages/SkillsPage"
import ContactPage from "./pages/ContactPage"

function Home() {
    return (
    <>
      <Hero />
    </>
  )
}
function App() {
  return (
    <>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/skills" element={<SkillsPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </>
  )
}

export default App
