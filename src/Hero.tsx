import React from "react"
import Batman from "./assets/batman.gif"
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

  const isMobile = window.innerWidth < 900

  return (
    <section
      id="home"
      style={{
        display: "flex",
        flexDirection: isMobile ? "column" : "row",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        maxWidth: "1200px",
        margin: "0 auto",
        gap: isMobile ? "50px" : "120px",
        padding: "40px 20px",
        textAlign: isMobile ? "center" : "left"
      }}
    >

      {/* Batman */}
      <motion.div
        initial={{ opacity: 0, x: isMobile ? 0 : -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        style={{ position: "relative" }}
      >
        <div
          style={{
            position: "absolute",
            width: isMobile ? "300px" : "520px",
            height: isMobile ? "300px" : "520px",
            background:
              "radial-gradient(circle, rgba(255,115,0,0.15), transparent 70%)",
            filter: "blur(40px)",
            zIndex: -1
          }}
        />

        <motion.img
          src={Batman}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          style={{
            width: isMobile ? "260px" : "420px",
            height: isMobile ? "260px" : "420px",
            borderRadius: "50%",
            objectFit: "cover",
            border: "3px solid rgba(255,0,0,0.4)",
            boxShadow: "0 0 40px rgba(255,0,0,0.25)"
          }}
        />
      </motion.div>

      {/* Text */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        style={{
          maxWidth: "600px",
          alignItems: isMobile ? "center" : "flex-start"
        }}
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
              fontSize: isMobile ? "18px" : "20px",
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
              justifyContent: isMobile ? "center" : "flex-start",
              gap: "16px",
              flexWrap: "wrap"
            }}
          >
            <motion.img
              src={Logo}
              whileHover={{ rotate: 10, scale: 1.1 }}
              transition={{ type: "spring", stiffness: 200 }}
              style={{
                width: "55px",
                height: "42px",
                borderRadius: "10px"
              }}
            />

            <h1
              style={{
                fontSize: isMobile ? "40px" : "64px",
                fontWeight: 700,
                margin: 0
              }}
            >
              Andres Galvan
            </h1>
          </div>

          <h2
            style={{
              fontSize: isMobile ? "24px" : "32px",
              marginTop: "8px",
              fontWeight: 700,
              background: "linear-gradient(90deg,#ff5a5a,#ff1a1a,#4a0000)",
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
            fontSize: isMobile ? "18px" : "22px",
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
            justifyContent: isMobile ? "center" : "flex-start",
            gap: "22px",
            marginTop: "25px",
            fontSize: "26px"
          }}
        >
          <motion.a
            href="https://github.com/tuusuario"
            target="_blank"
            whileHover={{ scale: 1.2, color: "#ff4040" }}
            whileTap={{ scale: 0.9 }}
            style={{ color: "white" }}
          >
            <FaGithub />
          </motion.a>

          <motion.a
            href="https://linkedin.com/in/tuusuario"
            target="_blank"
            whileHover={{ scale: 1.2, color: "#ff4040" }}
            whileTap={{ scale: 0.9 }}
            style={{ color: "white" }}
          >
            <FaLinkedin />
          </motion.a>

          <motion.a
            href="mailto:tuemail@email.com"
            whileHover={{ scale: 1.2, color: "#ff4040" }}
            whileTap={{ scale: 0.9 }}
            style={{ color: "white" }}
          >
            <FaEnvelope />
          </motion.a>

          <motion.a
            href="/cv.pdf"
            target="_blank"
            whileHover={{ scale: 1.2, color: "#ff4040" }}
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