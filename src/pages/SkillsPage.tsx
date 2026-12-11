import { motion } from "framer-motion"
import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaDocker,
  FaGitAlt,
  FaJava,
  FaLinux
} from "react-icons/fa"
import {
  SiTypescript,
  SiSpringboot,
  SiDotnet,
  SiFastapi,
  SiPostgresql,
  SiPrisma,
  SiKeycloak,
  SiOllama
} from "react-icons/si"
import { DiMsqlServer } from "react-icons/di"
import { useEffect, useState } from "react"

import DevImage from "../assets/Dev.gif"

const skills = [
  { name: "React", icon: <FaReact size={34} />, level: "Advanced" },
  { name: "TypeScript", icon: <SiTypescript size={34} />, level: "Advanced" },
  { name: "Node.js", icon: <FaNodeJs size={34} />, level: "Advanced" },
  { name: "Java", icon: <FaJava size={34} />, level: "Advanced" },
  { name: "Spring Boot", icon: <SiSpringboot size={34} />, level: "Intermediate" },
  { name: ".NET", icon: <SiDotnet size={34} />, level: "Intermediate" },
  { name: "Python", icon: <FaPython size={34} />, level: "Advanced" },
  { name: "FastAPI", icon: <SiFastapi size={34} />, level: "Intermediate" },
  { name: "PostgreSQL", icon: <SiPostgresql size={34} />, level: "Advanced" },
  { name: "SQL Server", icon: <DiMsqlServer size={34} />, level: "Intermediate" },
  { name: "Prisma", icon: <SiPrisma size={34} />, level: "Intermediate" },
  { name: "Docker", icon: <FaDocker size={34} />, level: "Intermediate" },
  { name: "Keycloak", icon: <SiKeycloak size={34} />, level: "Intermediate" },
  { name: "Ollama / Local LLMs", icon: <SiOllama size={34} />, level: "Intermediate" },
  { name: "Linux", icon: <FaLinux size={34} />, level: "Intermediate" },
  { name: "Git", icon: <FaGitAlt size={34} />, level: "Advanced" }
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
}

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 }
}

const SkillsPage = () => {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 900)
    }
    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  return (
    <section
      id="skills"
      style={{
        minHeight: "100vh",
        padding: isMobile ? "80px 20px" : "120px 10%",
        background: "linear-gradient(135deg,#0f172a,#1e293b,#020617)",
        color: "white"
      }}
    >
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          textAlign: "center",
          marginBottom: isMobile ? "40px" : "70px"
        }}
      >
        <h1 style={{ fontSize: isMobile ? "2rem" : "3rem" }}>
          My Skills
        </h1>
        <p style={{ opacity: 0.7, fontSize: isMobile ? "0.9rem" : "1rem" }}>
          Technologies and tools I use to build scalable applications
        </p>
      </motion.div>

      {/* Layout */}
      <div
        style={{
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          alignItems: isMobile ? "center" : "flex-start",
          justifyContent: "space-between",
          gap: isMobile ? "50px" : "80px"
        }}
      >
        {/* Developer Illustration */}
        <div
          style={{
            flex: 1.1,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            position: isMobile ? "relative" : "sticky",
            top: isMobile ? undefined : "120px",
            width: "100%"
          }}
        >
          {/* Glow */}
          <div
            style={{
              position: "absolute",
              width: isMobile ? "300px" : "500px",
              height: isMobile ? "300px" : "500px",
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(59,130,246,0.25) 0%, transparent 70%)",
              filter: "blur(90px)"
            }}
          />

          <div
            style={{
              borderRadius: "20px",
              overflow: "hidden",
              boxShadow: "0px 30px 70px rgba(0,0,0,0.6)"
            }}
          >
            <img
              src={DevImage}
              alt="Developer"
              style={{
                width: "100%",
                maxWidth: isMobile ? "320px" : "560px"
              }}
            />
          </div>
        </div>

        {/* Skills */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          style={{
            flex: 1,
            display: "grid",
            gridTemplateColumns: isMobile
              ? "repeat(2, 1fr)"
              : "repeat(auto-fit,minmax(150px,1fr))",
            gap: "20px",
            width: "100%"
          }}
        >
          {skills.map((skill) => (
            <motion.div
              key={skill.name}
              variants={item}
              whileHover={{
                scale: 1.08,
                y: -8,
                boxShadow: "0px 20px 40px rgba(0,0,0,0.5)"
              }}
              style={{
                background: "rgba(255,255,255,0.05)",
                backdropFilter: "blur(10px)",
                borderRadius: "16px",
                padding: isMobile ? "16px" : "18px",
                textAlign: "center",
                border: "1px solid rgba(255,255,255,0.1)",
                cursor: "pointer"
              }}
            >
              <div style={{ marginBottom: "10px" }}>{skill.icon}</div>
              <h3 style={{ fontSize: isMobile ? "1rem" : "1.2rem" }}>
                {skill.name}
              </h3>
              <p style={{ opacity: 0.6, fontSize: "0.8rem" }}>
                {skill.level}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default SkillsPage