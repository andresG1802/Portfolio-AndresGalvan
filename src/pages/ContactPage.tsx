import { motion } from "framer-motion"
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa"
import bmo from "../assets/BMO.gif"

const ContactPage = () => {
  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "60px",
        background: "linear-gradient(135deg, #002c21 0%, #0f766e 100%)"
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
              color: "#e5e5e5",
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
            justifyContent: "center"
          }}
        >
          <motion.img
            src={bmo}
            alt="BMO"
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            style={{
              width: "420px"
            }}
          />
        </div>
      </div>
    </section>
  )
}

export default ContactPage