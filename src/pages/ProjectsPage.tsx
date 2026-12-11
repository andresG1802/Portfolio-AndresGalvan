import DogScene from "../components/DogScene"
import { motion } from "framer-motion"
import {
  FaRobot, FaUniversity, FaHospital, FaTruck, FaHandshake, FaUsers,
  FaBoxes, FaWallet, FaStore, FaPlane, FaGithub
} from "react-icons/fa"
import type { ReactNode } from "react"
import useIsMobile from "../hooks/useIsMobile"

const GITHUB = "https://github.com/andresG1802"

type Project = {
  title: string
  description: string
  tech: string
  icon: ReactNode
  repos: { label: string; repo: string }[]
}

const fullStack = (backend: string, frontend: string) => [
  { label: "Backend", repo: backend },
  { label: "Frontend", repo: frontend }
]

const projects: Project[] = [
  {
    title: "AI Gateway",
    description:
      "FastAPI gateway that serves a local LLM (Qwen 3.5 on Ollama, GPU) to the other 9 projects: schema-validated JSON output, retries and one API key per project.",
    tech: "Python • FastAPI • Ollama • Pydantic • Docker",
    icon: <FaRobot size={28} color="#f472b6" />,
    repos: [{ label: "Code", repo: "PortafolioProject-AIGateway" }]
  },
  {
    title: "Banking System",
    description:
      "Core banking on microservices: customers, accounts, idempotent transfers and loans with amortization schedules, secured with Keycloak RBAC.",
    tech: "Java • Spring Cloud • Keycloak • Flyway • PostgreSQL • React",
    icon: <FaUniversity size={28} color="#60a5fa" />,
    repos: fullStack("PortafolioProject-SistemaBancario-Backend", "PortafolioProject-SistemaBancario-Frontend")
  },
  {
    title: "Electronic Health Records",
    description:
      "Clinic microservices for patients, medical records, appointments, prescriptions and audit log, with doctor, nurse and patient roles.",
    tech: "Java • Spring Cloud • Keycloak • Flyway • PostgreSQL • React",
    icon: <FaHospital size={28} color="#34d399" />,
    repos: fullStack("PortafolioProject-SistemaClinica-Backend", "PortafolioProject-SistemaClinica-Frontend")
  },
  {
    title: "Reverse Logistics",
    description:
      "Product returns flow end to end: request, approval, shipping label, warehouse inspection and refund across services behind Eureka and Spring Cloud Gateway.",
    tech: "Java • Spring Cloud • OpenFeign • Docker • React",
    icon: <FaTruck size={28} color="#fbbf24" />,
    repos: fullStack("PortafolioProject-LogisticaInversa-backend", "PortafolioProject-LogisticaInversa-frontend")
  },
  {
    title: "CRM .NET",
    description:
      "Sales CRM with leads, deals, activities and notes, JWT authentication and EF Core migrations.",
    tech: "C# • .NET 10 • FastEndpoints • EF Core • PostgreSQL • React",
    icon: <FaHandshake size={28} color="#a78bfa" />,
    repos: fullStack("PortafolioProjects-CRM-DOTNET-BACKEND", "PortafolioProjects-CRM-DOTNET-FRONTEND")
  },
  {
    title: "CRM PERN",
    description:
      "CRM with clients, contacts, an opportunity pipeline, tasks and notes, with admin and sales roles.",
    tech: "TypeScript • Express • Prisma • PostgreSQL • React",
    icon: <FaUsers size={28} color="#38bdf8" />,
    repos: fullStack("PortafolioProject-CRM-PERN-BACKEND", "PortafolioProject-CRM-PERN-FRONTEND")
  },
  {
    title: "Inventory ERP",
    description:
      "Mini-ERP for catalog, multi-warehouse stock, purchases and sales, built with clean architecture.",
    tech: "TypeScript • Express • Prisma • PostgreSQL • React",
    icon: <FaBoxes size={28} color="#f87171" />,
    repos: fullStack("PortafolioProject-ERP-PERN-BACKEND", "PortafolioProject-ERP-PERN-Frontend")
  },
  {
    title: "Finance Tracker",
    description:
      "Personal finance app with accounts, transactions, budgets and savings goals; the API keeps every balance consistent.",
    tech: "Java • Spring Boot • JWT • PostgreSQL • React",
    icon: <FaWallet size={28} color="#22c55e" />,
    repos: fullStack("PortafolioProject-FinanceTracker-Backend", "PortafolioProject-FinanceTracker-Frontend")
  },
  {
    title: "University Marketplace",
    description:
      "Marketplace for university students: listings with images, reviews, favorites and real-time chat.",
    tech: "TypeScript • Express • Socket.IO • PostgreSQL • React",
    icon: <FaStore size={28} color="#fb923c" />,
    repos: fullStack("PortafolioProject-MarketPlaceUniversitario-backend", "PortafolioProject-MarketPlaceUniversitario-frontend")
  },
  {
    title: "SkyBook",
    description:
      "Flight booking system with a flight catalog, reservations and separate user and admin roles.",
    tech: "TypeScript • Express • Prisma • PostgreSQL • React",
    icon: <FaPlane size={28} color="#3b82f6" />,
    repos: fullStack("PortafolioProject-JourneySystem-Backend", "PortafolioProject-JourneySystem-Frontend")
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
        Nine full-stack projects plus the local AI gateway that powers them.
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
        {projects.map((project) => (
          <motion.div
            key={project.title}
            whileHover={{ y: -10, scale: 1.03 }}
            transition={{ type: "spring", stiffness: 200 }}
            style={{
              padding: isMobile ? "20px" : "26px",
              borderRadius: "16px",
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              backdropFilter: "blur(10px)",
              textAlign: "left",
              display: "flex",
              flexDirection: "column"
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

            <span style={{ fontSize: "12px", opacity: 0.7, marginTop: "auto" }}>
              {project.tech}
            </span>

            <div style={{ display: "flex", gap: "16px", marginTop: "16px" }}>
              {project.repos.map(({ label, repo }) => (
                <a
                  key={repo}
                  href={`${GITHUB}/${repo}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    fontSize: "13px",
                    color: "#93c5fd",
                    textDecoration: "none"
                  }}
                >
                  <FaGithub size={14} /> {label}
                </a>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default ProjectsPage