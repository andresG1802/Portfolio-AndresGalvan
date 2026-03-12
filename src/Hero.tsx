import React from "react"
import BMO from "./assets/BMO.gif"
import Logo from "./assets/logo.png"
import { motion } from "framer-motion"
import { FaGithub, FaLinkedin, FaEnvelope, FaFileAlt } from "react-icons/fa"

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
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
}

const Hero: React.FC = () => {
  return (
    <section
      id="home"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        maxWidth: "1200px",
        margin: "0 auto",
        gap: "120px",
        paddingLeft: "20px",
        paddingRight: "20px"
      }}
    >

      {/* BMO */}
      <motion.div
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        style={{ position: "relative" }}
      >
        {/* Glow */}
        <div
          style={{
            position: "absolute",
            width: "520px",
            height: "520px",
            background:
              "radial-gradient(circle, rgba(0,255,200,0.15), transparent 70%)",
            filter: "blur(40px)",
            zIndex: -1
          }}
        />

        <motion.img
          src={BMO}
          animate={{
            y: [0, -25, 0],
            rotate: [-2, 2, -2]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{ width: "420px" }}
        />
      </motion.div>

      {/* Text */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        style={{ maxWidth: "600px" }}
      >

        {/* Tagline */}
        <motion.div
          variants={item}
          style={{
            background: "rgba(255,255,255,0.05)",
            padding: "8px 18px",
            borderRadius: "12px",
            fontSize: "14px",
            marginBottom: "20px",
            opacity: 0.9,
            display: "inline-block"
          }}
        >
          Building intelligent systems with code
        </motion.div>

        <motion.div variants={item} style={{ marginBottom: "10px" }}>

          <p
            style={{
              fontSize: "20px",
              opacity: 0.85,
              marginBottom: "6px"
            }}
          >
            Hi, I'm
          </p>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px"
            }}
          >
            <motion.img
              src={Logo}
              whileHover={{ rotate: 10, scale: 1.1 }}
              transition={{ type: "spring", stiffness: 200 }}
              style={{
                width: "65px",
                height: "48px",
                borderRadius: "10px"
              }}
            />

            <h1
              style={{
                fontSize: "64px",
                fontWeight: 700,
                margin: 0
              }}
            >
              Andres Galvan
            </h1>
          </div>

          <h2
            style={{
              fontSize: "32px",
              marginTop: "8px",
              fontWeight: 600,
              background: "linear-gradient(90deg,#00ffd5,#00aaff)",
              WebkitBackgroundClip: "text",
              color: "transparent"
            }}
          >
            Full Stack & AI Developer
          </h2>

        </motion.div>
        {/* Role */}
        <motion.p
          variants={item}
          style={{
            fontSize: "22px",
            opacity: 0.9,
            marginBottom: "15px"
          }}
        >
          Software Engineer focused on AI and backend systems
        </motion.p>

        {/* Description */}
        <motion.p
          variants={item}
          style={{
            fontSize: "16px",
            lineHeight: "1.7",
            opacity: 0.75
          }}
        >
          I enjoy building software that combines artificial intelligence,
          scalable backend architectures, and modern web technologies.
          My work focuses on creating systems that analyze data,
          automate complex processes, and solve real-world problems.
        </motion.p>

        {/* Contact Icons */}
        <motion.div
          variants={container}
          style={{
            display: "flex",
            gap: "22px",
            marginTop: "25px",
            fontSize: "26px"
          }}
        >
          <motion.a
            href="https://github.com/tuusuario"
            target="_blank"
            whileHover={{ scale: 1.2, color: "#00ffd5" }}
            whileTap={{ scale: 0.9 }}
            style={{ color: "white" }}
          >
            <FaGithub />
          </motion.a>

          <motion.a
            href="https://linkedin.com/in/tuusuario"
            target="_blank"
            whileHover={{ scale: 1.2, color: "#00ffd5" }}
            whileTap={{ scale: 0.9 }}
            style={{ color: "white" }}
          >
            <FaLinkedin />
          </motion.a>

          <motion.a
            href="mailto:tuemail@email.com"
            whileHover={{ scale: 1.2, color: "#00ffd5" }}
            whileTap={{ scale: 0.9 }}
            style={{ color: "white" }}
          >
            <FaEnvelope />
          </motion.a>

          <motion.a
            href="/cv.pdf"
            target="_blank"
            whileHover={{ scale: 1.2, color: "#00ffd5" }}
            whileTap={{ scale: 0.9 }}
            style={{ color: "white" }}
          >
            <FaFileAlt />
          </motion.a>
        </motion.div>

      </motion.div>

    </section>
  )
}

export default Hero