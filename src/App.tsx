import Navbar from "./components/Navbar"
import Hero from "./Hero"
import { Routes, Route } from "react-router-dom"
import ProjectsPage from "./pages/ProjectsPage"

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
      </Routes>
    </>
  )
}

export default App
