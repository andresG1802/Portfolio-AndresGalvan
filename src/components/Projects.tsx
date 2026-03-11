const projects = [
  {
    title: "AI Document Comparator",
    description: "AI system that compares insurance quotation and policy documents.",
    tech: "Python • FastAPI • AI"
  },
  {
    title: "React Native Insurance App",
    description: "Mobile app for insurance management and claim tracking.",
    tech: "React Native • Java Spring"
  },
  {
    title: "Brain Tumor Detection AI",
    description: "Deep learning model for detecting brain tumors in MRI images.",
    tech: "Python • TensorFlow"
  },
  {
    title: "Password Encryption Library",
    description: "Cryptographic library for secure password hashing and storage.",
    tech: "C++ • Cryptography"
  },
  {
    title: "Hospital System Modernization",
    description: "Modern architecture for hospital systems using microservices.",
    tech: "Microservices • REST API"
  },
  {
    title: "Parallel Histogram Processing",
    description: "Benchmark system for parallel histogram computation.",
    tech: "C++ • OpenMP"
  },
  {
    title: "Insurance Policy Analyzer",
    description: "Tool that analyzes policy documents and extracts key data.",
    tech: "Python • NLP"
  },
  {
    title: "Developer Portfolio",
    description: "Interactive portfolio with animations and modern UI.",
    tech: "React • TypeScript • Framer Motion"
  },
  {
    title: "AI Chat Assistant",
    description: "Conversational AI assistant capable of answering questions from documents.",
    tech: "Python • LLM • FastAPI"
  },
  {
    title: "Distributed Task Processor",
    description: "System for processing large workloads using parallel and distributed computing.",
    tech: "C++ • OpenMP • Distributed Systems"
  }
]

const Projects = () => {
  return (
    <section
      id="projects"
      style={{
        padding: "120px 40px",
        textAlign: "center"
      }}
    >
      <h2 style={{ fontSize: "36px", marginBottom: "40px" }}>
        Side Projects
      </h2>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "30px",
          flexWrap: "wrap"
        }}
      >
        {projects.map((project, index) => (
          <div
            key={index}
            style={{
              width: "280px",
              padding: "20px",
              borderRadius: "12px",
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)"
            }}
          >
            <h3>{project.title}</h3>
            <p style={{ opacity: 0.8 }}>{project.description}</p>
            <p style={{ fontSize: "14px", marginTop: "10px", opacity: 0.6 }}>
              {project.tech}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects