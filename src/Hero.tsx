import React from "react"
import dragon from "./assets/264-2640846_pixel-art-dragon-gif.png"
import { motion } from "framer-motion"

const Hero: React.FC = () => {
  return (
    <section
      id="home"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingTop: "110px",
        textAlign: "center",
        maxWidth: "900px",
        margin: "0 auto"
      }}
    >

      {/* Tagline */}
      <div
        style={{
          background: "rgba(255,255,255,0.05)",
          padding: "8px 18px",
          borderRadius: "12px",
          fontSize: "14px",
          marginBottom: "20px",
          opacity: 0.9
        }}
      >
        Building intelligent systems with code
      </div>

      {/* Name */}
      <h4
        style={{
          fontSize: "56px",
          fontWeight: 700,
          marginBottom: "10px"
        }}
      >
        Andres Galvan
      </h4>

      {/* Role */}
      <p
        style={{
          fontSize: "20px",
          opacity: 0.9,
          marginBottom: "15px"
        }}
      >
        Software Engineer focused on AI and backend systems
      </p>

      {/* Description */}
      <p
        style={{
          fontSize: "16px",
          lineHeight: "1.6",
          opacity: 0.75,
          maxWidth: "600px"
        }}
      >
        I enjoy building software that combines artificial intelligence,
        scalable backend architectures, and modern web technologies.
        My work focuses on creating systems that analyze data,
        automate complex processes, and solve real-world problems.
      </p>

      {/* Dragon */}
      <motion.img
        src={dragon}
        animate={{ y: [0, -15, 0] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{
          width: "250px",
          marginTop: "40px"
        }}
      />

      {/* Tech stack */}
      <p style={{ marginTop: "30px", opacity: 0.7 }}>
        React • TypeScript • Python • FastAPI • AI
      </p>

      {/* Buttons */}
      <div
        style={{
          display: "flex",
          gap: "15px",
          marginTop: "25px"
        }}
      >
        <button
          style={{
            padding: "10px 18px",
            borderRadius: "8px",
            border: "none",
            background: "white",
            color: "#111",
            fontWeight: 500,
            cursor: "pointer"
          }}
        >
          View Projects
        </button>

        <button
          style={{
            padding: "10px 18px",
            borderRadius: "8px",
            border: "1px solid rgba(255,255,255,0.2)",
            background: "transparent",
            color: "white",
            cursor: "pointer"
          }}
        >
          Contact Me
        </button>
      </div>

    </section>
  )
}

export default Hero