import { motion } from "framer-motion"

const skills = [
  {
    title: "Frontend",
    tech: ["React", "TypeScript", "Framer Motion", "HTML", "CSS"]
  },
  {
    title: "Backend",
    tech: ["Python", "FastAPI", "Java Spring", ".NET"]
  },
  {
    title: "AI / Machine Learning",
    tech: ["TensorFlow", "Deep Learning", "NLP", "LLMs"]
  },
  {
    title: "Systems / Performance",
    tech: ["C++", "OpenMP", "Parallel Computing"]
  },
  {
    title: "Architecture",
    tech: ["Microservices", "REST APIs", "Clean Architecture"]
  },
  {
    title: "Tools",
    tech: ["Git", "Docker", "Linux", "Vite"]
  }
]
const Skills = () => {
  return (
    <section
      id="skills"
      style={{
        padding: "70px 40px",
        textAlign: "center"
      }}
    >
      <h2
        style={{
          fontSize: "36px",
          marginBottom: "50px"
        }}
      >
        Skills
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "30px",
          maxWidth: "1000px",
          margin: "0 auto"
        }}
      >
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -8, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 200 }}
            style={{
              padding: "25px",
              borderRadius: "12px",
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)"
            }}
          >
            <h3 style={{ marginBottom: "15px" }}>
              {skill.title}
            </h3>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "8px",
                justifyContent: "center"
              }}
            >
              {skill.tech.map((tech, i) => (
                <span
                  key={i}
                  style={{
                    padding: "6px 12px",
                    borderRadius: "20px",
                    background: "rgba(255,255,255,0.08)",
                    border: "1px solid rgba(255,255,255,0.15)",
                    fontSize: "13px"
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Skills