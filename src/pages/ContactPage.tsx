/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useRef } from "react"
import { motion } from "framer-motion"
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa"
import * as THREE from "three"

const ContactPage = () => {

  const vantaRef = useRef<HTMLDivElement | null>(null)
  const effect = useRef<any>(null)

  useEffect(() => {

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
          justifyContent: "flex-start",
          paddingLeft: "520px",
          paddingRight: "60px",
          position: "relative",
          zIndex: 2
        }}
      >

        <div
          style={{
            maxWidth: "500px"
          }}
        >

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{
              fontSize: "4rem",
              marginBottom: "20px",
              color: "#fff",
              fontWeight: "700"
            }}
          >
            Contact me
          </motion.h1>

          <p
            style={{
              marginBottom: "60px",
              color: "#d4d4d8",
              fontSize: "1.3rem"
            }}
          >
            You can reach me through these platforms.
          </p>

          <div
            style={{
              display: "flex",
              gap: "40px",
              fontSize: "1.4rem"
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
              <FaGithub size={26} />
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
              <FaLinkedin size={26} />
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
              <FaEnvelope size={26} />
              Email
            </a>

          </div>

        </div>

      </section>

    </div>
  )
}

export default ContactPage