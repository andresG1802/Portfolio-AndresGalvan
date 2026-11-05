import DogScene from "../components/DogScene"
import { motion } from "framer-motion"
import { FaBrain, FaMobileAlt, FaLock, FaRobot, FaCode } from "react-icons/fa"
import { HiOutlineDocumentSearch } from "react-icons/hi"
import { TbBrandCpp } from "react-icons/tb"
import { AiOutlineApi } from "react-icons/ai"
import useIsMobile from "../hooks/useIsMobile"

const projects = [
  {
    title: "AI Document Comparator",
    description: "AI system that compares insurance quotation and policy documents.",
    tech: "Python • FastAPI • AI",
    icon: <HiOutlineDocumentSearch size={28} color="#60a5fa" />
  },
  {
    title: "React Native Insurance App",
    description: "Mobile app for insurance management and claim tracking.",
    tech: "React Native • Java Spring",
    icon: <FaMobileAlt size={28} color="#38bdf8" />
  },
  {
    title: "Brain Tumor Detection AI",
    description: "Deep learning model for detecting brain tumors in MRI images.",
    tech: "Python • TensorFlow",
    icon: <FaBrain size={28} color="#a78bfa" />
  },
  {
    title: "Password Encryption Library",
    description: "Cryptographic library for secure password hashing and storage.",
    tech: "C++ • Cryptography",
    icon: <FaLock size={28} color="#f87171" />
  },
  {
    title: "Hospital System Modernization",
    description: "Modern architecture for hospital systems using microservices.",
    tech: "Microservices • REST API",
    icon: <FaRobot size={28} color="#34d399" />
  },
  {
    title: "Parallel Histogram Processing",
    description: "Benchmark system for parallel histogram computation.",
    tech: "C++ • OpenMP",
    icon: <TbBrandCpp size={28} color="#60a5fa" />
  },
  {
    title: "Insurance Policy Analyzer",
    description: "Tool that analyzes policy documents and extracts key data.",
    tech: "Python • NLP",
    icon: <AiOutlineApi size={28} color="#fbbf24" />
  },
  {
    title: "Developer Portfolio",
    description: "Interactive portfolio with animations and modern UI.",
    tech: "React • TypeScript • Framer Motion",
    icon: <FaCode size={28} color="#22c55e" />
  },
  {
    title: "AI Chat Assistant",
    description: "Conversational AI assistant capable of answering questions from documents.",
    tech: "Python • LLM • FastAPI",
    icon: <FaRobot size={28} color="#f472b6" />
  },
  {
    title: "Distributed Task Processor",
    description: "System for processing large workloads using parallel and distributed computing.",
    tech: "C++ • OpenMP • Distributed Systems",
    icon: <TbBrandCpp size={28} color="#3b82f6" />
  }
]

const ProjectsPage = () => {
  const isMobile = useIsMobile()

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#22201f",
        color: "white",
        padding: isMobile ? "40px 16px" : "40px 40px",
        textAlign: "center"
      }}
    >
      <div style={{ marginTop: isMobile ? "50px" : "40px" }}>
        <DogScene height={isMobile ? 280 : 400} />
      </div>

      <h1 style={{ fontSize: isMobile ? "30px" : "40px", marginTop: isMobile ? "24px" : "40px", fontWeight: 700 }}>
        My Projects
      </h1>

      <p style={{ opacity: 0.8 }}>
        Here you can explore all my side projects.
      </p>

      <div
        style={{
          marginTop: isMobile ? "36px" : "60px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))",
          gap: isMobile ? "18px" : "30px",
          maxWidth: "1100px",
          marginLeft: "auto",
          marginRight: "auto"
        }}
      >
        {projects.map((project, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -10, scale: 1.03 }}
            transition={{ type: "spring", stiffness: 200 }}
            style={{
              padding: isMobile ? "20px" : "26px",
              borderRadius: "16px",
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              backdropFilter: "blur(10px)",
              textAlign: "left",
              cursor: "pointer"
            }}
          >
            <div style={{ marginBottom: "14px" }}>
              {project.icon}
            </div>

            <h3 style={{ fontSize: "18px", marginBottom: "10px", fontWeight: 600 }}>
              {project.title}
            </h3>

            <p
              style={{
                fontSize: "14px",
                opacity: 0.8,
                marginBottom: "16px",
                lineHeight: "1.5"
              }}
            >
              {project.description}
            </p>

            <span style={{ fontSize: "12px", opacity: 0.7 }}>
              {project.tech}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default ProjectsPage