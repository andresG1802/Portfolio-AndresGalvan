import { motion } from "framer-motion"
import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaDocker,
  FaDatabase,
  FaGitAlt
} from "react-icons/fa"

import DevImage from "../assets/Dev.gif"

const skills = [
  { name: "React", icon: <FaReact size={40} />, level: "Advanced" },
  { name: "Node.js", icon: <FaNodeJs size={40} />, level: "Advanced" },
  { name: "Python", icon: <FaPython size={40} />, level: "Advanced" },
  { name: "Docker", icon: <FaDocker size={40} />, level: "Intermediate" },
  { name: "SQL", icon: <FaDatabase size={40} />, level: "Advanced" },
  { name: "Git", icon: <FaGitAlt size={40} />, level: "Advanced" }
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
  return (
    <section
      id="skills"
      style={{
        minHeight: "100vh",
        padding: "120px 10%",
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
          marginBottom: "70px"
        }}
      >
        <h1 style={{ fontSize: "3rem" }}>My Skills</h1>
        <p style={{ opacity: 0.7 }}>
          Technologies and tools I use to build scalable applications
        </p>
      </motion.div>

      {/* Layout */}

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "80px",
          flexWrap: "wrap"
        }}
      >

        {/* Developer Illustration LEFT */}

        <div
          style={{
            flex: 1.3,
            display: "flex",
            justifyContent: "center",
            position: "relative"
          }}
        >
          {/* Glow azul */}

          <div
            style={{
              position: "absolute",
              width: "500px",
              height: "500px",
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
                maxWidth: "560px"
              }}
            />
          </div>
        </div>

        {/* Skills RIGHT */}

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          style={{
            flex: 1,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
            gap: "25px",
            maxWidth: "600px"
          }}
        >
          {skills.map((skill, index) => (
            <motion.div
              key={index}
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
                padding: "25px",
                textAlign: "center",
                border: "1px solid rgba(255,255,255,0.1)",
                cursor: "pointer"
              }}
            >
              <div style={{ marginBottom: "10px" }}>{skill.icon}</div>
              <h3>{skill.name}</h3>
              <p style={{ opacity: 0.6, fontSize: "0.9rem" }}>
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