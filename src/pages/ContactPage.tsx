import { motion } from "framer-motion"
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa"
import Lottie from "lottie-react"
import server from "../assets/man_working.json"

const ContactPage = () => {
  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "60px",
        background: "linear-gradient(135deg,#0f0c29,#302b63,#24243e)"
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          maxWidth: "1200px",
          width: "100%",
          gap: "80px"
        }}
      >
        {/* LEFT */}

        <div style={{ flex: 1 }}>
          <h1
            style={{
              fontSize: "4rem",
              marginBottom: "20px",
              color: "#fff",
              fontWeight: "700"
            }}
          >
            Contact me
          </h1>

          <p
            style={{
              marginBottom: "50px",
              color: "#d4d4d8",
              fontSize: "1.3rem"
            }}
          >
            You can reach me through these platforms.
          </p>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "25px",
              fontSize: "1.6rem"
            }}
          >
            <a
              href="https://github.com"
              target="_blank"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "15px",
                color: "#fff",
                textDecoration: "none"
              }}
            >
              <FaGithub size={28} />
              GitHub
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "15px",
                color: "#fff",
                textDecoration: "none"
              }}
            >
              <FaLinkedin size={28} />
              LinkedIn
            </a>

            <a
              href="mailto:email@email.com"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "15px",
                color: "#fff",
                textDecoration: "none"
              }}
            >
              <FaEnvelope size={28} />
              Email
            </a>
          </div>
        </div>

        {/* RIGHT */}

        <div
          style={{
            flex: 1,
            display: "flex",
            justifyContent: "center",
            position: "relative"
          }}
        >
          {/* Glow */}

          <div
            style={{
              position: "absolute",
              width: "520px",
              height: "520px",
              background:
                "radial-gradient(circle, rgba(168,85,247,0.25), transparent 70%)",
              filter: "blur(80px)",
              zIndex: 0
            }}
          />

          {/* Animation */}

          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            style={{
              width: "520px",
              maxWidth: "100%",
              position: "relative",
              zIndex: 1
            }}
          >
            <Lottie animationData={server} loop autoplay />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default ContactPage