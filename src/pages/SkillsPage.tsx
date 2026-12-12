import { motion } from "framer-motion"
import type { ReactNode } from "react"
import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaDocker,
  FaGitAlt,
  FaJava,
  FaLinux,
  FaServer,
  FaDatabase,
  FaDesktop,
  FaShieldAlt,
  FaBrain
} from "react-icons/fa"
import {
  SiTypescript,
  SiSpringboot,
  SiDotnet,
  SiFastapi,
  SiPostgresql,
  SiPrisma,
  SiKeycloak,
  SiOllama,
  SiClaude,
  SiOpenai
} from "react-icons/si"
import { DiMsqlServer } from "react-icons/di"
import { TbBrandReactNative } from "react-icons/tb"
import useIsMobile from "../hooks/useIsMobile"

import DevImage from "../assets/Dev.gif"

type Level = "Advanced" | "Intermediate"

type Skill = { name: string; icon: ReactNode; level: Level }

type Category = {
  title: string
  icon: ReactNode
  accent: string
  skills: Skill[]
}

// Orden pensado para que cada fila del grid quede pareja; si el total es impar, la ultima
// categoria ocupa todo el ancho en escritorio.
const categories: Category[] = [
  {
    title: "Backend",
    icon: <FaServer />,
    accent: "#60a5fa",
    skills: [
      { name: "Node.js", icon: <FaNodeJs />, level: "Advanced" },
      { name: "Java", icon: <FaJava />, level: "Intermediate" },
      { name: "Spring Boot", icon: <SiSpringboot />, level: "Intermediate" },
      { name: ".NET", icon: <SiDotnet />, level: "Advanced" },
      { name: "Python", icon: <FaPython />, level: "Advanced" },
      { name: "FastAPI", icon: <SiFastapi />, level: "Intermediate" }
    ]
  },
  {
    title: "DevOps & Security",
    icon: <FaShieldAlt />,
    accent: "#f472b6",
    skills: [
      { name: "Docker", icon: <FaDocker />, level: "Intermediate" },
      { name: "Linux", icon: <FaLinux />, level: "Advanced" },
      { name: "Git", icon: <FaGitAlt />, level: "Advanced" },
      { name: "Keycloak", icon: <SiKeycloak />, level: "Intermediate" }
    ]
  },
  {
    title: "AI & LLMs",
    icon: <FaBrain />,
    accent: "#fbbf24",
    skills: [
      { name: "Ollama / Local LLMs", icon: <SiOllama />, level: "Advanced" },
      { name: "Claude", icon: <SiClaude />, level: "Advanced" },
      { name: "Codex", icon: <SiOpenai />, level: "Advanced" }
    ]
  },
  {
    title: "Databases",
    icon: <FaDatabase />,
    accent: "#34d399",
    skills: [
      { name: "PostgreSQL", icon: <SiPostgresql />, level: "Intermediate" },
      { name: "SQL Server", icon: <DiMsqlServer />, level: "Advanced" },
      { name: "Prisma", icon: <SiPrisma />, level: "Intermediate" }
    ]
  },
  {
    title: "Frontend & Mobile",
    icon: <FaDesktop />,
    accent: "#a78bfa",
    skills: [
      { name: "React", icon: <FaReact />, level: "Advanced" },
      { name: "TypeScript", icon: <SiTypescript />, level: "Advanced" },
      { name: "React Native", icon: <TbBrandReactNative />, level: "Intermediate" }
    ]
  }
]

const allSkills = categories.flatMap((c) => c.skills)
const countByLevel = (level: Level) => allSkills.filter((s) => s.level === level).length

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12 } }
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 }
}

const LevelBadge = ({ level, accent }: { level: Level; accent: string }) => (
  <span
    style={{
      fontSize: "0.7rem",
      padding: "2px 8px",
      borderRadius: "999px",
      whiteSpace: "nowrap",
      border: `1px solid ${accent}`,
      background: level === "Advanced" ? accent : "transparent",
      color: level === "Advanced" ? "#0f172a" : accent,
      fontWeight: 600
    }}
  >
    {level}
  </span>
)

const Stat = ({ value, label }: { value: number; label: string }) => (
  <div>
    <div style={{ fontSize: "2rem", fontWeight: 700 }}>{value}</div>
    <div style={{ opacity: 0.6, fontSize: "0.85rem" }}>{label}</div>
  </div>
)

