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
        paddingTop: "90px",
        textAlign: "center"
      }}
    >
      <h1
        style={{
          fontSize: "56px",
          fontWeight: "700",
          marginBottom: "10px"
        }}
      >
        Andres Galvan
      </h1>
      <p
        style={{
          fontSize: "18px",
          opacity: 0.85
        }}
      >
        Software Engineer building AI systems and scalable backend platforms
      </p>
      <div
        style={{
          marginTop: "30px",
          display: "flex",
          gap: "16px",
          justifyContent: "center"
        }}
      >
        <button
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            border: "none",
            background: "#ffffff",
            color: "#111",
            fontWeight: "500",
            cursor: "pointer"
          }}
        >
          View Projects
        </button>

        <button
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            border: "1px solid rgba(255,255,255,0.3)",
            background: "transparent",
            color: "white",
            cursor: "pointer"
          }}
        >
          Contact Me
        </button>
      </div>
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
          marginTop: "30px"
        }}
      />
      <p style={{ marginTop: "30px", opacity: 0.7 }}>
        React • TypeScript • Python • FastAPI • AI
      </p>
    </section>
  )
}

export default Hero