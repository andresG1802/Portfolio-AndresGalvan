/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa"
import * as THREE from "three"

const ContactPage = () => {

  const vantaRef = useRef<HTMLDivElement | null>(null)
  const effect = useRef<any>(null)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {

    const handleResize = () => {
      setIsMobile(window.innerWidth < 900)
    }

    handleResize()
    window.addEventListener("resize", handleResize)

    const loadVanta = async () => {

      const VANTA = await import("vanta/dist/vanta.globe.min")

      if (!effect.current && vantaRef.current) {

        effect.current = VANTA.default({
          el: vantaRef.current,
          THREE,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          scale: 1,
          scaleMobile: 1,
          color: 0xac6b8e,
          color2: 0xffffff,
          backgroundColor: 0x0f0c29,
          size: 1.3,
          spacing: 18,
          points: 12
        })

      }
    }

    loadVanta()

    return () => {
      if (effect.current) effect.current.destroy()
      window.removeEventListener("resize", handleResize)
    }

  }, [])

  return (
    <div
      ref={vantaRef}
      style={{
        width: "100%",
        minHeight: "100vh",
        position: "relative"
      }}
    >

      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: isMobile ? "center" : "flex-start",
          paddingLeft: isMobile ? "20px" : "clamp(60px, 38vw, 520px)",
          paddingRight: isMobile ? "20px" : "60px",
          paddingTop: isMobile ? "90px" : 0,
          textAlign: isMobile ? "center" : "left",
          position: "relative",
          zIndex: 2
        }}
      >

        <div style={{ maxWidth: "500px" }}>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{
              fontSize: isMobile ? "2.5rem" : "4rem",
              marginBottom: "20px",
              color: "#fff",
              fontWeight: "700"
            }}
          >
            Contact me
          </motion.h1>

          <p
            style={{
              marginBottom: "50px",
              color: "#d4d4d8",
              fontSize: isMobile ? "1rem" : "1.3rem"
            }}
          >
            You can reach me through these platforms.
          </p>

          <div
            style={{
              display: "flex",
              flexDirection: isMobile ? "column" : "row",
              gap: isMobile ? "20px" : "40px",
              fontSize: "1.2rem",
              alignItems: "center",
              justifyContent: isMobile ? "center" : "flex-start"
            }}
          >

            <a
              href="https://github.com"
              target="_blank"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                color: "#fff",
                textDecoration: "none"
              }}
            >
              <FaGithub size={24} />
              GitHub
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                color: "#fff",
                textDecoration: "none"
              }}
            >
              <FaLinkedin size={24} />
              LinkedIn
            </a>

            <a
              href="mailto:email@email.com"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                color: "#fff",
                textDecoration: "none"
              }}
            >
              <FaEnvelope size={24} />
              Email
            </a>

          </div>

        </div>

      </section>

    </div>
  )
}

export default ContactPage