const SkillsPage = () => {
  const isMobile = useIsMobile()

  return (
    <section
      id="skills"
      style={{
        minHeight: "100vh",
        padding: isMobile ? "90px 18px 60px" : "120px 6% 80px",
        background: "linear-gradient(135deg,#0f172a,#1e293b,#020617)",
        color: "white"
      }}
    >
      <div style={{ maxWidth: "1150px", margin: "0 auto" }}>
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: isMobile ? "32px" : "48px" }}
        >
          <h1 style={{ fontSize: isMobile ? "2rem" : "3rem" }}>My Skills</h1>
          <p style={{ opacity: 0.7, fontSize: isMobile ? "0.9rem" : "1rem" }}>
            Technologies and tools I use to build scalable applications
          </p>
        </motion.div>

        {/* Categories */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 1fr)",
            gap: isMobile ? "18px" : "24px",
            alignItems: "stretch"
          }}
        >
          {categories.map((category, index) => (
            <motion.div
              key={category.title}
              variants={item}
              style={{
                gridColumn:
                  !isMobile && categories.length % 2 === 1 && index === categories.length - 1
                    ? "1 / -1"
                    : undefined,
                padding: isMobile ? "20px" : "26px",
                borderRadius: "20px",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderTop: `3px solid ${category.accent}`,
                backdropFilter: "blur(10px)"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "18px" }}>
                <span
                  style={{
                    display: "inline-flex",
                    padding: "10px",
                    borderRadius: "12px",
                    background: `${category.accent}22`,
                    color: category.accent,
                    fontSize: "1.2rem"
                  }}
                >
                  {category.icon}
                </span>
                <h2 style={{ fontSize: "1.25rem", margin: 0 }}>{category.title}</h2>
                <span style={{ marginLeft: "auto", opacity: 0.5, fontSize: "0.85rem" }}>
                  {category.skills.length}
                </span>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(min(150px, 100%), 1fr))",
                  gap: "12px"
                }}
              >
                {category.skills.map((skill) => (
                  <motion.div
                    key={skill.name}
                    whileHover={{ y: -4, borderColor: category.accent }}
                    transition={{ type: "spring", stiffness: 300 }}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-start",
                      gap: "10px",
                      padding: "14px",
                      borderRadius: "14px",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.08)"
                    }}
                  >
                    <span style={{ fontSize: "1.6rem", color: category.accent, display: "inline-flex" }}>
                      {skill.icon}
                    </span>
                    <span style={{ fontWeight: 600, fontSize: "0.95rem" }}>{skill.name}</span>
                    <LevelBadge level={skill.level} accent={category.accent} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
        {/* Intro: illustration + summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          style={{
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            alignItems: "center",
            gap: isMobile ? "32px" : "60px",
            marginTop: isMobile ? "48px" : "72px"
          }}
        >
          <div style={{ flex: 1.2, position: "relative", display: "flex", justifyContent: "center", width: "100%" }}>
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "radial-gradient(circle, rgba(59,130,246,0.25) 0%, transparent 70%)",
                filter: "blur(70px)"
              }}
            />
            <img
              src={DevImage}
              alt="Developer working at two monitors"
              style={{
                position: "relative",
                width: "100%",
                maxWidth: isMobile ? "340px" : "520px",
                borderRadius: "20px",
                boxShadow: "0px 30px 70px rgba(0,0,0,0.6)"
              }}
            />
          </div>

          <div style={{ flex: 1, width: "100%", textAlign: isMobile ? "center" : "left" }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, 1fr)",
                gap: "24px",
                padding: "28px",
                borderRadius: "20px",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)"
              }}
            >
              <Stat value={allSkills.length} label="Technologies" />
              <Stat value={categories.length} label="Areas" />
              <Stat value={countByLevel("Advanced")} label="Advanced" />
              <Stat value={countByLevel("Intermediate")} label="Intermediate" />
            </div>

            <div
              style={{
                display: "flex",
                gap: "16px",
                marginTop: "20px",
                justifyContent: isMobile ? "center" : "flex-start",
                alignItems: "center",
                fontSize: "0.85rem",
                opacity: 0.85
              }}
            >
              <LevelBadge level="Advanced" accent="#cbd5e1" />
              <LevelBadge level="Intermediate" accent="#cbd5e1" />
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}

export default SkillsPage
