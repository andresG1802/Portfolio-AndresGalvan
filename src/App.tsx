import Navbar from "./components/Navbar"
import Projects from "./components/Projects"
import Skills from "./components/Skills"
import Hero from "./Hero"
import { Routes, Route } from "react-router-dom"
import ProjectsPage from "./pages/ProjectsPage"

function Home() {
    return (
    <>
      <Navbar/>
      <Hero />
      <Projects/>
      <Skills/>
    </>
  )
}
function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<ProjectsPage />} />
      </Routes>
    </>
  )
}

export default App
